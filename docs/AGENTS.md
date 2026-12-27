# Agent and contributor instructions

## Project rules

- Make small, focused changes that support the THB hotel and dining website.
- Follow existing React component and CSS conventions; keep labels, responsive layouts, and accessible status feedback.
- Never invent property facts, guest data, ratings, prices, or successful booking outcomes.
- Booking requests are pending inquiries. Do not describe them as confirmed without a separate property confirmation flow.
- Keep service-role credentials, Resend API keys, and other secrets out of source, browser bundles, chat, logs, and commits.
- Validate all untrusted inputs server-side. Preserve database RLS and origin/rate-limit protections when changing the booking path.
- Update the relevant file(s) in `docs/` when product scope, schema, API, integrations, or setup instructions change.

## Useful commands

```bash
npm install
npm run dev
npm run build
git diff --check
```

The Supabase Edge Function targets the Deno runtime. Run `deno check supabase/functions/booking-request/index.ts` when Deno is available; a frontend build alone does not validate the deployed function or database policies.

## Before considering backend changes complete

- Verify client and server validation agree.
- Verify expected database constraints and RLS roles.
- Verify notification failures do not falsely imply that persistence failed or a booking is confirmed.
- Test unauthorized, invalid, rate-limited, and service-unavailable paths without using real guest data.
