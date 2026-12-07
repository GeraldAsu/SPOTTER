---
trigger: model_decision
description: Read when writing, changing or deciding wether to write a test.
---

TESTING.md

Job: what must be tested before a task counts as done.

A feature is not done until every acceptance criterion listed for it in the requirements has a passing automated test. Reason: a feature checked by hand can break later without anyone noticing.
Every CI check that a rules file requires exists and runs on every pull request. Reason: these checks are the only automatic enforcement of those rules.
Tests never call a live external service, such as a model API or a payment provider. They use fakes. Reason: live calls hit free tier limits and can move real money.
A test lives next to the file it tests and is named `<file>.test.ts` (or `<file>.test.tsx` for React UI components). Reason: a file with no test is easy to see.
A task is not reported as done until its tests are written and passing. Reason: a task reported done without tests is an unstated assumption that it works.

Open question: if the project names no test runner, stop and ask which one to use before writing tests.