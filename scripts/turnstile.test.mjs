import test from "node:test";
import assert from "node:assert/strict";
import { verifyTurnstile } from "../lib/turnstile.mjs";
import { confirmationOrigin, permittedNewsletterRecipient } from "../lib/newsletter/confirmation-origin.mjs";

const env={VERCEL_ENV:"production",TURNSTILE_SECRET:"test-secret",TURNSTILE_HOSTNAMES:"www.idirak.com,idirak.com"};
const success=(hostname="www.idirak.com",action="newsletter")=>async(url, options)=>{
  assert.equal(url,"https://challenges.cloudflare.com/turnstile/v0/siteverify");
  assert.equal(options.method,"POST");
  assert.equal(options.body.get("secret"),"test-secret");
  assert.equal(options.body.get("response"),"token");
  return Response.json({success:true,hostname,action});
};
test("only expected hostname and action succeed",async()=>{
  assert.equal(await verifyTurnstile("token","newsletter",env,success()),true);
  assert.equal(await verifyTurnstile("token","newsletter",env,success("evil.example")),false);
  assert.equal(await verifyTurnstile("token","feedback",env,success()),false);
  assert.equal(await verifyTurnstile("token","newsletter",{...env,TURNSTILE_HOSTNAMES:"localhost"},success("localhost")),false);
});
test("fail closed for missing/oversized token, missing config and provider failures",async()=>{
  for(const token of [undefined,"","a".repeat(2049)]) assert.equal(await verifyTurnstile(token,"newsletter",env,()=>{throw Error("unexpected network");}),false);
  assert.equal(await verifyTurnstile("token","newsletter",{},success()),false);
  assert.equal(await verifyTurnstile("token","newsletter",env,async()=>Response.json({success:false})),false);
  assert.equal(await verifyTurnstile("token","newsletter",env,async()=>new Response("",{status:503})),false);
  assert.equal(await verifyTurnstile("token","newsletter",env,async()=>{throw Error("network");}),false);
});
test("preview confirmation origin and recipient are explicitly isolated",()=>{
  const preview={VERCEL_ENV:"preview",TURNSTILE_HOSTNAMES:"branch.vercel.app",NEWSLETTER_CONFIRM_ORIGIN:"https://branch.vercel.app",NEWSLETTER_TEST_RECIPIENT:"test@example.com"};
  assert.equal(confirmationOrigin(preview),"https://branch.vercel.app");
  assert.equal(confirmationOrigin({...preview,NEWSLETTER_CONFIRM_ORIGIN:"https://other.vercel.app"}),null);
  assert.equal(confirmationOrigin({...preview,NEWSLETTER_CONFIRM_ORIGIN:"https://branch.vercel.app/path"}),null);
  assert.equal(confirmationOrigin({VERCEL_ENV:"production",NEWSLETTER_CONFIRM_ORIGIN:"https://other.vercel.app"}),"https://www.idirak.com");
  assert.equal(permittedNewsletterRecipient("test@example.com",preview),true);
  assert.equal(permittedNewsletterRecipient("other@example.com",preview),false);
  assert.equal(permittedNewsletterRecipient("test@example.com",{VERCEL_ENV:"preview"}),false);
});
