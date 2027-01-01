# Public form security (2026-12-30)

## Production firewall

The Idirak Vercel project has two custom rules: deny observed sensitive paths (environment files, Git metadata, backups, dumps and configuration endpoints), and rate-limit POST requests to /api/feedback, /api/newsletter/subscribe and /api/newsletter/confirm to 10 per IP per fixed 60-second window. Vercel counts regionally; these are not global or per-recipient limits. Review the rule metrics for false positives and costs.

## Required before merging / deploying

- NEWSLETTER_CONFIRM_SECRET has been provisioned as a sensitive Production-only environment variable in Vercel. Verify its presence before deploying; never commit it. Newsletter signup deliberately fails closed without it.
- Provision a separate sending-only Resend key scoped to the verified sender domain as RESEND_FEEDBACK_API_KEY. The old RESEND_API_KEY remains a transitional fallback for compatibility; remove the fallback once the separate key is provisioned.
- Managed Cloudflare Turnstile is mandatory for feedback and newsletter submissions. Configure NEXT_PUBLIC_TURNSTILE_SITE_KEY, TURNSTILE_SECRET and TURNSTILE_HOSTNAMES per environment. Server checks exact hostname, surface action and successful Siteverify; missing config or failed verification rejects submits before provider operations. Separate widgets for production and preview; do not share production secrets.
- For preview real delivery, set NEWSLETTER_CONFIRM_ORIGIN to the exact branch alias HTTPS origin and NEWSLETTER_TEST_RECIPIENT to one authorized test mailbox. The preview denies other recipients and requires its own signing secret, Turnstile widget and temporary scoped Resend credentials. Production confirmation links always use the canonical www.idirak.com origin. Remove temporary preview credentials after testing.

The request endpoint now sends a signed confirmation email without writing contacts. GET displays a confirmation form; only POST can subscribe. Links expire in 15–30 minutes. Resend idempotency deduplicates identical requests within each 15-minute bucket. Tokens are stateless: they are not strictly one-time and a still-valid token may be reused. For stronger replay prevention, use a durable atomic nonce store with a consumed marker and TTL. Do not log confirmation URLs or tokens, email addresses, user messages or raw provider responses. A direct client can forge Origin, so Origin checks are not bot authentication.

## Testing
Run npm test, npm run typecheck, npm run lint and npm run build; verify the two forms on desktop/mobile and English/Uyghur. Never submit automated probe requests to production. Use mock Resend and mocked provider responses in test environments. Verify Vercel rule counters from normal traffic.
