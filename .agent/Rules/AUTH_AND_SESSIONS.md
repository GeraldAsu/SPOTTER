---
trigger: glob
globs: "**/auth/**/*.ts, src/server/auth/**, middleware.ts, src/middleware.ts"
---

# AUTH_AND_SESSIONS.md

Job: how a member is activated, signed in, locked out, and re-linked, and how staff and owner sessions stay separate.

1. An activation code is one time, eight characters of uppercase letters and digits, system generated, shown once, and stored only as a hash.
   Reason: FR-1. A stored plain code could be read from the database and used.

2. A code expires seventy two hours after issue or on first use, whichever comes first.
   Reason: FR-2. A code issued on Friday evening still works on Sunday. The PRD marks seventy two hours as an assumption.

3. An invalid or expired code returns one message: "That code is not valid. Ask the front desk for a new one." It never says which part failed.
   Reason: telling a guesser which part was right helps the guesser.

4. On a valid code the member accepts the privacy notice first, then sets a four digit PIN. The PIN is stored as an Argon2id hash. The plain PIN is never stored or logged.
   Reason: FR-3. A four digit PIN has only ten thousand combinations, so the hash must be slow to guess against.

5. The session cookie is bound to a device ID stored in the browser. One member holds one active device binding. Activating a second device revokes the first session.
   Reason: FR-4. A lost or old phone must not keep access.

6. A session lasts ninety days from last use and refreshes on each request. The member re enters her PIN after seven days of inactivity and immediately before any payment.
   Reason: FR-6. Payment is the action that moves money, so a borrowed unlocked phone cannot pay.

7. Five wrong PIN entries in a row lock the account for fifteen minutes. Ten wrong entries in twenty four hours revoke the session and require a fresh code.
   Reason: FR-7. Limits how many PIN guesses an attacker gets.

8. Re linking a device requires a fresh activation code from the desk. There is no self service reset, no SMS, and no email.
   Reason: FR-5. SMS costs money per message. The phone number is verified in person at signup. The PRD marks this as an assumption.

9. Staff may send an activation code to the member's registered WhatsApp number from the staff screen. The limit is two remote re links per member per thirty days. Each one is logged with the staff ID and the reason. The staff screen refuses a third and the member must come to the desk.
   Reason: FR-5b. A member who lost her session at the gym is back in under two minutes, and a hijacked chat cannot be used repeatedly.

10. A visitor with no session sees only the activation screen and a line telling her to ask at the front desk or message the desk on WhatsApp.
    Reason: nothing else in the app is safe to show without a member ID.

11. Staff and owner use a separate route, a separate login, separate middleware, a separate cookie name, and a separate session table. Neither is reachable from the member app.
    Reason: PRD section 8.3. A bug in member session code must never grant staff or owner access, and the reverse.