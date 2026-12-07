---
trigger: always_on
description: Whenever the Agent needs to run commands in the codebase
---

# GROUNDING_AND_PROMPTS.md

Job: the model calls on the ask path, when they are skipped, and the checks on what they return.

1. The router model only classifies. It returns JSON with an intent (SHARED_QUESTION, PRIVATE_ATTENDANCE, PRIVATE_BALANCE, PRIVATE_MEMBERSHIP, REFUSED_POLICY, or UNCLEAR), two dates, and a refusal reason. It never answers.
   Reason: PRD section 7.4. Classifying and answering are kept apart so the part that touches private data stays simple.

2. A tapped suggested question carries a fixed intent and skips the router call.
   Reason: FR-9. The intent is already known, so the call only costs time and data.

3. Dates from the router are checked in code against a five year window. A date outside it makes the intent UNCLEAR. A month with no year means the most recent past occurrence of that month.
   Reason: PRD section 7.4. A model date is a guess, and a bad one would query nonsense.

4. The embedding model and the language model are each called through one interface module.
   Reason: PRD section 7.1. Free tiers change, and one module makes a swap cost an hour.

5. The shared path embeds the question, searches only the cards that CARD_LIFECYCLE.md makes eligible, and drops chunks below 0.70 cosine similarity. If none remain, no language model call is made and the no answer response in HANDOFF.md is returned.
   Reason: PRD section 7.5. A model handed nothing relevant is likely to invent something. The 0.70 value is a starting point from the PRD, to be recalibrated in week two from the logged top score.

6. The router prompt and answer prompt are in PRD sections 7.4 and 7.7. Use them as written. Do not reword a hard rule in them without approval. The answer prompt makes the model reply exactly `NO_ANSWER` when the cards lack the answer, and treat that reply as the no answer response.
   Reason: each hard rule closes a specific failure, such as outside knowledge, an invented figure, or medical advice.

7. The language model runs at temperature zero.
   Reason: PRD section 7.8. It removes random variation from a fact only task.

8. After the model answers, a grounding check takes every digit sequence in the answer, with commas, colons, full stops, and currency symbols removed. Each one must appear in the source cards or the question. Numbers written as words are not checked.
   Reason: PRD section 7.7. It catches an invented price or time, the costliest wrong answers. Spelled out numbers are skipped because the false alarms would be constant.

9. If the grounding check fails, the answer is discarded, never repaired. The no answer response is returned and the outcome is BLOCKED_UNGROUNDED. The owner review page shows the count.
   Reason: PRD section 7.7. A repaired wrong answer is still wrong, and a visible count shows when the check fires too often.

10. Every shared answer shows the source card body and its last confirmed date. An answer with no source card is never shown. A card past its review interval still answers and shows "This was last confirmed on DATE."
    Reason: FR-12 and FR-14. The member can see where a fact came from and how old it is.

11. Each stage has a time budget: rules layer 50 ms, router 3 s, embedding 2 s, vector query 1 s, answer 5 s, hard ceiling 11 s. A working state shows after 2 seconds. Past the ceiling the reply is "I cannot reach the gym's records right now" with the handoff, never a general knowledge answer.
    Reason: PRD section 7.9. Members on small data bundles will not wait, and an error is better than a guess.

12. Every question writes one `QuestionLog` row with its outcome and top similarity score before the response returns.
    Reason: FR-37 and PRD section 7.5. The weekly review and later tuning depend on this record.

13. Answers are never cached.
    Reason: PRD section 8.4. A stale answer about a price is the failure this product exists to prevent.

14. Every answer carries a "this is wrong" control. Tapping it writes a `WrongAnswerReport` linked to the `QuestionLog`, opens a one line note field, and thanks the member. It sends nothing to anyone.
    Reason: FR-37. Version one sends no messages first, and reports feed the weekly review.