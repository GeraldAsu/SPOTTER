---
name: acceptance-check
description: "Use when a feature or requirements section is finished and must be checked against its acceptance criteria. Produces a table of each criterion, its test, and its status."
---

# acceptance-check

1. Read the requirements section number from the request. If the request names none, stop and ask for it.
2. Open `PRD.md` in the project root. Find that section. If `PRD.md` or the section is missing, stop and say so.
3. Find the list labelled "Acceptance criteria" in that section. If there is none, stop and report "No acceptance criteria in section X".
4. Copy each criterion into a numbered list, word for word. Label them C1, C2, C3, and so on.
5. Search the project for tests that prove each criterion. Tests are files that end in `.test.ts`.
6. Write the test file name and the test name beside each criterion. Write MISSING where you find no test.
7. Open `AGENTS.md`. Find the rules folder it names.
8. Search that folder for lines that start with "Open question". Copy each line that a criterion depends on. Write "None" if no line applies.
9. Find the test command. If the project names none, stop and ask which test runner to use.
10. Run the tests from step 6. Follow `TESTING.md` rule 3 for what the tests may call. Skip this step if no test exists.
11. Give each criterion one status. PASS means the test ran and passed. FAIL means the test ran and failed. MISSING means no test exists. BLOCKED means the criterion depends on an open question from step 8.
12. Decide if the feature is done. Apply `TESTING.md` rules 1 and 5. Write "Done" or "Not done".
13. For each criterion that is not PASS, write one line that names the test to add or the question to answer. Do not write the test. Do not change any code or rules file during this check.
14. Report in this order: the section checked, the table of criterion, test, and status, the open questions from step 8, and the done decision.