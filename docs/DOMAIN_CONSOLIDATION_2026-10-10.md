# Idirak domain consolidation — October 10, 2026

The owner is consolidating all 98 active tools under `idirak.com` subdomains and has disabled automatic renewal for `tilim.net`. Danishmen AI (tool ID 20) was removed from the catalogue at the owner's request after the initial 99-tool review; it is no longer a pending domain migration. The previous decision to keep Tilim on its own domain is superseded. Do not purchase or renew additional domains.

## Verified project mappings

| Tool ID | Application | Repository | Hosting project | Catalogue URL | Domain status |
| --- | --- | --- | --- | --- | --- |
| 18 | Tilim | `WarisWorks/Tillar` | Vercel `tillar` | <https://tilim.idirak.com/> | New custom domain configured and verified |
| 9 | World Clock | `WarisWorks/waqit` | Vercel `waqit` | <https://waqit.vercel.app/> | No custom domain assigned |
| 16 | Ulan AI | `WarisWorks/UlanAI` | Vercel `ulan-ai` | <https://ulan-ai.vercel.app/> | No custom domain assigned |
| 17 | Riwayet | `WarisWorks/Riwayet` | Vercel `riwayet` | <https://riwayet-six.vercel.app/> | No custom domain assigned |
| 21 | Budget Manager | `WarisWorks/maliye` | Vercel `maliye` | <https://maliye.vercel.app/> | No custom domain assigned |
| 23 | Stay Healthy | `WarisWorks/saghlam` | Vercel `saghlam` | <https://saghlam.vercel.app/> | No custom domain assigned |
| 29 | Hashtag Generator | `WarisWorks/uyghur-ai-taswir-yarghuchi` | Vercel `teswir` | <https://teswir.vercel.app/> | No custom domain assigned |
| 2 | Greeting Cards | `WarisWorks/Tebrik` | Netlify `tebrik` | <https://tebrik.netlify.app/> | No custom domain assigned |
| 33 | Characters | `WarisWorks/haraktir` | Netlify `haraktir` | <https://haraktir.netlify.app/> | No custom domain assigned |

The catalogue now has 90 confirmed `idirak.com` subdomains and eight temporary hosting URLs. Vercel's project-domain API and both Netlify Production domains panels were checked directly. The eight existing hosting URLs returned HTTP 200 with HTTPS certificate validation enabled in the October 10 availability check.

The directory change is merged through [Idirak PR #111](https://github.com/WarisWorks/idirak/pull/111), after successful Vercel and Netlify preview builds. It updates only Tilim's launch URL in the canonical catalogue.

## Tilim migration

- Attached `tilim.idirak.com` to the existing Vercel project `tillar` (`prj_6qfkMNR4vNtQ8BNyDZLrIdkX0Uny`) for its production deployment, without a branch-specific assignment or redirect.
- Added the Cloudflare DNS-only CNAME `tilim` → `5d8315d4468a6ba2.vercel-dns-017.com`, using the DNS target returned by Vercel after attaching the domain. The `idirak.com` nameservers remain `sunny.ns.cloudflare.com` and `kellen.ns.cloudflare.com`.
- The authoritative nameserver, Cloudflare resolver `1.1.1.1`, and Google resolver `8.8.8.8` return that CNAME. Vercel reports `verified: true`, `misconfigured: false`, and no conflicts.
- The new HTTPS homepage returns HTTP 200 with certificate verification enabled. Chrome loads the real Uyghur homepage and the Clerk sign-in modal on the new origin. No account was created and no credentials were submitted.
- The former `www.tilim.net` homepage still returns HTTP 200; its Vercel domain assignment and the `tilim.net` → `www.tilim.net` redirect remain available during transition. No domain was purchased or renewed.
- Tilim's app metadata and both sitemap implementations were updated through merged [Tillar PR #2](https://github.com/WarisWorks/Tillar/pull/2), using exact host replacements in four files. Production commit `466795c1607d66870ccff06ac36424675ace0a33` is deployed successfully (`dpl_9jmFRFDNdo34rHe4miRXLtWdyFDD`). The live Open Graph URL, robots sitemap declaration, and all 25 generated sitemap locations use the new origin.
- Tool ID 18, bilingual text, category, `tilim` registry slug, saved preview, and preview health entry remain stable. `public/llms.txt` is regenerated from the updated catalogue.

An initial local DNS lookup retained a negative cache from before the CNAME was added. Verification therefore included public and authoritative DNS plus a certificate-validated request to Vercel's confirmed address; the Chrome visit also succeeds through normal browser DNS.

## Remaining work

1. Configure custom domains on the eight remaining hosting projects listed above. No unconfigured replacement URL is recorded as an active destination.
2. For each project, verify production assignment, the provider's exact DNS target, public DNS, HTTPS certificate validation, and the rendered application before changing the catalogue.
3. Update `lib/constants.ts`, `LINKS-LIST.MD`, generated catalogue data, any affected preview keys and legacy directory aliases, and the application's own canonical/share/sitemap URLs together. Preserve temporary working addresses until the migration is confirmed.
4. After Tilim's transition is stable, add old-domain redirects to the new origin while `tilim.net` remains registered. The domain will not be renewed.

## Final eight — November 21, 2026

- Attached `waqit.idirak.com`, `riwayet.idirak.com`, `maliye.idirak.com`, `saghlam.idirak.com`, `teswir.idirak.com` and `ulan.idirak.com` to their Vercel projects (`waqit`, `riwayet`, `maliye`, `saghlam`, `teswir`, `ulan-ai`) for production, with no branch or redirect. Vercel reported each one verified.
- The owner added one Cloudflare DNS-only CNAME per subdomain, to the target Vercel returned for that project (`<hash>.vercel-dns-017.com`). Characters uses `haraktir` → `haraktir.netlify.app`, with `haraktir.idirak.com` added under the Netlify project's domain management.
- Greeting Cards needed no new domain. The Netlify `tebrik` project already had `card.idirak.com` as its primary domain, and the app's own canonical names it. Only the catalogue still pointed at `tebrik.netlify.app`.
- Each new origin was checked over HTTPS with certificate validation before the catalogue changed. `lib/constants.ts`, `LINKS-LIST.MD`, `public/project-health.json` (`shotSourceUrl`) and the generated `public/llms.txt` now use the `idirak.com` addresses.
- The old `vercel.app` and `netlify.app` addresses still answer, so existing links keep working.
- The registry derives a subdomain app's slug from its hostname, so seven slugs changed. Their manifest keys and screenshot files were renamed together (`public/shots/<slug>.jpg`, where the capture script looks). Their former slugs are kept in `legacyToolSlugs` in `next.config.ts`, so `/tools/greeting-cards` and the like still redirect to `/tools/<id>`.
- Still to do in each app's own repository: canonical, Open Graph and sitemap URLs that still name the old host.
