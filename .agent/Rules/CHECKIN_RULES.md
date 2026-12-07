---
trigger: model_decision
description: Read this only when working on Check-ins: the daily code, attendance records, opening hours.
---

# CHECKIN_RULES.md

Job: when a check in is accepted, how the daily code works, and how misuse is flagged.

1. A check in is accepted only between the gym's opening and closing times. Outside those times it is refused whatever code is entered.
   Reason: FR-19b. A check in at three in the morning is not a visit.

2. Times are read in the gym's own timezone, which is stored on the gym record.
   Reason: a server clock is not the gym's clock.

3. The code is four digits. It rotates at four in the morning, and yesterday's code stops working then. A member arriving at eleven at night uses that day's code.
   Reason: FR-21. The gym is open late, so midnight is the wrong cut off.

4. With no code set for today, check in is blocked with "The desk has not set today's code yet." Staff see a warning from four in the morning until it is set. Staff may regenerate today's code once per day if it leaks.
   Reason: FR-40 and F-3. A blocked member knows why, and staff know to act.

5. A wrong code returns "That is not today's code. Check the board at the desk." Three wrong codes in five minutes force a sixty second wait.
   Reason: F-3. There are only ten thousand codes, and the wait stops guessing without locking out a typo.

6. A member has at most one check in row per calendar day. A second attempt returns "You are already checked in today" and writes nothing.
   Reason: FR-20. The attendance count must equal real visits, not taps.

7. Each check in row has a source of CODE or MANUAL. Staff may record a manual check in for a named member, which stores the staff ID.
   Reason: FR-22. Manual exists for dead phones and must stay traceable.

8. A member whose status is EXPIRED or CANCELLED, as computed in TIER_AND_STATUS.md, cannot check in. The screen shows the renewal amount and the pay button instead.
   Reason: FR-23b. A check in would claim a visit the gym did not sell.

9. After the code is typed, check in completes in one tap with no confirmation dialog. It needs network and says so. It completes in under three seconds on a two G connection.
   Reason: FR-23. It is the most frequent action in the app and must stay fast.

10. The owner review page flags any day where check ins exceed one hundred and fifty percent of that weekday's trailing four week average. It also flags any burst of more than ten check ins from distinct devices within sixty seconds.
    Reason: FR-19c. The code can be photographed and shared, and this is how that shows up.

Open question: the PRD says opening hours come from the access hours card's structured fields (FR-19b), but the gym record also stores opening and closing minutes. Stop and ask which one is the source.
Open question: the PRD schedules the daily code job at 04:00 and says it generates tomorrow's code. Vercel cron runs on UTC, and the PRD does not say when a generated code becomes valid. Stop and ask before building the job.