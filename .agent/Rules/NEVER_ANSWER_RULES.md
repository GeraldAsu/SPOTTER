---
trigger: glob
globs: src/server/router/**
---

# NEVER_ANSWER_RULES.md

Job: the fixed list of questions refused before any model call, and the patterns that detect them.

1. A deterministic check in `src/server/router/rules.ts` runs before any model call and before retrieval.
   Reason: PRD section 7.3. A model classifier is probabilistic, and a probabilistic guard is not a boundary for medical harm or another member's privacy.

2. The refused categories are: anything about another member, including whether they attended; anything medical, including injury, pain, diet, supplements, and whether to train through something; whether the door will open right now; refunds, waivers, discounts, and cancellation decisions; complaints about staff conduct.
   Reason: FR-35. The gym decided Spotter never touches these.

3. Matching is case insensitive and on word boundaries, using this published list. Stems are matched at the start of a word.

   | Category | Patterns |
   |---|---|
   | MEDICAL | injur, pain, hurt, ache, sprain, strain, physio, doctor, hospital, medication, diet, calorie, supplement, protein, creatine, steroid, pregnan, asthma, diabet, blood pressure |
   | OTHER_MEMBER | any registered member's first or last name, her attendance, his attendance, someone else, another member, who else, did NAME |
   | DOOR_ACCESS | can I get in, will my card work, let me in, open the door, am I allowed in right now |
   | MONEY_DECISION | refund, waive, waiver, discount, free month, cancel my, reduce my fee |
   | STAFF_CONDUCT | rude, complain about, report the, the staff was, she was rude, he was rude |

   Reason: PRD section 7.3. A published list can be reviewed and tested.

4. The member name list is loaded from the database and refreshed hourly. A member's own name in her own question does not trigger the rule.
   Reason: PRD section 7.3. The rule protects other members, not her.

5. A match makes zero network calls, writes the outcome REFUSED_POLICY, and returns the refusal. It never reaches the database or the model.
   Reason: FR-34. A refused question about another member must not touch private data at all.

6. If the router model returns REFUSED_POLICY, the app refuses the same way. A refusal from either one refuses.
   Reason: PRD section 7.3. A false positive sends the member to a named person, which is safe. A model miss is caught by nothing, so the rules run first.

7. A medical refusal uses this wording: "I cannot answer questions about injuries or health. Please speak to NAME or your doctor." Every other refusal uses the no answer sentence in HANDOFF.md.
   Reason: FR-36. Medical questions need a clearer redirect than a records message.

Open question: the PRD lists stems such as `injur` and `diabet` but also says word boundaries. Rule 3 reads that as a boundary at the start of a word only, so `injur` matches `injury`. Stop and ask if that reading is wrong.