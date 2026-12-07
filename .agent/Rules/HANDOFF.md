---
trigger: always_on
---

# HANDOFF.md

Job: how Spotter hands a member to a named person when it cannot or must not answer.

1. A handoff is offered on a no answer, a policy refusal, a blocked ungrounded answer, an error, or when the member taps the handoff control.
   Reason: F-5. Every dead end needs a next step.

2. The no answer sentence is fixed: "I do not have that in the gym's records." Nothing is added, nothing is guessed, and no near answer is offered.
   Reason: FR-32. A hedge here is the failure this product exists to prevent.

3. The server finds the desk shift covering now and returns that officer's name and WhatsApp number. The screen shows one sentence and a button reading "Send this to NAME". Every refusal names a specific person, never "the front desk".
   Reason: F-5. A named person is a real next step.

4. Outside desk hours the app names the officer on the next shift and says when the desk opens. The button still opens WhatsApp.
   Reason: FR-33. A member at nine at night still has a route.

5. Tapping the button opens WhatsApp with the question, her member number, and her name already typed. The text is URL encoded so apostrophes survive.
   Reason: F-5. She should not retype anything, and a broken apostrophe corrupts the message.

6. The server writes a `Handoff` row linked to the `QuestionLog`.
   Reason: F-5. It shows the owner how often the app sends people to the desk.

Open question: the PRD does not say what to show when no desk shift covers now and no next shift exists. Stop and ask.