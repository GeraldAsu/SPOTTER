---
trigger: always_on
---

# LEDGER_AND_BALANCE.md

Job: how money owed is recorded, summed, and shown.

1. Charges and opening balances are stored as positive amounts. Payments, credits, and refunds are stored as negative amounts. Entry types are OPENING_BALANCE, CHARGE, PAYMENT, and ADJUSTMENT.
   Reason: FR-17b. One sign convention means one meaning of every number.

2. Balance is the sum of the member's ledger entries, computed in SQL by exactly one function. Every balance display calls that function. No balance field is stored anywhere. A positive balance means she owes.
   Reason: FR-17b. A stored balance can drift from the ledger. This is the exact failure in the PRD's opening story.

3. Money is held as whole kobo integers, never as floating point numbers.
   Reason: the schema holds amounts in kobo. A rounding error in money cannot be recovered later.

4. A payment or ledger entry is never edited or deleted by anyone, including the owner. This covers in app, cash, and transfer payments. A mistake is corrected with an offsetting ADJUSTMENT entry that stays visible. The only removal is deletion under DATA_RETENTION.md.
   Reason: FR-47 and FR-50. The balance must always be reconstructable.

5. Only the owner records cash and transfer payments and posts charges. A payment records the member, amount, date, channel, and the staff ID that entered it. Charges are posted by hand in version one.
   Reason: FR-43, FR-47, and FR-48. Cash entry is the owner's control point, and automatic billing is version two.

6. Cash and transfer payments must be recorded the same calendar day they are received. Balance answers do not go live until the desk shows fourteen consecutive days of same day entry, measured as the gap between `Payment.paidAt` and `Payment.createdAt`. Until then F-2 answers attendance only.
   Reason: FR-47b. A balance built from late entries repeats the failure in the PRD's opening story.

7. A balance answer uses a fixed template: "Our records show 15,000 naira outstanding for July." It never says "You owe". It lists every entry with date, amount, channel, and who recorded it, and ends with "Correct as of DATE, based on payments recorded here."
   Reason: FR-18 and FR-17b. The app reports what the records show and never rules on a money dispute.

8. With no entries the answer is "No payments recorded yet. Ask the front desk if you paid in cash."
   Reason: F-2. It sends a cash payer to a person instead of showing a bare zero.

9. The cached balance on the home screen uses the same "Correct as of DATE" framing. If it is more than twenty four hours old, the figure is hidden and the screen says "Open to refresh".
   Reason: FR-8b. The home screen is where a stale figure would be seen most often.

10. Every successful payment produces a receipt with amount, date, reference, and channel. Receipts survive expiry and cancellation.
    Reason: FR-31. A missing receipt is what left the member in the PRD's opening story with no proof.