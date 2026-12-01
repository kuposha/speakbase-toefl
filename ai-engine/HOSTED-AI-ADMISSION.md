# Hosted admission guard — isolated candidate

This module is deliberately NOT wired to the diagnostic or any publicly
accessible service. It is an offline-tested admission contract, not deployment.

- Default ceilings: 9000 reserved neurons per UTC day globally, 4500 per
  verified user, 24 and 12 admitted requests respectively. These are
  conservative proposed ceilings for two learners, not a promise of actual
  provider billing or sufficient daily practice. The provider Free plan is
  still mandatory.
- Reserve a conservative upper bound for **all** attempts before inference,
  including any validator repair call. The HTTP client must never supply
  cost, user ID, or model selection. An authenticated server derives them.
- No refunds on failure, cancellation or process crash. No automatic retry.
  A duplicate request ID for that user is rejected. Seven UTC days of
  metadata are retained for replay detection; pruning happens on successful
  admissions. A new ID is a new bounded reservation, not a replay.
- Database contains user UUIDs, random request UUIDs, day and reserved cost.
  Treat it as private account-related metadata; do not include it in public
  artifacts or logs. No text, audio, scores or credentials are recorded.
- Initialize explicitly once in private storage. Use a single shared
  persistent SQLite file on a supported filesystem, not ephemeral runner
  disk or independent replica copies. Never reinitialize it to bypass caps.
  If hosting has no persistent shared disk, a different atomic durable
  backend must be implemented and tested before deployment.
- The provider-side cap remains authoritative. This ledger cannot measure
  consumption by other apps on the same account. Do not mix it with the
  existing diagnostic ledger or run production and diagnostics concurrently
  without shared global accounting. No production authorization or model
  access is granted by this module.

No calls to Cloudflare, Supabase, Desktop Commander or live users were made.
