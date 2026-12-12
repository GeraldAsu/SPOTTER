import Link from "next/link";
import styles from "../legal.module.css";

const sections = [
  { id: "agreement", title: "Agreement and operator" },
  { id: "eligibility", title: "Eligibility and activation" },
  { id: "what-spotter-does", title: "What Spotter does" },
  { id: "membership", title: "Membership, tier and access" },
  { id: "account-security", title: "Account and security" },
  { id: "shared-answers", title: "Shared answers" },
  { id: "private-records", title: "Private records" },
  { id: "check-in", title: "Check-in" },
  { id: "payments", title: "Payments and renewals" },
  { id: "handoff", title: "Ask the desk" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "records-reports", title: "Records, reports and corrections" },
  { id: "availability", title: "Availability and changes" },
  { id: "medical", title: "Medical and professional disclaimer" },
  { id: "intellectual-property", title: "Intellectual property and privacy" },
  { id: "termination", title: "Suspension and termination" },
  { id: "liability", title: "Liability" },
  { id: "governing-law", title: "Governing law and disputes" },
  { id: "changes", title: "Changes to these terms" },
  { id: "contact", title: "Contact" },
];

export default function TermsView() {
  return (
    <main className={styles.layout}>
      <aside className={styles.sidebar}>
          <p className={styles.eyebrow}>Legal</p>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocTitle}>On this page</p>
            <ol className={styles.tocList}>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={styles.tocLink}>
                    <span className={styles.tocNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.sidebarFooter}>
            <Link href="/?view=privacy" className={styles.sidebarFooterLink}>
              Privacy Policy
            </Link>
            <Link href="/" className={styles.sidebarFooterLink}>
              Spotter home
            </Link>
          </div>
        </aside>

        <article className={styles.document}>
          <header className={styles.documentHeader}>
            <p className={styles.eyebrow}>Terms</p>
            <h1 className={styles.title}>Terms of Service</h1>
            <p className={styles.lead}>
              These terms govern your use of Spotter, the member web app your
              gym provides. They explain what Spotter does, what it does not
              do, and the rules that apply when you use it.
            </p>
            <p className={styles.meta}>
              Effective <time dateTime="2026-12-10">10 December 2026</time> ·
              For members using Spotter in Nigeria
            </p>
            <div className={styles.summary}>
              <p>
                <strong>The short version.</strong> Your gym is responsible for
                your membership and its records. Spotter answers from approved
                gym records, records your attendance, takes payments through a
                third-party provider, and hands unanswered questions to the
                front desk. It is not a medical, training or door access
                service.
              </p>
            </div>
          </header>

          <section
            id="agreement"
            className={styles.section}
            aria-labelledby="agreement-title"
          >
            <h2 id="agreement-title" className={styles.sectionTitle}>
              1. Agreement and operator
            </h2>
            <p>
              These terms are a legal agreement between you and the gym that
              operates Spotter (the gym). They govern your use of the Spotter
              member web app. By activating Spotter, setting a PIN, or using the
              app, you agree to these terms and to our{" "}
              <Link href="/?view=privacy">Privacy Policy</Link>.
            </p>
            <p>
              Spotter is software provided to the gym by a software provider.
              The provider is a data processor, not a party to your membership
              contract, and does not provide gym services. The gym remains
              responsible for its records, prices, membership decisions and the
              services it offers.
            </p>
            <p>
              These terms do not replace any membership agreement, rules or
              waiver you have with the gym. If there is a conflict, the
              membership agreement prevails to the extent of the conflict,
              except that nothing can take away your rights under the Nigeria
              Data Protection Act 2023 or the Federal Competition and Consumer
              Protection Act 2018.
            </p>
          </section>

          <section
            id="eligibility"
            className={styles.section}
            aria-labelledby="eligibility-title"
          >
            <h2 id="eligibility-title" className={styles.sectionTitle}>
              2. Eligibility and activation
            </h2>
            <p>
              You must be a current member of the gym and meet the gym&apos;s
              membership rules, including any minimum age, to use Spotter. If
              you are under 18, ask the front desk before activating so the gym
              can apply its rules for children&apos;s data. Activation requires
              an eight-character code from the front desk. The code expires 72
              hours after issue or on first use, whichever comes first, and is
              stored only as a hash. Do not share it.
            </p>
            <p>
              On activation you accept the privacy notice and set a four-digit
              PIN. You can hold one active device at a time. Activating on a
              second device revokes the first session. If you need to re-link a
              device, the desk can issue a new code. The desk may send a remote
              re-link code twice in any 30 days; a third within that period
              requires you to attend the desk in person. There is no SMS or
              email reset.
            </p>
            <p>
              The gym may refuse or revoke activation if it cannot verify your
              identity or if these terms are breached. Tell the desk if your
              registered phone number or member details change.
            </p>
          </section>

          <section
            id="what-spotter-does"
            className={styles.section}
            aria-labelledby="what-spotter-does-title"
          >
            <h2 id="what-spotter-does-title" className={styles.sectionTitle}>
              3. What Spotter does
            </h2>
            <p>Spotter has five member features in this version:</p>
            <div
              className={styles.tableWrap}
              role="region"
              tabIndex={0}
              aria-labelledby="terms-features-caption"
            >
              <table className={styles.table}>
                <caption id="terms-features-caption">
                  The five member features
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">What it does</th>
                    <th scope="col">Main limits</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ask about the gym</td>
                    <td>
                      Answers shared questions from approved gym records that
                      your effective tier allows, and shows the source card and
                      its last confirmed date.
                    </td>
                    <td>
                      No general knowledge or internet answers. It may refuse
                      when fewer than 30 approved cards exist, when no record
                      matches, or when the question is on the never-answer list.
                    </td>
                  </tr>
                  <tr>
                    <td>My records</td>
                    <td>
                      Shows your own attendance, balance and receipts, fetched
                      by the member ID in your session.
                    </td>
                    <td>
                      Only your own records. Only records the gym has actually
                      entered.
                    </td>
                  </tr>
                  <tr>
                    <td>Check in</td>
                    <td>
                      Records a visit when you enter the daily four-digit code
                      inside the building during opening hours.
                    </td>
                    <td>
                      One check-in per calendar day. Not door access. Blocked
                      once you are past grace.
                    </td>
                  </tr>
                  <tr>
                    <td>Pay</td>
                    <td>
                      Starts a renewal or arrears payment through a licensed
                      third-party payment provider. A confirmed payment extends
                      your membership automatically and produces a receipt.
                    </td>
                    <td>
                      Spotter never stores card details or holds your money.
                      Refunds, waivers, discounts and cancellation decisions are
                      handled by the gym, not in the app.
                    </td>
                  </tr>
                  <tr>
                    <td>Ask the desk</td>
                    <td>
                      Names the front desk officer on duty and opens WhatsApp
                      with your question pre-typed.
                    </td>
                    <td>
                      Needs WhatsApp. Outside desk hours it names the next
                      officer and the opening time.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Spotter does not provide class booking or capacity management,
              push notifications, reminders, trainer chat, progress tracking,
              referrals, door access control, multi-gym support or a native
              Android app in this version.
            </p>
          </section>

          <section
            id="membership"
            className={styles.section}
            aria-labelledby="membership-title"
          >
            <h2 id="membership-title" className={styles.sectionTitle}>
              4. Membership, tier and access
            </h2>
            <p>
              Your membership status is calculated from your expiry date, the
              gym&apos;s grace period and any cancellation date. It is not a
              number you can edit in Spotter. The possible statuses are ACTIVE,
              GRACE, EXPIRED and CANCELLED.
            </p>
            <p>
              Your effective tier is your stored tier while you are ACTIVE or in
              GRACE. Once you are EXPIRED or CANCELLED, it drops to BASIC. The
              gym&apos;s grace period is three days, during which nothing
              changes. After grace, the expired or cancelled rules apply.
            </p>
            <div
              className={styles.tableWrap}
              role="region"
              tabIndex={0}
              aria-labelledby="terms-tier-caption"
            >
              <table className={`${styles.table} ${styles.tableWide}`}>
                <caption id="terms-tier-caption">
                  What each effective tier can use
                </caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Basic</th>
                    <th scope="col">Premium</th>
                    <th scope="col">Expired or cancelled</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Timetable, prices, rules, access hours and guest policy</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Pause and cancellation terms</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Written training plans and trainer guidance</td>
                    <td>No</td>
                    <td>Yes</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td>Your own attendance, payment history and receipts</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Check in</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td>Pay</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              An expired member keeps access to her full history, receipts, the
              timetable, the price list and the pay button. She cannot check in
              or open premium records. A pending payment attempt holds access
              for 24 hours while the payment is being confirmed.
            </p>
            <p>
              The gym sets tiers, expiry dates, plans and the grace period. If
              you think your status is wrong, ask at the front desk.
            </p>
          </section>

          <section
            id="account-security"
            className={styles.section}
            aria-labelledby="account-security-title"
          >
            <h2 id="account-security-title" className={styles.sectionTitle}>
              5. Account and security
            </h2>
            <p>
              Keep your PIN and activation code confidential. Do not share your
              session or let another person use your account. Spotter will never
              ask for your PIN by WhatsApp, phone or email.
            </p>
            <p>
              Five consecutive wrong PIN entries lock the account for 15
              minutes. Ten wrong entries in 24 hours revoke the session and
              require a fresh activation code. If you lose your phone or think
              someone has accessed your account, contact the front desk
              immediately. Staff will verify your identity against your
              registered number before issuing a new code.
            </p>
            <p>
              The desk records remote re-links and the reason for them. A new
              activation on another device revokes the earlier session. You are
              responsible for keeping your PIN and code confidential, but you
              are not responsible for unauthorised access caused by our
              failure.
            </p>
          </section>

          <section
            id="shared-answers"
            className={styles.section}
            aria-labelledby="shared-answers-title"
          >
            <h2 id="shared-answers-title" className={styles.sectionTitle}>
              6. Shared answers
            </h2>
            <p>
              Spotter answers shared questions only from approved gym records
              that your effective tier allows. Retired or unapproved cards never
              appear in results. Every shared answer shows the source card and
              its last confirmed date. An answer without a visible source is
              never displayed.
            </p>
            <p>
              If fewer than 30 cards are approved, Spotter refuses shared
              questions and sends you to the desk. If no record matches your
              question, or the question is on the never-answer list, Spotter
              says it does not have that in the gym&apos;s records and offers a
              handoff.
            </p>
            <p>
              The never-answer list covers questions about another member,
              medical or injury matters, whether the door will open right now,
              refunds, waivers, discounts and cancellations, and complaints
              about staff. A medical question is refused with a different
              message that names the duty officer or your doctor.
            </p>
            <p>
              A card may be past its review interval. When that happens, the
              answer still shows the last confirmed date so you can see how old
              the record is. Spotter does not fall back to general knowledge,
              the internet or what other gyms do.
            </p>
            <p>
              Every answer has a &quot;this is wrong&quot; control. Tapping it
              writes a report and thanks you. It does not send a message to
              anyone at that moment. The owner reviews reports in the weekly
              answer audit.
            </p>
          </section>

          <section
            id="private-records"
            className={styles.section}
            aria-labelledby="private-records-title"
          >
            <h2 id="private-records-title" className={styles.sectionTitle}>
              7. Private records
            </h2>
            <p>
              Spotter shows your own attendance, balance and receipts. Private
              queries are filtered by the member ID in your server session. A
              member ID supplied by the browser is ignored, so changing a number
              cannot open another member&apos;s records.
            </p>
            <p>
              Private records are never embedded or searched by meaning.
              Attendance counts and dates are rendered by application code, not
              by the language model. Balance answers use the gym&apos;s ledger
              and read &quot;Our records show ...&quot;, not &quot;You owe
              ...&quot;. Spotter reports what the records say; it does not rule
              on what you owe.
            </p>
            <p>
              A cached balance older than 24 hours is hidden and replaced with
              &quot;Open to refresh&quot;. Every balance answer ends with the
              date it is correct as of. Receipts survive expiry and
              cancellation.
            </p>
            <p>
              Payment and ledger entries are append-only. No one, including the
              owner, can edit or delete a payment or ledger row. A correction is
              a new offsetting entry that stays visible. If you think a private
              record is wrong, use the report control or ask the desk.
            </p>
          </section>

          <section
            id="check-in"
            className={styles.section}
            aria-labelledby="check-in-title"
          >
            <h2 id="check-in-title" className={styles.sectionTitle}>
              8. Check-in
            </h2>
            <p>
              Check-in uses the four-digit code written on the whiteboard at the
              desk. The code rotates daily at 4am, so yesterday&apos;s code stops
              working then. You can check in only inside the building during
              the gym&apos;s opening hours, and only once per calendar day. A
              second attempt returns &quot;You are already checked in
              today&quot; and writes nothing.
            </p>
            <p>
              A wrong code returns &quot;That is not today&apos;s code. Check
              the board at the desk.&quot; Three wrong codes in five minutes
              trigger a 60-second wait. If the desk has not set today&apos;s
              code, check-in is blocked until it does.
            </p>
            <p>
              Staff may record a manual check-in for you if your phone is dead.
              A manual check-in records the staff member&apos;s ID. Check-in is
              blocked once you are past grace; the screen shows the renewal
              amount and the pay button instead.
            </p>
            <p>
              Check-in records a visit. It does not open the door, prove entry
              or control building access. The daily code deters casual remote
              check-in, but it can be photographed and shared, so attendance
              may not capture every visit. Check-in needs a network connection.
              If the app is unavailable, ask the desk to record your visit
              manually.
            </p>
          </section>

          <section
            id="payments"
            className={styles.section}
            aria-labelledby="payments-title"
          >
            <h2 id="payments-title" className={styles.sectionTitle}>
              9. Payments and renewals
            </h2>
            <p>
              Spotter supports two payment purposes: renewal and arrears. A
              renewal amount comes from the membership plan for your tier. An
              arrears amount comes from your ledger balance. Spotter does not
              read amounts from the prices card. You re-enter your PIN before a
              payment starts.
            </p>
            <p>
              Payment is completed on the page of a licensed third-party payment
              provider. That provider&apos;s terms and privacy policy apply.
              Spotter never stores card details, never holds a balance and never
              touches money. Funds settle from the provider into the gym&apos;s
              own bank account.
            </p>
            <p>
              Only a verified confirmation from the payment provider marks a
              payment successful. A browser redirect is a hint, not proof. A
              repeated tap returns the existing attempt instead of charging
              twice. If your network drops mid-payment, the attempt stays
              pending and appears at the top of your screen when you return.
            </p>
            <p>
              A pending attempt holds your access for 24 hours. If it is still
              pending after 24 hours, it is marked abandoned and appears on the
              owner&apos;s review page. It is never marked failed without the
              provider confirming it, because the money may have moved.
            </p>
            <p>
              A confirmed renewal extends your expiry date by the plan&apos;s
              duration in days, counted from the later of today and your current
              expiry date. No staff action is needed. A cash or transfer payment
              that the owner records as a renewal follows the same rule.
            </p>
            <p>
              Every successful payment produces a receipt showing the amount,
              date, reference and channel. Receipts survive expiry and
              cancellation. Refunds, waivers, discounts and cancellation
              decisions are not handled in the app; ask at the front desk. If
              you pay cash or transfer at the desk, ask the owner to record it
              the same day and give you a receipt.
            </p>
          </section>

          <section
            id="handoff"
            className={styles.section}
            aria-labelledby="handoff-title"
          >
            <h2 id="handoff-title" className={styles.sectionTitle}>
              10. Ask the desk
            </h2>
            <p>
              When Spotter cannot answer, refuses a question, blocks an
              ungrounded answer or hits an error, it names the front desk
              officer on duty and offers a handoff. The button reads &quot;Send
              this to [officer]&quot; and opens WhatsApp with your question,
              your member number and your name pre-typed.
            </p>
            <p>
              Outside desk hours, Spotter names the officer on the next shift
              and says when the desk opens. It still opens WhatsApp. The handoff
              is logged and linked to the question.
            </p>
            <p>
              WhatsApp is operated by Meta and has its own terms and privacy
              policy. Spotter does not control message delivery. Do not use the
              handoff for emergencies. For a medical emergency, contact the
              appropriate emergency service.
            </p>
          </section>

          <section
            id="acceptable-use"
            className={styles.section}
            aria-labelledby="acceptable-use-title"
          >
            <h2 id="acceptable-use-title" className={styles.sectionTitle}>
              11. Acceptable use
            </h2>
            <p>You agree to use Spotter only for your own membership. You must not:</p>
            <ul>
              <li>
                access or attempt to access another member&apos;s account or
                records;
              </li>
              <li>
                share your activation code, PIN or session, or let another
                person use your account;
              </li>
              <li>
                bypass or attempt to bypass the tier filter, session checks or
                any other security control;
              </li>
              <li>
                scrape, copy, reverse engineer, modify or distribute the app or
                its content except as allowed by law;
              </li>
              <li>
                introduce malware, interfere with the app, or overload its
                systems;
              </li>
              <li>
                make fraudulent payments, misuse the payment provider, or
                reverse a valid payment without a legitimate reason;
              </li>
              <li>
                use the app for unlawful, abusive, harassing or discriminatory
                purposes;
              </li>
              <li>
                send medical details or another person&apos;s private data in a
                question or handoff.
              </li>
            </ul>
            <p>
              We may suspend or revoke access for a breach, and may report
              unlawful conduct to the police or another regulator. The gym may
              also act under its membership rules.
            </p>
          </section>

          <section
            id="records-reports"
            className={styles.section}
            aria-labelledby="records-reports-title"
          >
            <h2 id="records-reports-title" className={styles.sectionTitle}>
              12. Records, reports and corrections
            </h2>
            <p>
              Spotter reports the gym&apos;s records. It does not rule on what
              you owe, whether a charge is valid, or whether a membership should
              be cancelled. Those are decisions for the gym.
            </p>
            <p>
              Records are only as good as the entries behind them. A cash or
              transfer payment must be recorded on the day it is received. A
              check-in may be missed if the app is unavailable or the daily code
              is not set. A card may be past its review interval. Report a
              problem with the &quot;this is wrong&quot; control or ask the
              desk.
            </p>
            <p>
              A report writes a record and thanks you. It does not send a
              message to anyone at that moment. The owner reviews reports,
              unanswered questions and blocked answers in the weekly review and
              samples answered questions for audit.
            </p>
            <p>
              Keep your receipts. Spotter is not a substitute for the
              gym&apos;s accounting records or a bank statement.
            </p>
          </section>

          <section
            id="availability"
            className={styles.section}
            aria-labelledby="availability-title"
          >
            <h2 id="availability-title" className={styles.sectionTitle}>
              13. Availability and changes
            </h2>
            <p>
              We aim to keep Spotter available, but we do not guarantee that it
              will be uninterrupted or error-free. Maintenance, network
              problems, device problems and third-party providers can affect
              it. Check-in needs a network connection. Answers need the records
              behind them.
            </p>
            <p>
              Spotter may work outside desk hours, but a handoff depends on the
              shift record and WhatsApp. The gym may add, change or withdraw
              features, or suspend the app, and will post notice where
              practicable.
            </p>
            <p>
              If the app is unavailable, use the front desk. Staff can record a
              manual check-in and take a cash or transfer payment.
            </p>
          </section>

          <section
            id="medical"
            className={styles.section}
            aria-labelledby="medical-title"
          >
            <h2 id="medical-title" className={styles.sectionTitle}>
              14. Medical and professional disclaimer
            </h2>
            <p>
              Spotter does not give medical, injury, diet, supplement, training,
              legal or financial advice. A written training plan or trainer
              guidance is a gym record, not a recommendation to you. Spotter
              refuses medical questions by design and names the duty officer or
              your doctor instead.
            </p>
            <p>
              Speak to a qualified doctor before training through an injury,
              illness or pregnancy. For a medical emergency, contact the
              appropriate emergency service.
            </p>
          </section>

          <section
            id="intellectual-property"
            className={styles.section}
            aria-labelledby="intellectual-property-title"
          >
            <h2
              id="intellectual-property-title"
              className={styles.sectionTitle}
            >
              15. Intellectual property and privacy
            </h2>
            <p>
              The Spotter software, design and text are owned by the software
              provider or its licensors. The gym owns its records. You receive a
              limited, personal, non-transferable licence to use Spotter for
              your own membership. You may not copy, modify or distribute the
              app or its content except as allowed by law.
            </p>
            <p>
              Your personal data is handled under the{" "}
              <Link href="/?view=privacy">Privacy Policy</Link>. The gym is the data
              controller and the software provider is the data processor. The
              policy explains your rights under the Nigeria Data Protection Act
              2023.
            </p>
          </section>

          <section
            id="termination"
            className={styles.section}
            aria-labelledby="termination-title"
          >
            <h2 id="termination-title" className={styles.sectionTitle}>
              16. Suspension and termination
            </h2>
            <p>
              The gym may suspend or revoke your access if you breach these
              terms, if your membership ends, if there is a security risk, or if
              the law requires it. You can stop using Spotter at any time.
              Cancelling your membership is handled by the gym, not through the
              app.
            </p>
            <p>
              If your membership expires or is cancelled, you may still see your
              history, receipts, the timetable, the price list and the pay
              button, but check-in and premium records stop. Data is kept and
              deleted under the Privacy Policy.
            </p>
            <p>
              Sections that by their nature should survive termination,
              including payment records, liability, intellectual property,
              privacy and governing law, continue to apply.
            </p>
          </section>

          <section
            id="liability"
            className={styles.section}
            aria-labelledby="liability-title"
          >
            <h2 id="liability-title" className={styles.sectionTitle}>
              17. Liability
            </h2>
            <p>
              Spotter is provided with reasonable skill and care. Nothing in
              these terms excludes or limits liability that cannot be excluded
              by law, including liability for fraud, death or personal injury
              caused by negligence, or your statutory consumer rights under the
              Federal Competition and Consumer Protection Act 2018.
            </p>
            <p>
              Subject to that, the gym is not liable for indirect or
              consequential loss, loss of profit or business opportunity, or
              loss caused by an event outside its reasonable control.
            </p>
            <p>
              Spotter reports records. It does not guarantee that every visit or
              payment has been recorded. If a record is missing, report it or
              ask the desk. The software provider is not your counterparty for
              gym services, but this does not affect your data protection
              rights.
            </p>
          </section>

          <section
            id="governing-law"
            className={styles.section}
            aria-labelledby="governing-law-title"
          >
            <h2 id="governing-law-title" className={styles.sectionTitle}>
              18. Governing law and disputes
            </h2>
            <p>
              These terms are governed by the laws of the Federal Republic of
              Nigeria. Before starting a court case, raise the issue at the
              front desk and allow a reasonable time for it to be resolved. The
              courts of competent jurisdiction in Nigeria may hear a dispute.
            </p>
            <p>
              You can also complain to the Federal Competition and Consumer
              Protection Commission at{" "}
              <a href="https://fccpc.gov.ng" target="_blank" rel="noreferrer">
                fccpc.gov.ng
              </a>{" "}
              or, for a data protection issue, to the Nigeria Data Protection
              Commission at{" "}
              <a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">
                ndpc.gov.ng
              </a>
              . Nothing in these terms prevents you from exercising a statutory
              right.
            </p>
          </section>

          <section
            id="changes"
            className={styles.section}
            aria-labelledby="changes-title"
          >
            <h2 id="changes-title" className={styles.sectionTitle}>
              19. Changes to these terms
            </h2>
            <p>
              We may update these terms when the service, the law or our
              providers change. We will post the new version here and change the
              effective date. If a change is material, we will tell you in the
              app or at the desk where practicable. Continued use after the
              effective date means you accept the updated terms. If you do not
              agree, stop using Spotter and contact the desk.
            </p>
          </section>

          <section
            id="contact"
            className={styles.section}
            aria-labelledby="contact-title"
          >
            <h2 id="contact-title" className={styles.sectionTitle}>
              20. Contact
            </h2>
            <p>
              Start with the front desk or the duty officer on WhatsApp. For a
              legal notice, ask the desk to pass it to the gym owner. You can
              also read our{" "}
              <Link href="/?view=privacy">Privacy Policy</Link>.
            </p>
          </section>

          <footer className={styles.footerNote}>
            <p>
              These terms apply to the Spotter member app. They do not replace
              the gym&apos;s membership agreement, rules or waiver, and they do
              not cover the gym&apos;s separate staff and owner screens.
            </p>
          </footer>
      </article>

      <div className={styles.mobileSidebarFooter}>
        <Link href="/?view=privacy" className={styles.sidebarFooterLink}>
          Privacy Policy
        </Link>
        <Link href="/" className={styles.sidebarFooterLink}>
          Spotter home
        </Link>
      </div>
    </main>
  );
}
