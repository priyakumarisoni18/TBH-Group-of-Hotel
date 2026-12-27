# Testing and QA

## Available checks

```bash
npm run build
git diff --check
```

The production build checks frontend bundling. It does not validate Deno runtime behavior, remote Supabase configuration, database policies, or email delivery.

## Local smoke checks

- Open `/`, `/hotels/archie-regency`, `/hotels/golden-leaf`, `/restaurants/the-hungry-bird`, and `/admin`.
- Verify mobile widths do not introduce horizontal overflow and all inputs have labels.
- Without `.env` values, submit both forms and confirm they show a setup error, not success.
- With a non-production Supabase project, submit valid room and table requests and verify one pending row and a reference ID for each.
- Verify request details in email are escaped and notifications identify the request as unconfirmed.

## Backend/security checks

- Reject malformed JSON, unknown properties/types, invalid contact fields, past dates, checkout not after check-in, invalid counts, and invalid time.
- Verify CORS accepts configured origins and rejects an unconfigured browser origin.
- Verify the sixth request in a 15-minute window is rate-limited and no request row is inserted for it.
- Verify direct anonymous table reads/inserts fail.
- Verify authenticated non-admins cannot read or update requests.
- Verify admins can read requests and update only status.
- Simulate database and email provider failures. Database failures must not return success; email failure after persistence must not lose the saved request or claim confirmation.

## Release checklist

- [ ] Production Supabase migration applied and function deployed.
- [ ] Production origin configured and tested.
- [ ] Resend sender verified and both recipient paths tested.
- [ ] Admin role and RLS tested using non-production accounts.
- [ ] No secrets or guest data in frontend bundles or repository.
- [ ] Hosting SPA fallback verified on nested routes.
- [ ] Privacy notice, data retention, support contacts, and backup plan approved.
- [ ] Business confirms property availability handling and guest follow-up process.
