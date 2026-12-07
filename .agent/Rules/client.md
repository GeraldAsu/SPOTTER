---
trigger: glob
globs: "public/sw.js, app/**/*.tsx, src/app/**/*.tsx"
---

CLIENT.md

Job: how the member app behaves on the phone: what it loads, what it caches, and what it shows without a network. Visual design is not covered here.

The member app is a web app saved to the home screen. Do not build a native app. Reason: PRD section 5.2. Storage and update data cost the member money.
The home screen shows cached status first and refreshes it in the background. Status is effective tier, expiry date, days trained this month, and balance. Reason: FR-8. The member sees something at once, even on a weak connection.
The home screen makes at most one network request on open. A warm open transfers under fifty kilobytes. Reason: FR-10. At typical bundle prices this keeps sixteen opens a month under one naira of data. The fifty kilobyte figure is an assumption in the PRD.
The home screen renders with no network at all, using cached data. Reason: FR-8 acceptance criteria. Signal and power are unreliable for the member.
The service worker caches only the app shell, the eight suggested questions, and the last status payload. Answers are never cached, as set in GROUNDING_AND_PROMPTS.md. Reason: PRD section 8.4. Anything more costs the member storage and risks showing stale facts.
The eight suggested questions come from the owner's configuration, built from the desk tally. Free typing sits below them and is never required. A typed question is at most four hundred characters. Reason: FR-9 and F-1. Most members tap, and typing is slow on a phone.
A new member with no check ins sees "0 days this month" and no error. Reason: FR-8 empty state. An error on a first open would teach her the app is broken.
The home screen has tests for: it renders offline from cache, and a cached balance older than twenty four hours never shows a figure. The balance rule is in LEDGER_AND_BALANCE.md. Reason: both are acceptance criteria in the PRD.

Open question: the PRD does not say where the service worker file lives. Stop and ask, as the AGENTS.md folder map note says.