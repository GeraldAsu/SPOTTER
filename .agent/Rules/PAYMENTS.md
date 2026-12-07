---
trigger: glob
globs: "**/payments/**/*.ts, src/server/payment**, app/api/payments/**"
---

# PAYMENTS.md

Job: how an in app payment is started, confirmed, and turned into a membership extension.

1. A payment starts only after PIN re entry, as set in AUTH_AND_SESSIONS.md. The client sends an idempotency key and the purpose, RENEWAL or ARREARS, to `POST /api/payments/initiate`. The server creates a `PaymentAttempt` with status PENDING, a unique reference, and the purpose, then starts the provider transaction.
   Reason: FR-6 and F-4. The attempt row exists before any money moves, so there is always a record.

2. The idempotency key is unique in the database. A repeated key returns the existing attempt and never starts a second charge.
   Reason: FR-26. A double tap must not charge twice.

3. A renewal amount comes from the `MembershipPlan` for her tier. An arrears amount comes from the balance function in LEDGER_AND_BALANCE.md. Neither is read from the prices card text.
   Reason: FR-24c. The prices card is prose for humans.

4. Only a verified webhook at `POST /api/payments/webhook` marks a payment successful. The browser redirect is a hint and never proof.
   Reason: FR-24. The browser can be closed or lie. The webhook is the provider confirming the money moved.

5. The webhook signature is verified before anything is written. An unverified call is logged and discarded.
   Reason: FR-25. It stops a forged call from creating a payment.

6. On a verified webhook, one database transaction marks the attempt SUCCESS, creates the `Payment`, creates the ledger entry, and for RENEWAL applies rule 7.
   Reason: F-4. A partial write would take money without recording it, or extend a membership without payment.

7. A confirmed renewal extends the expiry date by the plan's duration in days, counted from the later of today and the current expiry date. A `MembershipChange` row records the old and new values with the payment reference. No staff action is needed or waited for. An owner recorded cash or transfer payment marked as a renewal follows this same rule.
   Reason: FR-24b and FR-47c. Otherwise paying in the app is slower than paying cash, and a member who pays at nine at night is locked out the next morning.

8. The screen polls the attempt for up to ninety seconds, then says the gym is confirming. If the network drops, the attempt stays PENDING. On reopening, the pending attempt sits at the top with "We are confirming a payment of AMOUNT from DATE."
   Reason: FR-28. A member must see that her payment was not lost.

9. A member with a PENDING attempt is never treated as expired. Access holds for twenty four hours from the attempt.
   Reason: FR-27. A slow confirmation must not lock out a member who has paid.

10. An attempt still PENDING after twenty four hours is marked ABANDONED by the nightly sweep and shown on the owner review page. It is never marked FAILED without the provider confirming it, because the money may have moved.
    Reason: FR-29. A payment still pending may have succeeded at the provider, so calling it failed could be wrong.

11. If the provider fails at initiation, the reply is "Payment could not start. Try again or pay at the desk." and the attempt is marked FAILED with the reason recorded.
    Reason: F-4. The member gets a next step and the owner gets the cause.

12. The app never holds a balance, never stores card details, and never touches money. Funds settle into the gym's own bank account.
    Reason: FR-30. It keeps the app out of handling money.

13. The payment code has tests for: a wrong signature changes nothing, a repeated idempotency key creates one attempt, a payment confirmed by webhook after the browser was killed is still recorded once, and a member expired by one day who pays a renewal at nine at night can check in at seven the next morning with no staff action.
    Reason: this is the one path where a bug costs the gym real money.

Open question: the PRD names Paystack throughout, but the stack names Flutterwave. Signature checks and webhook payloads differ by provider. Stop and ask before building anything in this file.
Open question: the PRD does not say what happens when the provider delivers the same webhook twice. Stop and ask.