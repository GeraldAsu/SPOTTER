---
trigger: always_on
---

# CODE_STYLE.md

Job: naming, file organization, and error handling patterns that a linter or compiler does not enforce on its own.

1. Every file has one job. If a file does two unrelated things, split it.
   Reason: each module in the AGENTS.md folder map has exactly one responsibility, and the access rules depend on that.

2. File names describe what the file does. Names like `utils.ts` or `helpers.ts` are not allowed.
   Reason: generic names collect unrelated code over time.

3. Never write a hardcoded string or number for a value that is also a schema enum, such as a tier, a card status, or a payment status. Import and use the enum.
   Reason: a typo in a hardcoded string never matches the real value, and nothing warns you.

4. Name the parameter `memberId` wherever a function takes a member ID, never `id` or `userId`.
   Reason: one name makes every member scoped function easy to find with a search. The first argument rule for private functions is in ACCESS_CONTROL.md.

5. Every catch block logs the error, returns the error response the PRD defines for that feature, or re throws. It never carries on as if nothing failed.
   Reason: a swallowed error is how a failure turns into an invented answer or a zero.

6. Modules export named functions or types. The only default exports allowed are files Next.js requires to have one, such as page and layout files.
   Reason: named exports can be found by search, which the CI checks in PRD section 8.3 depend on.