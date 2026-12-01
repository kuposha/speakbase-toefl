# Hosted AI authorization boundary — draft, staging only

This candidate does not change application routes, public frontend, Supabase
schema, accounts, provider permissions, or the real diagnostic workflow.
It introduces an isolated, unconnected Python adapter plus offline mocks.

## Verified existing integration contract

- integration/package42: database/staging/account-access.cjs checks confirmed
  authenticated identity and the caller's lifetime grant.
- database/staging/access-contract.sql defines the lifetime grant and RLS.
- Supabase Auth verification is server-side via GET /auth/v1/user; see
  https://supabase.com/docs/reference/javascript/auth-getuser and
  https://supabase.com/docs/guides/auth/jwts.
- The adapter intentionally recognizes lifetime grants only, not provisional
  legacy learning access. It refuses to use secret/service-role keys.
- A successful mocked test does not establish hosted access or real token
  revocation behavior. Actual project response shapes must be checked in
  staging with temporary approved accounts before integration.

## Proposed runtime boundary (not deployed)

1. Browser obtains the current session token through the existing cloud
   client, not through a user-entered global AI key.
2. Dedicated stable HTTPS AI endpoint checks that token against the exact
   staging Auth origin and reads the caller's lifetime grant under RLS.
   No positive authorization cache. Never forward the identity token to
   the model provider. A revoked grant is checked on the next request;
   access-token revocation semantics must be tested separately.
3. Resolve the lesson/task from the server's own immutable approved catalog;
   apply request-size validation and a global atomic quota plus per-user
   limits before inference. Do not accept client-defined model, instructions,
   provider URL, identity or entitlement. No automatic retry of requests.
4. Save the original answer independently of AI availability; unavailable,
   rejected or exhausted requests must not create fabricated grades.
5. Keep provider credentials and private answers out of logs, artifacts,
   browser code and URLs. Store feedback separately from the original answer;
   don't persist provider payloads. Treat response text as untrusted.
6. Do not send real answers or speech recordings to Cloudflare before
   provider eligibility, privacy, free-plan limits, model qualification and
   explicit release approval are satisfied. Audio recognition and
   pronunciation require a separate proven pipeline; text feedback is not
   pronunciation assessment.

## Remaining integration gates

- Choose a genuinely free persistent host compatible with the Python
  assessment validators, timeouts, secrets, and durable atomic quotas.
  GitHub Actions is a test runner, not an always-on API.
- Verify actual auth response and grant reads on disposable staging users,
  pending and revoked access, cross-account behavior, logout/expiry,
  simultaneous requests, replay and failure modes.
- Freeze a reviewed engine/catalog revision; qualify the real language model
  against all 112 original synthetic cases and manually review feedback.
  The six-case diagnostic is not qualification. No hosted weight digest
  is available, so the existing release criterion needs explicit review,
  not silent removal.
- Test browser/mobile integration only after server readiness. Production
  cutover and existing users' data remain under Astra's separate process.

No deployment, plan upgrade, real inference, or production data access was
performed for this change.
