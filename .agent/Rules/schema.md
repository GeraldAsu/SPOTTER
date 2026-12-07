---
trigger: glob
globs: prisma/**
---

# SCHEMA.md

Job: the rules for reading, trusting, and changing the data model. This file holds rules about the schema and never a copy of it.

1. The Prisma schema file is the only source of the data model. This file never lists the full model.
   Reason: a copy can drift from the real schema, and an agent trusts a rules file more than it re checks.

2. The schema file is `prisma/schema.prisma`, the Prisma default. The PRD does not state a path.
   Reason: the agent needs one location to read. See the open question below.

3. Read the schema file before writing any query, model call, or schema change.
   Reason: the rules files use PRD field names, and the schema file is what actually exists.

4. The app connects through the pooled database connection, using `pgbouncer=true&connection_limit=1`. Only migrations use the direct, unpooled connection. The two are set by `DATABASE_URL` and `DIRECT_URL`.
   Reason: PRD section 8.1. Serverless functions run out of connections against a database that has gone to sleep.

5. The database is PostgreSQL with the pgvector extension, enabled through the Prisma `postgresqlExtensions` preview feature.
   Reason: PRD section 8.5. This is how vectors are stored next to the card data.

6. The embedding column length must equal the embedding model's output size, which is 768 in PRD section 7.1. If the model changes, rebuild the column and every stored vector.
   Reason: vectors of different lengths cannot be compared.

7. Never add a column for a value another rules file says is computed. These are membership status, in TIER_AND_STATUS.md, and balance, in LEDGER_AND_BALANCE.md.
   Reason: a stored copy can drift from the real value, and the schema is where that mistake gets made.

8. Tables that belong to the gym keep a gym ID.
   Reason: PRD section 5.2. Multi gym is out of scope, but the gym ID keeps it possible.

9. The card chunk table keeps its database CHECK constraint from PRD section 10.1, which makes a direct create or update fail. Do not remove or loosen it.
   Reason: PRD section 8.3. It is the runtime backstop for CARD_LIFECYCLE.md rule 5, behind the CI check.

10. The payment attempt idempotency key is unique in the database. Activation codes and PINs are stored only as hashes.
    Reason: FR-26, FR-1, and FR-3. The database must refuse a duplicate even if the app code forgets to check.

11. These fields must exist, because other rules files refer to them by name:
    - Gym: timezone, grace days, opening and closing minutes.
    - Member: member number, phone, tier, expiry date, cancelled date, opening balance.
    - MembershipPlan: tier, price in kobo, duration in days.
    - Payment: paid at and created at.
    - Card: status and last confirmed date. Card version: status. Card chunk: minimum tier.
    - QuestionLog: outcome and top similarity score.

    Reason: a rule that names a field that does not exist cannot be followed.

Open question: the PRD copy on hand stops partway through the `Staff` model in section 8.5. Sections 9 and 10 are missing, including the CHECK constraint (10.1) and the retrieval query (10.5). The PRD names these models elsewhere but the copy does not define them: Member, Card, CardVersion, CardChunk, ActivationCode, CheckIn, CheckInCode, Payment, PaymentAttempt, LedgerEntry, MembershipChange, DeskShift, QuestionLog, WrongAnswerReport, Handoff, PrivateAccessLog, and the member and staff session tables. Stop and ask for the rest of the PRD before writing them.
Open question: confirm `prisma/schema.prisma` as the schema path.