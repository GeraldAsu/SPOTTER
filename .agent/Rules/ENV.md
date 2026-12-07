---
trigger: model_decision
description: "Use when adding or reading environment variables, editing .env or .env.example, or configuring database or provider keys."
---

# ENV.md

Job: which environment variables the app reads, where their values are set, and how they are named.

1. `DATABASE_URL` is the pooled database endpoint, with `pgbouncer=true&connection_limit=1`. `DIRECT_URL` is the unpooled endpoint, used only by Prisma Migrate.
   Reason: PRD section 8.1. Serverless functions run out of connections against a database that has gone to sleep, and migrations need a direct connection.

2. The PRD names only those two variables. For any other variable, such as the model key, the payment key, or the webhook secret, state the proposed name in the response and wait for approval.
   Reason: names the PRD does not give are a decision for the project owner, and the payment provider is still unresolved.

3. Secret values live only in environment variables. Environment files are ignored by version control.
   Reason: this is the one place SECURITY.md rule 1 allows a secret to exist.

4. Whenever you add a variable, add its name to `.env.example` in the same change, with no real value.
   Reason: the next session can see what must be set without ever seeing a secret.

5. Local and test runs use the payment provider's test mode credentials. Live credentials exist only in the production hosting settings.
   Reason: PRD section 8.1 says test mode is free, and live credentials can move real money.

6. The app stops at startup with a message naming any required variable that is missing.
   Reason: a missing key otherwise shows up later as a vague error in the middle of a member's request.

Which variables must never reach the browser, and what must never appear in logs, is in SECURITY.md.

Open question: the PRD does not say where the startup check in rule 6 lives. Stop and ask, using STRUCTURE.md rule 3.