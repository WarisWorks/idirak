import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks, stripTypeScriptTypes } from "node:module";
import { readFileSync } from "node:fs";

// Isolated route integration: no network, no real email, no credentials.
const mock = { sends: [], writes: [], contacts: new Map(), failSend: false };
globalThis.__publicFormMock = mock;
const stub = `const mock = globalThis.__publicFormMock;
export class Resend {
  emails = { send: async (payload, options) => { mock.sends.push({payload,options}); return mock.failSend ? {error:{name:"test"}} : {data:{id:"email"},error:null}; } };
  contacts = {
    get: async ({email}) => mock.contacts.has(email) ? { data: mock.contacts.get(email), error:null } : {data:null,error:{statusCode:404}},
    create: async ({email,unsubscribed}) => { mock.writes.push("create"); const data={id:"contact-id",email,unsubscribed}; mock.contacts.set(email,data); return {data,error:null}; },
    update: async ({id,unsubscribed}) => {mock.writes.push("update"); for(const c of mock.contacts.values()) if(c.id===id)c.unsubscribed=unsubscribed; return {error:null};},
    segments:{list:async()=>({data:{data:[{id:"segment"}]},error:null}),add:async()=>({error:null})},
    topics:{update:async()=>({error:null})}
  };
}`;
const url = source => "data:text/javascript," + encodeURIComponent(source);
const hooks = registerHooks({
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && url.endsWith(".ts")) {
      return {format:"module",source:stripTypeScriptTypes(readFileSync(new URL(url),"utf8"),{mode:"transform"}),shortCircuit:true};
    }
    return nextLoad(url, context);
  },
  resolve(specifier, context, nextResolve) {
    if (specifier === "resend") return { url: url(stub), shortCircuit: true };
    if (specifier === "server-only") return { url: url("export {};"), shortCircuit: true };
    if (specifier === "@/lib/newsletter/welcome-content") return { url: url('export const getNewsletterWelcomeEmail=()=>({subject:"Welcome",html:"<p>Welcome</p>",text:"Welcome"});'), shortCircuit: true };
    if (specifier.startsWith("@/")) {
      const relative = specifier.slice(2);
      const target = new URL("../"+relative+(relative.endsWith(".mjs")?"":".ts"), import.meta.url);
      return nextResolve(target.href, context);
    }
    return nextResolve(specifier, context);
  },
});
const feedback = await import("../app/api/feedback/route.ts");
const signup = await import("../app/api/newsletter/subscribe/route.ts");
const confirm = await import("../app/api/newsletter/confirm/route.ts");
process.env.RESEND_API_KEY = "mock-key";
process.env.RESEND_FEEDBACK_API_KEY = "mock-feedback-key";
process.env.NEWSLETTER_FROM = "Idirak <news@example.com>";
process.env.FEEDBACK_TO = "feedback@example.com";
process.env.RESEND_NEWSLETTER_SEGMENT_ID = "segment";
process.env.NEWSLETTER_CONFIRM_SECRET = "mock-only-secret-at-least-32-characters";
process.env.TURNSTILE_SECRET = "mock-cf-secret";
process.env.TURNSTILE_HOSTNAMES = "www.idirak.com";
const usedTokens = new Set();
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
  const token = options.body.get("response");
  const action = token?.startsWith("feedback-") ? "feedback" : token?.startsWith("newsletter-") ? "newsletter" : "";
  if (!action || usedTokens.has(token)) return Response.json({success:false});
  usedTokens.add(token);
  return Response.json({success:true, hostname:"www.idirak.com", action});
};
const origin = "https://www.idirak.com";
const post = (path, body, type = "application/json") => new Request(origin+path,{method:"POST",headers:{origin,"content-type":type},body:typeof body==="string"?body:JSON.stringify(body)});
const feedbackBody = {kind:"other", message:"hello' OR 1=1-- <script>alert(1)</script>", language:"uy", page:"/ug", contact:"a@b.com", company:"", turnstileToken:"feedback-first"};

test("feedback accepts text but not HTML rendering, honeypots or invalid replies",async()=>{
  mock.sends.length=0;
  assert.equal((await feedback.POST(post("/api/feedback",feedbackBody))).status,200);
  assert.equal(mock.sends.length,1);
  assert.equal(mock.sends[0].payload.html,undefined);
  assert.equal(mock.sends[0].payload.replyTo,"a@b.com");
  assert.ok(mock.sends[0].payload.text.includes(feedbackBody.message));
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody, contact:"a@b.com\r\nBcc: c@d.com"}))).status,400);
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody,page:"/ug\nReply to: impostor"}))).status,400);
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody,company:"bot"}))).status,200);
  assert.equal(mock.sends.length,1);
});

test("signup sends confirmation only; GET is read-only; valid POST activates contact",async()=>{
  mock.sends.length=0; mock.writes.length=0; mock.contacts.clear();
  assert.equal((await signup.POST(post("/api/newsletter/subscribe",{email:"x@example.com",company:"",turnstileToken:"newsletter-first"}))).status,200);
  assert.equal(mock.sends.length,1);
  assert.equal(mock.writes.length,0);
  const link = mock.sends[0].payload.text.match(/https:\/\/www\.idirak\.com\/api\/newsletter\/confirm\?token=[A-Za-z0-9_.-]+/)[0];
  const token = new URL(link).searchParams.get("token");
  const get = await confirm.GET(new Request(link));
  assert.equal(get.status,200);
  assert.equal(get.headers.get("referrer-policy"),"no-referrer");
  assert.equal(mock.writes.length,0);
  assert.equal((await confirm.POST(post("/api/newsletter/confirm","token=invalid","application/x-www-form-urlencoded"))).status,400);
  assert.equal(mock.writes.length,0);
  assert.equal((await confirm.POST(post("/api/newsletter/confirm",new URLSearchParams({token}).toString(),"application/x-www-form-urlencoded"))).status,200);
  assert.equal(mock.contacts.get("x@example.com").unsubscribed,false);
  assert.equal(mock.sends.length,2);
  assert.equal(mock.sends[1].payload.subject,"Welcome");
});

test("unconfigured or failed email provider returns 503 without exposing provider data",async()=>{
  const secret=process.env.NEWSLETTER_CONFIRM_SECRET;
  delete process.env.NEWSLETTER_CONFIRM_SECRET;
  const response=await signup.POST(post("/api/newsletter/subscribe",{email:"x@example.com",turnstileToken:"newsletter-missing-config"}));
  assert.equal(response.status,503);
  assert.deepEqual(await response.json(),{ok:false,code:"temporarily_unavailable"});
  process.env.NEWSLETTER_CONFIRM_SECRET=secret;
  mock.failSend=true;
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody,turnstileToken:"feedback-failure"}))).status,503);
  mock.failSend=false;
});
test("missing, wrong-action and replayed Turnstile tokens cause rejection before provider operations",async()=>{
  const prior=mock.sends.length;
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody,turnstileToken:""}))).status,403);
  assert.equal((await feedback.POST(post("/api/feedback",{...feedbackBody,turnstileToken:"newsletter-wrong-surface"}))).status,403);
  assert.equal((await feedback.POST(post("/api/feedback",feedbackBody))).status,403);
  assert.equal((await signup.POST(post("/api/newsletter/subscribe",{email:"x@example.com",turnstileToken:"newsletter-first"}))).status,403);
  assert.equal(mock.sends.length,prior);
});
test.after(()=>{ globalThis.fetch=originalFetch; hooks.deregister(); });
