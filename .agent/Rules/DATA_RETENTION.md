---
trigger: always_on
---

# DATA_RETENTION.md

Job: how long each kind of record is kept before deletion.

Note: contract level export and deletion on exit are a legal commitment between the business and the gym owner, not a coding task. They are tracked outside this file.

1. Check in records, question logs, and private access logs are kept for twenty four months, then deleted.
   Reason: FR-60. These are operational records with no financial duty, and keeping less personal data leaves less to leak.

2. Payment records and receipts are kept for seven years.
   Reason: FR-60. They are financial records.

3. A member's identity record is kept while the membership is active and for twenty four months after cancellation.
   Reason: FR-60. The PRD gives no further reason, so treat the period as fixed.

4. The PRD does not say how deletion runs. Stop and ask before building it.
   Reason: the PRD limits version one to two scheduled jobs, so a third is the project owner's decision.

Open question: payment records are kept seven years, but the member identity record is deleted twenty four months after cancellation, and ledger rows point to a member. The PRD does not say what happens to those rows. Stop and ask.
Open question: the PRD does not say what date the twenty four months are counted from. Stop and ask.