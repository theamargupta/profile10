# AI-slop prevention: ESLint 2 rules + aislop noise-fixed on-demand

Rollout of the pattern piloted in amar-gupta-admin (see that repo's
docs/specs/2026-12-02-aislop-eslint-slop.md for the four-scanner measurement and
why only two patterns are enforced).

## What it does

1. `eslint.config.mjs` gains one block over `**/*.{ts,tsx}`, both at `warn`:
   - `no-empty` with `allowEmptyCatch: false`.
   - `no-restricted-syntax` on `TSAsExpression > TSAsExpression` (double cast).
2. `.aislop/config.yml` turns off `ai-slop/hallucinated-import` for consistency
   with the other repos and so aislop stays usable on demand for security.

## Proof

- `eslint .` → 2 double-cast warnings, 0 empty-catch, 0 errors, exit 0
  (non-blocking). This repo is small, so the count is low by design.
- Mechanism red→green proven in the admin pilot.

## Still open (not in this change)

- aislop flagged 2 `dangerouslySetInnerHTML` (XSS) here. That is a code fix,
  tracked separately, not part of this lint-rule rollout.
