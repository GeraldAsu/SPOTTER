---
trigger: always_on
---

# CARD_LIFECYCLE.md

Job: how a record card moves from draft to live, which cards may be searched, and what may write a card chunk.

1. A card version has one of five statuses: DRAFT, PENDING_APPROVAL, APPROVED, REJECTED, RETIRED.
   Reason: these are the only states code should check against.

2. When staff save a card (title, category, body, minimum tier), a new version is created with status PENDING_APPROVAL. The live version does not change.
   Reason: FR-39. A member never sees an unreviewed edit.

3. Only the owner sets a version to APPROVED or REJECTED. Rejecting returns it to staff with a note.
   Reason: FR-44. The gym answers for what Spotter says, so the owner signs off every card.

4. Approving a version stamps the approver and the time, sets the last confirmed date, and triggers reindexing. Card text is embedded at approval time, never per request.
   Reason: FR-44 and PRD section 7.1. Embedding at approval saves free tier calls and makes search match only approved text.

5. No code calls a direct create or update on a card chunk. Chunks are written only by the reindex step that approval triggers. A CI check fails the build on a match. The reindex step is in PRD section 9.6, which is not in the copy on hand. Stop and ask for it before building reindexing.
   Reason: PRD section 8.3. Any other write can put unapproved or stale text into search.

6. Reconfirming a card past its review interval, with no edits, updates only the last confirmed date. It does not reindex. Cards past their interval appear in the owner's reconfirm list.
   Reason: FR-45. The text did not change, so the index is still correct.

7. A card is eligible for search only when the card status is APPROVED, its current version is APPROVED, and its chunk minimum tier is at or below the member's effective tier. The filter runs inside the SQL WHERE clause, before ranking. A retired card never appears, even if its chunks were not deleted.
   Reason: FR-11. Filtering after ranking can let a Premium only card be ranked for a Basic member.