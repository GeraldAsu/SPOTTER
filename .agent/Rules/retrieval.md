---
trigger: glob
globs: "**/retrieval/**/*.ts, src/server/retrieval/**"
---

# RETRIEVAL.md

Job: how a shared question is matched to approved card text, from embedding the question to handing chunks to the answer model.

1. Only approved card versions are embedded, and only their title, body, category, and minimum tier. What must never be embedded is in ACCESS_CONTROL.md.
   Reason: PRD section 7.2. The index may hold only text the owner approved.

2. Vectors are stored with the pgvector extension, enabled through the Prisma `postgresqlExtensions` preview feature.
   Reason: PRD section 8.5. Vectors sit next to the card data they describe.

3. Card text and questions use the same embedding model. The vector column length equals that model's output size, which is 768 in PRD section 7.1. If the model changes, rebuild the column and every stored vector.
   Reason: vectors of different lengths, or from different models, cannot be compared.

4. Each question is embedded once, at request time. Card text is embedded at approval, as set in CARD_LIFECYCLE.md.
   Reason: PRD section 7.1. A question is the only text embedded per request, which saves free tier calls.

5. The search returns only eligible cards: the card status is APPROVED, its current version is APPROVED, and its chunk minimum tier is at or below the member's effective tier. The filter runs inside the SQL WHERE clause, before ranking, never after. A retired card never appears, even if its chunks were not deleted.
   Reason: FR-11. Filtering after ranking can let a Premium only card be ranked for a Basic member.

6. The search ranks by cosine similarity and returns the top five chunks.
   Reason: PRD section 8.2. A fixed small number bounds the size of the answer prompt.

7. Chunks below 0.70 cosine similarity are dropped. If none remain, no language model call is made and the no answer response in HANDOFF.md is returned. The 0.70 value is a starting point from the PRD, to be recalibrated in week two from the logged top score.
   Reason: PRD section 7.5. A model handed nothing relevant is likely to invent something.

8. While fewer than thirty cards are APPROVED, F-1 refuses every question. This is a runtime check, not a launch note.
   Reason: FR-11b. A member who gets "I do not have that" twice never opens the app again.

9. Database wake up after idle counts as part of the vector query time, not as a separate step. The stage budgets are in GROUNDING_AND_PROMPTS.md.
   Reason: PRD section 7.9. The first query after idle is slow, and the budget already allows for it.

10. The search has tests for: a Basic member asking about training plans gets the no answer response, an expired Premium member gets Basic results only, and a retired card never appears.
    Reason: each one is a promise the product makes about what it will not show.

Open question: PRD sections 9 and 10 are not in the copy on hand. They hold how a card is split into chunks (9), the exact search query (10.5), and the vector index settings. Stop and ask before writing the chunking or the query.