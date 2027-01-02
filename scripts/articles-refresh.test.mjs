import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
const index = JSON.parse(readFileSync(new URL("../public/articles/index.json", import.meta.url)));
const { articleContent } = await loadTypeScript(new URL("../lib/articles/content.ts", import.meta.url));
const { articleFaq } = await loadTypeScript(new URL("../lib/articles/faq.ts", import.meta.url));
const { articlePublishedDate } = await loadTypeScript(new URL("../lib/articles/metadata.ts", import.meta.url));

test("publication dates preserve exact days and historical months", () => {
  assert.equal(articlePublishedDate("2026-04"), undefined);
  assert.equal(articlePublishedDate("2026-10-03"), "2026-10-03");
  for (const article of index) {
    const day = articlePublishedDate(article.date);
    if (day) {
      assert.equal(new Date(day).toISOString().slice(0, 10), day);
      if (article.updatedAt) assert.ok(article.updatedAt >= day);
    } else {
      assert.match(article.date, /^\d{4}-\d{2}$/);
    }
  }
});

test("all article links resolve to registered articles or secure official sources", () => {
  const ids = new Set(index.map((article) => article.id));
  assert.equal(ids.size, index.length);
  for (const article of index) {
    assert.ok(articleContent[article.id]?.length, article.id);
    for (const block of articleContent[article.id]) {
      if (block.type !== "link") continue;
      assert.ok(block.text.trim());
      if (block.href.startsWith("/articles/")) assert.ok(ids.has(block.href.slice(10)), block.href);
      else {
        const url = new URL(block.href);
        assert.equal(url.protocol, "https:");
        assert.ok(["www.nsf.gov", "spinningup.openai.com", "developers.openai.com", "aws.amazon.com", "docs.aws.amazon.com", "azure.microsoft.com", "docs.ollama.com", "ollama.com", "cloud.google.com", "docs.langchain.com", "fastapi.tiangolo.com", "microsoft.github.io", "arcprize.org", "huggingface.co", "mistral.ai", "research.meta.ai", "qwen.ai", "api-docs.deepseek.com", "openai.com", "learn.chatgpt.com", "platform.claude.com", "www.anthropic.com", "blog.cloudflare.com", "putuk.idirak.com", "uyghur.idirak.com", "arxiv.org", "consumer.ftc.gov", "www.ftc.gov", "doi.org", "c2pa.org", "deepmind.google", "www.theguardian.com", "blog.google", "ai.google.dev", "docs.cloud.google.com", "android-developers.googleblog.com", "help.openai.com", "www.perplexity.ai", "docs.perplexity.ai", "blogs.microsoft.com", "pytorch.org", "www.tensorflow.org", "x.com", "code.claude.com", "cursor.com", "vercel.com", "railway.com", "render.com", "supabase.com", "docs.ultralytics.com", "modelcontextprotocol.io", "docs.vllm.ai", "github.com", "docs.docker.com", "hub.docker.com", "nodejs.org", "www.wireguard.com", "mullvad.net", "protonvpn.com", "docs.midjourney.com", "ir.kuaishou.com", "seed.bytedance.com", "runway.com", "about.fb.com", "www.cnbc.com", "www.reuters.com", "apnews.com", "x.ai", "docs.x.ai", "claude.com", "privacy.claude.com", "support.google.com", "nvidianews.nvidia.com", "www.nvidia.com", "docs.nvidia.com", "investor.nvidia.com", "siliconangle.com", "www.npr.org", "engineering.oregonstate.edu", "www.axios.com", "en.wikipedia.org", "blog.samaltman.com", "fortune.com", "thenextweb.com", "darioamodei.com", "www.washingtonpost.com", "www.nobelprize.org", "techcrunch.com", "www.technologyreview.com", "www.theverge.com", "www.businessinsider.com", "www.teslarati.com", "futureoflife.org", "www.microsoft.com", "news.microsoft.com", "microsoft.ai", "snscratchpad.com", "timesofindia.indiatimes.com", "arstechnica.com", "engineering.fb.com", "finance.yahoo.com", "investor.atmeta.com", "venturebeat.com", "www.idc.com", "www.meta.com", "news.stanford.edu", "hai.stanford.edu", "qeprize.org", "a16z.com", "drfeifei.substack.com", "worldlabs.ai", "genativity.com", "newsroom.amd.com", "www.chinatalk.media", "www.nature.com", "www.theregister.com", "www.caixinglobal.com", "eu.36kr.com", "www.dw.com", "cdn.deepseek.com", "awards.acm.org", "papers.nips.cc", "www.consilium.europa.eu", "www.irishexaminer.com", "www.pbs.org", "ai.meta.com", "www.bbc.com", "amilabs.xyz", "www.ntu.edu.sg", "rift-capital.com", "the-decoder.com", "www.utoronto.ca", "computerhistory.org", "blog.neurips.cc", "ssi.inc", "www.dwarkesh.com", "www.nasonline.org", "www.wired.com", "www.aisi.gov.uk", "www.ncsc.gov.uk", "www.cisa.gov", "www.idirak.com", "mustafa-suleyman.ai", "www.geekwire.com", "karpathy.ai", "eurekalabs.ai", "latent.space", "www.livemint.com", "thinkingmachines.ai", "www.justice.gov", "lexfridman.com", "www.techradar.com", "www.acm.org", "www.jmlr.org", "thehub.ca", "mila.quebec", "yoshuabengio.org", "internationalaisafetyreport.org", "www.un.org", "www.canada.ca", "lawzero.org", "thelogic.co", "yoshuabengio.substack.com", "www.andrewng.org", "www.deeplearning.ai", "www.aboutamazon.com", "higgsfield.ai", "runwayml.com", "lumalabs.ai", "owasp.org", "simonwillison.net", "bolt.new", "support.bolt.new", "lovable.dev", "docs.lovable.dev", "v0.app", "replit.com", "base44.com", "same.new", "grok.com"].includes(url.hostname), block.href);
      }
    }
  }
});

test("new guides have bilingual discovery, source links, FAQs and verified review dates", () => {
  for (const id of ["openai-dots", "openai-gpt-6-1-sol", "claude-sonnet-5-5"]) {
    const article = index.find((entry) => entry.id === id);
    assert.ok(article.title.uy && article.title.en && article.description.uy && article.description.en);
    assert.ok(article.updatedAt >= "2026-10-03");
    assert.ok(articleContent[id].filter((block) => block.type === "link" && block.href.startsWith("https:")).length >= 2);
    assert.ok(articleFaq[id]?.length >= 3);
  }
});
