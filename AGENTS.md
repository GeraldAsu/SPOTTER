# spotter

## Description
Spotter is a web app built for one gym with four hundred members. It answers member questions using only the gym's own approved records, lets a member check in, view her own attendance and balance, and pay her subscription. A confirmed payment extends her membership automatically, and any question it cannot or must not answer is handed to a named front desk officer.

## Who uses it
- Member: the only user of the app itself. She asks questions, checks in, views her own records, and pays.
- Staff: two front desk officers who share the desk one at a time. Who is on duty at a given moment is looked up from a shift record (PRD section 4, 6.7). They draft record cards for approval, set the daily check in code, issue activation codes, and record manual check ins. They use a separate staff screen and never open the member app.
- Owner: approves record cards, maintains the member list and membership plans, records cash and transfer payments, and runs a weekly review and answer audit. He uses a separate owner screen and never opens the member app.

## One thing the agent must do well
Never let Spotter state a private fact (attendance, balance, membership status) or a money figure that is not scoped to the current member's own session and backed by a source record with a date. A member's private data must never be reachable using another member's ID.

## Defined scope for the MVP
- F-1 Ask about the gym: answer from approved shared record cards allowed by the member's effective tier, with a report control on every answer. F-1 must refuse every question while fewer than thirty cards hold APPROVED status (FR-11b).
- F-2 My records: answer from the member's own private records, fetched by her exact member ID, with a report control on every answer.
- F-3 Check in: a four digit daily code entered inside the building during opening hours.
- F-4 Pay: renewal or arrears payment, settling into the gym's account, extending membership on confirmation.
- F-5 Ask the desk: names the officer on duty and opens WhatsApp with the question pre typed.
- Owner and staff screens exist to supply input. They are not counted as member facing features.
- No member account is activated before a fourteen day desk tally, thirty approved cards, and a twenty member, thirty day pilot (PRD section 5.4).

## Not in scope for the MVP
- Class booking and capacity management.
- Push notifications, reminders, or nudges.
- Trainer chat or member to staff messaging inside the app.
- Progress tracking, weight logs, or body metrics.
- Referrals, streaks, or leaderboards.
- Door access control.
- Multi gym support.
- A native Android app.

## Stack
- Next.js
- TypeScript
- Prisma
- PostgreSQL
- Payment provider: unresolved. The PRD names Paystack throughout (FR-24 to FR-31, section 8.1), and its webhook and settlement rules are written for that flow. A separate instruction named Flutterwave. Confirm which provider is authoritative before writing any payment code, and update this line with the decision.
- PGVector for vector data
- Gemini free tier for language and embedding calls

## Folder map
Only these five paths are established for Prisma/database access. For any file not listed here, stop and ask, since sections 9 through 14 of the PRD are missing from this project.
- `src/server/auth/session.ts`: the only place the member session cookie is read.
- `src/server/router/rules.ts`: the deterministic rules layer that runs before any model call.
- `src/server/private/*.ts`: private record queries. Every exported function takes the member ID as its first argument.
- `src/server/retrieval/search.ts`: the vector search query, filtered by the member's effective tier.
- `app/api/**`: Next.js route handlers. Only the five modules above may import the Prisma client. No other file may call Prisma.

Additional workspace paths:
- `.agent/Rules/`: project rules files.
- `.agent/Skills/`: agent skill folders (`<skill-name>/SKILL.md`).
- `design-tokens.tokens.json`: source of truth for visual design tokens.
- `scripts/convert-design-tokens.js` and `styles/design-tokens.css`: token converter script and generated CSS variables.

Staff and owner sessions use separate middleware, a separate cookie name, and a separate session table from `session.ts`. Never share session logic across member, staff, and owner (PRD section 8.3).

## How to work in this codebase
- Make one change at a time.
- Before running an install command for any package not already in package.json, stop and ask the user in the current conversation.
- Only the five modules in the Folder map may import the Prisma client. Do not edit the schema or run a migration without explicit approval in the current task.
- Payment and ledger rows are append only. No code may update or delete a `Payment` or `LedgerEntry` row. Corrections are a new offsetting entry, never an edit (PRD FR-47, FR-50).
- List assumptions at the end of every response.
- When the PRD is silent on something the current task needs, stop that part of the task, state the open question in the response, and continue only on parts that do not depend on the answer.

## Where the detailed rules live
All rules files live in `.agent/Rules/`, and all skills live in `.agent/Skills/`.
- Never answer patterns and categories: `src/server/router/rules.ts` and `.agent/Rules/NEVER_ANSWER_RULES.md`.
- Tier and derived status rules: `.agent/Rules/TIER_AND_STATUS.md` and PRD FR-51 to FR-53b.
- The question router and its classification rules: PRD section 7.4.
- The shared card answer flow and the grounding check: PRD sections 7.5 and 7.7.
- The private record flow: PRD section 7.6.
- The tier access table: PRD FR-52.
- The enforcement map for every access rule: PRD section 8.3.
- Check in rules, including the one per day limit, opening hours restriction, and daily code rotation: PRD section 6.5.
- Payment success rules, webhook verification, and the idempotency key: PRD section 6.6 (F-4).
- Owner and staff screen requirements and limits, including that staff cannot see any member's balance or payment history: PRD sections 6.8 and 6.9.
- The data model: PRD section 8.5 (the copy on hand is truncated, see Open Questions in the audit).

## Definitions
- Tier: a member's stored membership level. The PRD defines BASIC and PREMIUM.
- Effective tier: the tier used for every access decision. It equals the stored tier while the member is ACTIVE or in grace, and drops to BASIC once EXPIRED or CANCELLED (FR-52).
- Grace: the period right after expiry during which nothing changes for the member. Its length and what happens after it ends are in PRD section 6.10.
- Session: the signed cookie issued after PIN entry that carries the member ID the server trusts for every request. Its lifetime and renewal rules are in PRD section 6.1.
- Card: an approved written record maintained by staff and the owner, used to answer shared questions. A card has a status and a minimum tier (FR-11, FR-39). A retired or unapproved card must never appear in results. An answer with no visible source card must never be shown (FR-11, FR-12).
- Chunk: a piece of an approved card's text used in the search that answers a shared question. Only chunks from approved cards at or below the member's effective tier are used (FR-11).
- Private record: attendance, payment, or membership data belonging to one member. It is never embedded or searched by meaning. It is only readable through the member's own session ID (FR-15, FR-16).
- Handoff: naming the on duty front desk officer and opening WhatsApp with the member's question. Used whenever Spotter cannot or must not answer (F-5).
- Grounding check: the check that discards a shared card answer if it contains a figure not found in the source cards or the question (PRD section 7.7).
- Report control: a "this is wrong" link on every answer. Tapping it writes a report and thanks the member. It sends nothing to anyone and has no other effect (FR-37).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
