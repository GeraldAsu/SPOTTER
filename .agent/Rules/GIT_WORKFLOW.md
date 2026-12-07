---
trigger: always_on
---

# GIT_WORKFLOW.md

Job: commit, branch, and pull request conventions.

1. One commit covers one change. One change is one PRD requirement or one bug fix. A commit never mixes payment code with unrelated code.
   Reason: one broken change can be reverted without undoing other work.

2. A commit message states what changed and the requirement it touches, for example "FR-20: block duplicate check in for same day".
   Reason: every commit can be checked against the PRD line it claims to meet.

3. Branch names start with `feature/` or `fix/` followed by the feature or fix, for example `feature/f4-payment-webhook`.
   Reason: the branch list shows which PRD feature is in progress.

4. A pull request that touches `src/server/private/*`, `src/server/router/rules.ts`, or the payment webhook handler names the rules file that governs the change in its description.
   Reason: these are the highest risk paths, and naming the file forces a check against it.

5. No pull request merges while a CI check fails.
   Reason: the CI checks in PRD section 8.3 are the only automatic enforcement of several rules in ACCESS_CONTROL.md and CARD_LIFECYCLE.md.