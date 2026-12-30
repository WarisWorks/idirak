# Public form security (2026-12-30)

## Production firewall

The Idirak Vercel project has two custom rules: deny observed sensitive paths (environment files, Git metadata, backups, dumps and configuration endpoints), and rate-limit POST requests to /api/feedback, /api/newsletter/subscribe and /api/newsletter/confirm to 10 per IP per fixed 60-second window. Vercel counts regionally; these are not global or per-recipient limits. Review the rule metrics for false positives and costs.

## Required before merging / deploying

- NEWSLETTER_CONFIRM_SECRET has been provisioned as a sensitive Production-only environment variable in Vercel. Verify its presence before deploying; never commit it. Newsletter signup deliberately fails closed without it.
- Provision a separate sending-only Resend key scoped to the verified sender domain as RESEND_FEEDBACK_API_KEY. The old RESEND_API_KEY remains a transitional fallback for compatibility; remove the fallback once the separate key is provisioned.
- Configure and validate optional managed Cloudflare Turnstile for public forms (separate widget setup and server validation required). Until then the existing honeypots, strict server validation and Vercel rate limit provide protection but cannot stop all distributed bots.
- Check real confirmation email delivery and link behavior in a non-production environment with an authorized controlled mailbox before production release. The link origin is fixed to the canonical production site: use mocked email tests for previews, or configure and review a separate staging origin before sending staging confirmations.

The request endpoint now sends a signed confirmation email without writing contacts. GET displays a confirmation form; only POST can subscribe. Links expire in 15–30 minutes. Resend idempotency deduplicates identical requests within each 15-minute bucket. Tokens are stateless: they are not strictly one-time and a still-valid token may be reused. For stronger replay prevention, use a durable atomic nonce store with a consumed marker and TTL. Do not log confirmation URLs or tokens, email addresses, user messages or raw provider responses. A direct client can forge Origin, so Origin checks are not bot authentication.

## Testing
Run npm test, npm run typecheck, npm run lint and npm run build; verify the two forms on desktop/mobile and English/Uyghur. Never submit automated probe requests to production. Use mock Resend and mocked provider responses in test environments. Verify Vercel rule counters from normal traffic.
