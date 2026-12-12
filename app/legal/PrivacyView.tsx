import Link from "next/link";
import styles from "../legal.module.css";

const sections = [
  { id: "who-controls", title: "Who controls your data" },
  { id: "data-we-collect", title: "Personal data we collect" },
  { id: "why-we-use-it", title: "Why we use your data" },
  { id: "who-can-see-it", title: "Who can see your data" },
  { id: "international-transfers", title: "International transfers" },
  { id: "retention", title: "How long we keep your data" },
  { id: "security", title: "How we protect your data" },
  { id: "your-rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "cookies", title: "Cookies and device storage" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
];

export default function PrivacyView() {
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
            <Link href="/?view=terms" className={styles.sidebarFooterLink}>
              Terms of Service
            </Link>
            <Link href="/" className={styles.sidebarFooterLink}>
              Spotter home
            </Link>
          </div>
        </aside>

        <article className={styles.document}>
          <header className={styles.documentHeader}>
            <p className={styles.eyebrow}>Privacy</p>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.lead}>
              This policy explains how the gym that gives you Spotter handles
              your personal data. It covers what Spotter stores, why, who can
              see it, how long it is kept, and the rights you have under
              Nigerian law.
            </p>
            <p className={styles.meta}>
              Effective <time dateTime="2026-12-10">10 December 2026</time> ·
              For members using Spotter in Nigeria
            </p>
            <div className={styles.summary}>
              <p>
                <strong>The short version.</strong> Your gym is the data
                controller. The provider that operates Spotter is a data
                processor acting on the gym&apos;s instructions. Spotter uses
                your data to run your membership, record attendance, answer
                questions, take payments, and hand you to the front desk. It
                does not sell your data or use it for advertising.
              </p>
            </div>
          </header>

          <section
            id="who-controls"
            className={styles.section}
            aria-labelledby="who-controls-title"
          >
            <h2 id="who-controls-title" className={styles.sectionTitle}>
              1. Who controls your data
            </h2>
            <p>
              Your gym is the <strong>data controller</strong> under the Nigeria
              Data Protection Act 2023 (NDPA). The gym decides why your
              personal data is processed and which records are kept. This is
              the gym that issued your activation code and holds your
              membership.
            </p>
            <p>
              The company that builds and operates Spotter is the{" "}
              <strong>data processor</strong>. It processes your data only on
              the gym&apos;s documented instructions, including the security,
              retention and deletion rules described in this policy, and does
              not use your data for its own purposes. It uses sub-processors for
              hosting, the database, payments, WhatsApp and AI. Section 4
              explains what each one receives, including the AI provider&apos;s
              free-tier terms.
            </p>
            <p>
              If you are not sure which gym operates your Spotter account, ask
              at the front desk. We also respect your right to privacy under
              section 37 of the Constitution of the Federal Republic of Nigeria
              1999 (as amended).
            </p>
          </section>

          <section
            id="data-we-collect"
            className={styles.section}
            aria-labelledby="data-we-collect-title"
          >
            <h2 id="data-we-collect-title" className={styles.sectionTitle}>
              2. Personal data we collect
            </h2>
            <p>
              We collect only the data needed to run Spotter and your
              membership. The categories are:
            </p>
            <div
              className={styles.tableWrap}
              role="region"
              tabIndex={0}
              aria-labelledby="privacy-data-caption"
            >
              <table className={styles.table}>
                <caption id="privacy-data-caption">
                  Personal data handled by Spotter
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">What it includes</th>
                    <th scope="col">When it is collected</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Membership and identity</td>
                    <td>
                      Name, member number, registered phone number, tier,
                      expiry date and cancellation status.
                    </td>
                    <td>
                      When the gym creates or updates your membership record.
                    </td>
                  </tr>
                  <tr>
                    <td>Activation and device</td>
                    <td>
                      Activation code hash, device identifier, session cookie,
                      re-link events and the issuing staff ID.
                    </td>
                    <td>When you activate or re-link a device.</td>
                  </tr>
                  <tr>
                    <td>PIN and security</td>
                    <td>
                      An Argon2id hash of your four-digit PIN, never the PIN
                      itself, and session status.
                    </td>
                    <td>When you set your PIN and sign in.</td>
                  </tr>
                  <tr>
                    <td>Attendance</td>
                    <td>
                      Check-in date and time, source (daily code or manual) and
                      the staff ID for a manual check-in.
                    </td>
                    <td>When you check in or a staff member records a visit.</td>
                  </tr>
                  <tr>
                    <td>Payments and ledger</td>
                    <td>
                      Amount, date, purpose, channel, reference, status, ledger
                      entries, receipts and the staff ID for cash or transfer
                      entries.
                    </td>
                    <td>
                      When you pay in the app or the owner records a cash or
                      transfer payment.
                    </td>
                  </tr>
                  <tr>
                    <td>Questions and reports</td>
                    <td>
                      Question text up to 400 characters, the intent and date
                      range identified from it, the outcome, the top similarity
                      score and any &quot;this is wrong&quot; report linked to
                      the question.
                    </td>
                    <td>When you ask a question or report an answer.</td>
                  </tr>
                  <tr>
                    <td>Handoffs</td>
                    <td>
                      A handoff record linked to your question. The WhatsApp
                      message also includes your question, your name and your
                      member number.
                    </td>
                    <td>When Spotter hands your question to the desk.</td>
                  </tr>
                  <tr>
                    <td>Private access logs</td>
                    <td>
                      The member ID from your session, the member ID queried and
                      the function that made the query.
                    </td>
                    <td>Whenever your private records are read.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Spotter does not store card details. Card details are entered on
              the payment provider&apos;s page, and Spotter never sees or keeps
              them.
            </p>
            <p>
              Spotter is not designed to collect health, injury, diet or body
              metric data, class bookings, door access data or precise
              location, and it refuses medical questions. It does not give
              training, medical or diet advice. Question text is logged,
              however, so please do not type medical details, another
              person&apos;s personal data or anything confidential into a
              question. A question that names another member may be refused,
              but the text may already have been recorded.
            </p>
          </section>

          <section
            id="why-we-use-it"
            className={styles.section}
            aria-labelledby="why-we-use-it-title"
          >
            <h2 id="why-we-use-it-title" className={styles.sectionTitle}>
              3. Why we use your data
            </h2>
            <p>
              Under section 25 of the NDPA, we need a lawful basis for each
              purpose. The table below shows the main purposes and bases.
            </p>
            <div
              className={styles.tableWrap}
              role="region"
              tabIndex={0}
              aria-labelledby="privacy-purposes-caption"
            >
              <table className={styles.table}>
                <caption id="privacy-purposes-caption">
                  Purposes and lawful bases
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Purpose</th>
                    <th scope="col">Data used</th>
                    <th scope="col">Lawful basis</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Create and manage your membership</td>
                    <td>Membership and identity data</td>
                    <td>
                      Performance of your membership contract; consent where
                      required.
                    </td>
                  </tr>
                  <tr>
                    <td>Verify you and keep your account secure</td>
                    <td>
                      Activation, device, PIN hash, session and access logs
                    </td>
                    <td>
                      Contract; legitimate interests in security; legal
                      obligations.
                    </td>
                  </tr>
                  <tr>
                    <td>Record attendance and show your history</td>
                    <td>Attendance data</td>
                    <td>
                      Contract; legitimate interests in keeping accurate gym
                      records.
                    </td>
                  </tr>
                  <tr>
                    <td>Answer shared questions</td>
                    <td>Question text and approved card text</td>
                    <td>
                      Contract; legitimate interests in member support.
                    </td>
                  </tr>
                  <tr>
                    <td>Answer private questions</td>
                    <td>Attendance, payments and membership data</td>
                    <td>Contract.</td>
                  </tr>
                  <tr>
                    <td>
                      Process payments, renew membership and issue receipts
                    </td>
                    <td>Payment and identity data</td>
                    <td>
                      Contract; legal obligation to keep financial records.
                    </td>
                  </tr>
                  <tr>
                    <td>Hand your question to the desk</td>
                    <td>Question, name and member number</td>
                    <td>
                      Contract; legitimate interests in member support.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Review answer quality, investigate reports and prevent
                      abuse
                    </td>
                    <td>Questions, reports and access logs</td>
                    <td>Legitimate interests; legal obligations.</td>
                  </tr>
                  <tr>
                    <td>
                      Comply with the law, respond to lawful requests and
                      establish or defend legal claims
                    </td>
                    <td>Records relevant to the request or claim</td>
                    <td>Legal obligation; legitimate interests.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Where we rely on consent, you can withdraw it at any time.
              Withdrawal does not affect processing that already happened, and
              it may mean we cannot provide a feature that depends on that
              consent.
            </p>
            <p>
              We do not use automated processing to make discretionary
              decisions about you. Membership status and effective tier are
              calculated by fixed rules from dates and records the gym sets,
              and payments are confirmed by the payment provider. You can ask
              the desk to review a status or record you believe is wrong.
            </p>
            <p>
              Spotter does not send marketing messages, push notifications,
              reminders or nudges in this version.
            </p>
          </section>

          <section
            id="who-can-see-it"
            className={styles.section}
            aria-labelledby="who-can-see-it-title"
          >
            <h2 id="who-can-see-it-title" className={styles.sectionTitle}>
              4. Who can see your data
            </h2>
            <p>Access is limited to people and providers who need it:</p>
            <ul>
              <li>
                <strong>The gym owner</strong> can see the member list,
                membership plans, payments and receipts, card approvals and the
                weekly review and answer audit.
              </li>
              <li>
                <strong>Front desk officers</strong> can see your attendance,
                effective tier, expiry date and the details of a handoff you
                send. They cannot see your balance or payment history.
              </li>
              <li>
                <strong>The software provider</strong> can access data only to
                operate, secure and support Spotter. It acts as a processor on
                the gym&apos;s instructions and is bound by confidentiality.
              </li>
              <li>
                <strong>The payment provider</strong> processes your payment on
                its own page. It receives the amount, reference and details
                needed to process the payment, including anything you enter on
                its page. Its privacy policy applies to that page.
              </li>
              <li>
                <strong>The AI model provider</strong>, currently Google (Gemini
                API), receives the text of your question, today&apos;s date and
                the approved card text needed to answer. It does not receive
                your name, phone number, attendance, balance, receipts or other
                private records. On the Gemini API free tier, Google uses
                content submitted to the API to provide, improve and develop its
                products, and human reviewers may read it. Do not put personal,
                medical or confidential details in a question. If you do not
                want your question used this way, ask the front desk instead of
                using the question feature.
              </li>
              <li>
                <strong>WhatsApp (Meta)</strong> receives your question, name
                and member number when you tap the handoff button. WhatsApp&apos;s
                own privacy policy applies to that message.
              </li>
              <li>
                <strong>Hosting and database providers</strong> store and run
                the app under contract.
              </li>
              <li>
                <strong>Regulators, courts, law enforcement and professional
                advisers</strong>{" "}
                receive data only where the law requires or permits it, or to
                establish or defend a legal claim.
              </li>
            </ul>
            <p>
              We do not sell your personal data. We do not share it for
              advertising. We do not allow one member to see another
              member&apos;s private records. If the gym ends its contract with
              the software provider, the gym receives a full export of its data
              within 14 days, and the provider deletes it from its systems
              within 30 days after the gym confirms the export.
            </p>
          </section>

          <section
            id="international-transfers"
            className={styles.section}
            aria-labelledby="international-transfers-title"
          >
            <h2
              id="international-transfers-title"
              className={styles.sectionTitle}
            >
              5. International transfers
            </h2>
            <p>
              Some of these providers, including Google, may process data
              outside Nigeria. Where a provider acts on the gym&apos;s
              instructions, the gym will use a transfer mechanism permitted by
              the NDPA and appropriate safeguards. Where a provider uses content
              for its own purposes, such as Google&apos;s free-tier product
              improvement, the gym will rely on a lawful basis and transfer
              mechanism for that use. You can ask the front desk for more
              information about the providers used.
            </p>
          </section>

          <section
            id="retention"
            className={styles.section}
            aria-labelledby="retention-title"
          >
            <h2 id="retention-title" className={styles.sectionTitle}>
              6. How long we keep your data
            </h2>
            <p>Retention follows the gym&apos;s records policy:</p>
            <div
              className={styles.tableWrap}
              role="region"
              tabIndex={0}
              aria-labelledby="privacy-retention-caption"
            >
              <table className={styles.table}>
                <caption id="privacy-retention-caption">
                  Retention periods
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Record</th>
                    <th scope="col">How long we keep it</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Attendance, question logs and private access logs</td>
                    <td>24 months</td>
                  </tr>
                  <tr>
                    <td>Payment records and receipts</td>
                    <td>7 years</td>
                  </tr>
                  <tr>
                    <td>Membership and identity record</td>
                    <td>
                      While your membership is active and for 24 months after
                      cancellation.
                    </td>
                  </tr>
                  <tr>
                    <td>Session</td>
                    <td>
                      90 days from last use, unless revoked earlier. You
                      re-enter your PIN after 7 days of inactivity.
                    </td>
                  </tr>
                  <tr>
                    <td>Activation code</td>
                    <td>
                      Expires 72 hours after issue or on first use, whichever
                      comes first. Stored only as a hash.
                    </td>
                  </tr>
                  <tr>
                    <td>Wrong answer reports and handoffs</td>
                    <td>
                      Kept with the linked question log for 24 months.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              We delete records when their retention period ends, unless the
              law requires us to keep them longer or they are needed for a
              legal claim.
            </p>
            <p>
              Payment records and receipts are financial records. They may need
              to be kept for 7 years even if you ask us to delete your
              membership data. If we cannot delete a record because of a legal
              obligation, we will tell you.
            </p>
            <p>
              Spotter does not store a separate balance. Your balance is
              calculated from the ledger entries.
            </p>
          </section>

          <section
            id="security"
            className={styles.section}
            aria-labelledby="security-title"
          >
            <h2 id="security-title" className={styles.sectionTitle}>
              7. How we protect your data
            </h2>
            <p>
              Spotter uses technical and organisational controls that match the
              risk:
            </p>
            <ul>
              <li>
                Your PIN is stored as an Argon2id hash. The plain PIN is never
                stored or logged.
              </li>
              <li>
                Activation codes are stored only as hashes and expire after 72
                hours or on first use.
              </li>
              <li>
                Your member ID is always read from the server session. A member
                ID supplied by the browser is ignored.
              </li>
              <li>
                Private records are fetched only by your session member ID.
                They are never embedded or searched by meaning.
              </li>
              <li>
                Every private query writes a private access log, and a daily
                check flags any mismatch between the session member ID and the
                queried member ID.
              </li>
              <li>
                Member, staff and owner sessions use separate logins, cookies
                and session tables. Front desk officers cannot see balances or
                payment history.
              </li>
              <li>
                Payment confirmations are accepted only after the payment
                provider&apos;s signature is verified.
              </li>
              <li>
                Access is limited to people who need it, and the software
                provider is bound by the gym&apos;s instructions and
                confidentiality.
              </li>
            </ul>
            <p>
              No system is completely secure. If you think someone has accessed
              your account or data, tell the front desk immediately so your
              session can be revoked and a new activation code issued. Spotter
              will never ask for your PIN by WhatsApp, phone or email. Do not
              share it.
            </p>
            <p>
              If a personal data breach occurs, the gym as controller will
              assess it. Where the NDPA requires it, the gym will notify the
              Nigeria Data Protection Commission within 72 hours of becoming
              aware and tell affected members without undue delay where there is
              a high risk to their rights. The software provider will tell the
              gym without undue delay.
            </p>
          </section>

          <section
            id="your-rights"
            className={styles.section}
            aria-labelledby="your-rights-title"
          >
            <h2 id="your-rights-title" className={styles.sectionTitle}>
              8. Your rights
            </h2>
            <p>
              Under sections 34 to 38 of the NDPA, you have the right to:
            </p>
            <ul>
              <li>access a copy of the personal data we hold about you;</li>
              <li>correct data that is inaccurate or incomplete;</li>
              <li>
                delete your data, subject to the retention periods and legal
                obligations described above;
              </li>
              <li>restrict how your data is processed;</li>
              <li>object to processing;</li>
              <li>receive your data in a portable format;</li>
              <li>withdraw consent where processing is based on consent;</li>
              <li>
                not be subject to a decision based solely on automated
                processing that has legal or similarly significant effects;
              </li>
              <li>complain to the Nigeria Data Protection Commission.</li>
            </ul>
            <p>
              To make a request, speak to the front desk or message the duty
              officer on WhatsApp and say you want to make a data request. The
              gym will tell you what it needs to verify your identity before
              acting. It may ask for your member number or registered phone
              number, or ask you to attend in person.
            </p>
            <p>
              We will respond without undue delay and within the time required
              by the NDPA. We will not charge you for exercising your rights
              unless the law permits a reasonable fee for a manifestly
              unfounded or excessive request.
            </p>
            <p>
              If you are not satisfied, you can complain to the Nigeria Data
              Protection Commission at{" "}
              <a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">
                ndpc.gov.ng
              </a>
              . We would appreciate the chance to resolve it with you first.
            </p>
          </section>

          <section
            id="children"
            className={styles.section}
            aria-labelledby="children-title"
          >
            <h2 id="children-title" className={styles.sectionTitle}>
              9. Children
            </h2>
            <p>
              Spotter is provided to the gym&apos;s members. The gym&apos;s
              membership rules decide the minimum age. If a member is a child
              under Nigerian law, the gym must handle the child&apos;s data in
              line with the NDPA&apos;s protections for children, including any
              consent required from a parent or guardian. If you believe a
              child&apos;s data has been collected without the proper consent,
              contact the front desk so the gym can review it.
            </p>
          </section>

          <section
            id="cookies"
            className={styles.section}
            aria-labelledby="cookies-title"
          >
            <h2 id="cookies-title" className={styles.sectionTitle}>
              10. Cookies and device storage
            </h2>
            <p>
              Spotter uses a session cookie and a device identifier to keep you
              signed in and to enforce one active device per member. It also
              uses a service worker to cache the app shell, suggested questions
              and your last status so the app opens quickly. It does not use
              advertising or cross-site tracking cookies.
            </p>
            <p>
              If you clear your browser&apos;s site data, you will be signed
              out. Because there is no SMS or email reset, you will need a new
              activation code from the front desk. A new activation on another
              device revokes the earlier session.
            </p>
            <p>
              Payment pages and WhatsApp are operated by other companies and
              may set their own cookies. Their policies apply.
            </p>
          </section>

          <section
            id="changes"
            className={styles.section}
            aria-labelledby="changes-title"
          >
            <h2 id="changes-title" className={styles.sectionTitle}>
              11. Changes to this policy
            </h2>
            <p>
              We may update this policy when the law, our providers or the
              service changes. We will post the new version here and change the
              effective date. If a change materially affects how we use your
              data, we will tell you in the app or at the desk where
              practicable, and ask for consent again where the law requires it.
            </p>
          </section>

          <section
            id="contact"
            className={styles.section}
            aria-labelledby="contact-title"
          >
            <h2 id="contact-title" className={styles.sectionTitle}>
              12. Contact
            </h2>
            <p>
              Start with the front desk or the duty officer on WhatsApp. The gym
              is the data controller and is responsible for answering your
              request. The software provider supports the gym as processor.
            </p>
            <p>
              You can also read our{" "}
              <Link href="/?view=terms">Terms of Service</Link> or complain to the
              Nigeria Data Protection Commission at{" "}
              <a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">
                ndpc.gov.ng
              </a>
              .
            </p>
          </section>

          <footer className={styles.footerNote}>
            <p>
              This policy applies to the Spotter member app and the records
              behind it. It does not cover the gym&apos;s separate staff and
              owner screens, or websites and payment pages operated by other
              companies.
            </p>
          </footer>
      </article>

      <div className={styles.mobileSidebarFooter}>
        <Link href="/?view=terms" className={styles.sidebarFooterLink}>
          Terms of Service
        </Link>
        <Link href="/" className={styles.sidebarFooterLink}>
          Spotter home
        </Link>
      </div>
    </main>
  );
}
