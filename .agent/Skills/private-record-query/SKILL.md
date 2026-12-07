---
name: private-record-query
description: "Use when adding one function that reads a single member's own records, such as attendance, balance, or membership."
---

# private-record-query

1. Name the intent you are building: PRIVATE_ATTENDANCE, PRIVATE_BALANCE, or PRIVATE_MEMBERSHIP. If the request names none, stop and ask.
2. Build one function per run. If the request names more than one intent, build the first. Write which ones you did not start.
3. List the rules files to read. Always list `ACCESS_CONTROL.md`. Add `LEDGER_AND_BALANCE.md` for balance. Add `TIER_AND_STATUS.md` for membership.
4. Check that each listed file exists in the rules folder that `AGENTS.md` names. If one is missing, stop and name it.
5. Read each listed file in full. Write "Read:" and the file names in your reply.
6. Open `PRD.md`. For attendance and balance, read section 6.4. For every intent, read section 7.6. If a section is missing, stop and say so.
7. For membership, note that section 6.4 has no flow for it. Ask the user for the answer wording before you continue.
8. Open the schema file named in `SCHEMA.md` rule 2. If it does not exist, stop and say so.
9. List each field the query reads. Confirm each one exists in the schema. If one is missing, stop and ask. Follow `SCHEMA.md` rule 3.
10. Create one file in `src/server/private/`. Follow `CODE_STYLE.md` rule 2 for the name.
11. Write one exported function in that file. Follow `ACCESS_CONTROL.md` rule 4 for its first argument and the argument's name.
12. Add the access log write. Follow `ACCESS_CONTROL.md` rule 7.
13. List every database query in the function. Write the line number of each query and the line number where it uses `memberId`. Fix any query that lacks one.
14. Render the answer from a code template. Follow `ACCESS_CONTROL.md` rule 8.
15. For balance, follow `LEDGER_AND_BALANCE.md` rules 2 and 7. For membership, call the functions that `TIER_AND_STATUS.md` rules 1 and 3 name.
16. Add the empty state and the error state. For attendance, follow `ACCESS_CONTROL.md` rule 9. For every intent, follow rule 10. For balance, follow `LEDGER_AND_BALANCE.md` rule 8 for the empty state.
17. Write the isolation test. Follow `ACCESS_CONTROL.md` rule 12. Save it next to the function as `<file>.test.ts`.
18. Run the new test file. Follow `TESTING.md` rule 3 for what it may call.
19. Run the CI checks that `ACCESS_CONTROL.md` rules 3 and 5 name. If one does not exist yet, write "CI check not built".
20. End your reply with "Run /acceptance-check for PRD section 6.4 to check the acceptance criteria." For membership, write that the PRD has no acceptance criteria for it.