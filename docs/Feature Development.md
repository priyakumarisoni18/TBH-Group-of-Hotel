# Feature development workflow

1. **Define behavior.** Identify the guest/admin user, expected input/output, loading/error/empty states, and whether the feature changes data or security boundaries.
2. **Read existing patterns.** Inspect the related components, CSS, Supabase client, Edge Function, and migration before adding abstractions.
3. **Implement the narrowest end-to-end change.**
   - Frontend: accessible labels, constraints, pending state, explicit error, and success only after confirmed persistence.
   - Backend: parse and validate all untrusted inputs; do not trust browser-only validation.
   - Database: add a new ordered migration; preserve least privilege and RLS.
4. **Preserve booking semantics.** A request means “please check availability,” not “the stay/table is reserved.”
5. **Update documentation.** Update the relevant core references and workflow guide.
6. **Validate.** Run `npm run build` and `git diff --check`; run Deno checks and targeted end-to-end tests for changed backend behavior when available.
7. **Review privacy/security.** Ensure personal data is minimized, HTML/email content is escaped, authorization is server-enforced, and no secret enters frontend assets.

## Database changes

- Add a new SQL migration; do not silently modify an already-applied migration.
- Use explicit constraints and indexes when justified by actual queries.
- Check insert/update/select privileges and RLS behavior for anonymous, authenticated non-admin, admin, and service-role callers.

## UI changes

- Keep the UI responsive and keyboard accessible.
- Use honest placeholders for unprovided property details.
- Never include real guest data in tests, screenshots, example records, or commits.
