---
trigger: model_decision
description: "Read when checking or computing membership status, grace period, or effective tier access."
---

# TIER_AND_STATUS.md

Job: how membership status and effective tier are derived from member and gym records, and what each tier may access.

1. Membership status is never stored. It is computed by one function, `effectiveStatus(member, gym, now)`, from `expiryDate`, the gym's `graceDays`, and `cancelledAt`. Its values are `ACTIVE`, `GRACE`, `EXPIRED`, and `CANCELLED`.
   Reason: FR-51. Nothing can drift, and no scheduled job is needed to move members between states.

2. Expiry triggers three days of grace (`graceDays`, default 3) during which nothing changes for the member. After grace, the expired rules apply, while an expired member keeps her full attendance history, payment history, receipts, the timetable, the price list, and the pay button.
   Reason: FR-53 and FR-53b. Locking an expired member out of her own history or the price list works against renewal.

3. Effective tier is computed by one function, `effectiveTier(member, gym, now)`. It returns the member's stored tier (`BASIC` or `PREMIUM`) while `ACTIVE` or `GRACE`, and `BASIC` once `EXPIRED` or `CANCELLED`. Only the effective tier is passed to retrieval.
   Reason: FR-52. Retrieval tier gating must reflect current entitlement, not a stale stored tier.

4. Feature and content access follows the FR-52 tier table:

   | What | Basic | Premium | Expired or cancelled |
   | --- | --- | --- | --- |
   | Timetable | Yes | Yes | Yes |
   | Prices | Yes | Yes | Yes |
   | Rules and access hours | Yes | Yes | Yes |
   | Guest policy | Yes | Yes | Yes |
   | Pause and cancellation terms | Yes | Yes | Yes |
   | Written training plans | No | Yes | No |
   | Trainer guidance | No | Yes | No |
   | Own attendance history | Yes | Yes | Yes |
   | Own payment history and receipts | Yes | Yes | Yes |
   | Check in | Yes | Yes | No |
   | Pay | Yes | Yes | Yes |

   Reason: FR-52 and FR-23b.
