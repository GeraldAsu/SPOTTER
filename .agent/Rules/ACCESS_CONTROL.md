---
trigger: always_on
---

# ACCESS_CONTROL.md

Job: how private member data is read and shown, and who may see it.

1. The member ID used for any private data comes only from the server-side session. A member ID sent in a request body or query string is ignored.
   Reason: FR-15. This one rule stops a member from reading another member's data by editing a request.

2. Only `src/server/auth/session.ts` reads the member session cookie.
   Reason: one place to check and one place to fix.

3. No file under `app/api/**` imports the Prisma client directly. All database access goes through modules under `src/server/`. A CI check fails the build on a match.
   Reason: PRD section 8.3. A route handler that reaches the database directly can skip every check in this file.

4. Every exported function in `src/server/private/*.ts` takes the member ID as its first argument.
   Reason: makes it visible at the call site that the function is scoped to one member.

5. Code under `src/server/retrieval/**` never references a private model: attendance, payments, ledger entries, member records, question logs, or access logs. A CI check fails the build on a match.
   Reason: PRD section 8.3. This keeps private data out of the search path by construction.

6. Private records are never embedded, never written to the vector index, and never searched by meaning.
   Reason: FR-16. Search by meaning is approximate, and a private fact must be exact.

7. Every private query writes a `PrivateAccessLog` row with the session member ID, the queried member ID, and the calling function. The nightly job checks that the two IDs match on every row and shows any mismatch on the owner review page.
   Reason: FR-16b. Prevention alone is a hope. This is how a bug that slips through gets caught.

8. Application code writes every number and date in a private answer from a code template. The language model never sees private rows. Its only job on this path is the intent and the date range.
   Reason: FR-17. A model that never touches a figure cannot garble one.

9. An attendance answer gives a count that equals the number of check in rows for that member and range, and lists every date. With no rows it says "No check ins recorded for July." with the month that was asked about.
   Reason: F-2. The member can count the dates herself, so the number can be trusted.

10. A database error on a private read returns "I cannot read your records right now" and the handoff in HANDOFF.md. It never returns a zero.
    Reason: F-2. A zero looks like real data and is the exact failure this product exists to prevent.

11. Staff can see a member's attendance, tier, and expiry date. Staff cannot see any member's balance or payment history.
    Reason: FR-43. Cash entry is the owner's control point, so money stays out of desk view.

12. Every private query has an isolation test verifying that a request or call supplying another member's ID still returns only the authenticated session member's own records.
    Reason: FR-15 and PRD section 6.4 acceptance criteria.