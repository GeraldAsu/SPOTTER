---
trigger: always_on
---

PRIVACY.md

Job: what the member is told about her data, who is responsible for it, and what leaves the system.

The privacy notice is shown at activation and accepted before the PIN is set. It states what is stored, who sees it, how long it is kept, and how to request a copy or deletion. It is plain English and fits on one screen. Reason: FR-58. A member can only agree to what she can read in a minute.
The retention periods in the notice must match DATA_RETENTION.md. Reason: a notice that disagrees with the code is a broken promise.
The notice and the contract both state that the gym is the data controller and the developer is a data processor acting on the gym's instructions. Reason: FR-59. Under the Nigeria Data Protection Act this decides who answers for a breach.
If the gym ends the contract, the owner receives a full export of all gym and member data in CSV within fourteen days. All data is deleted from the developer's systems within thirty days of the owner confirming the export. This is written into the contract before launch. Reason: FR-61. The gym must be able to leave with its data, and the developer must not keep it.
Model prompts contain only the question text, today's date, and approved card text. They never contain member names, phone numbers, or private records. Reason: PRD sections 7.2 and 7.4. Less personal data leaves the system, and the private records rule is in ACCESS_CONTROL.md.

Open question: the PRD does not say how a member's request for a copy or deletion is handled, only that the notice must say how to make it. Stop and ask. Open question: the PRD does not say how the export and deletion in rule 4 are carried out, by a script or by hand. Stop and ask. Open question: the PRD does not say whether the notice must mention that question text is sent to the model provider, or what the provider's data terms are on the free tier. Check the provider's terms before launch.