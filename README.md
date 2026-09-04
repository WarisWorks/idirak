# Idirak

The main Next.js site for [idirak.com](https://www.idirak.com), including its bilingual Uyghur and English experience and project directory.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Weekly Newsletter

The Stay Updated form posts to `POST /api/newsletter/subscribe`. The handler creates or restores a [Resend Contact](https://resend.com/docs/api-reference/contacts/create-contact) and adds it to the configured segment.

`netlify/functions/send-weekly-newsletter.ts` runs every Monday at `00:00 UTC` (`09:00` Japan time). It rotates through six bilingual editions that introduce Idirak tools, articles, and games. Broadcast names include the ISO week, and the function checks recent broadcasts before sending so a retry does not send the same edition twice.

### Resend setup

1. Verify the sending domain in Resend.
2. Create a Segment named `Idirak Weekly`.
3. Optionally create a public Topic for the weekly newsletter.
4. Copy `.env.example` to `.env.local` for local development and fill in the values.
5. Add the same variables in Netlify under **Project configuration > Environment variables**.

Required variables:

```text
RESEND_API_KEY
RESEND_NEWSLETTER_SEGMENT_ID
NEWSLETTER_FROM
```

Optional variables:

```text
RESEND_NEWSLETTER_TOPIC_ID
NEWSLETTER_REPLY_TO
```

Every broadcast includes Resend's managed unsubscribe URL in both the HTML and plain-text versions.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

Production deploys use Netlify and `@netlify/plugin-nextjs`; configuration lives in `netlify.toml`.
