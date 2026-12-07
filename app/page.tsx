import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "Spotter — Answers From Your Gym's Own Records",
  },
  description: "Verified gym member assistant",
  applicationName: "Spotter",
  keywords: [
    "Spotter",
    "gym member app",
    "gym check-in",
    "gym attendance tracker",
    "gym subscription renewal",
    "approved gym records",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Spotter",
    title: "Spotter — Answers From Your Gym's Own Records",
    description: "Verified gym member assistant",
    url: "/",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Spotter — Answers From Your Gym's Own Records",
    description: "Verified gym member assistant",
  },
};

export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brandGroup}>
          <span className={styles.brandMark} aria-label="Spotter">
            S
          </span>
        </div>
        <Link href="/activate" className={styles.headerLink}>
          Get started
        </Link>
      </header>

      <section className={styles.heroGrid} aria-labelledby="hero-heading">
        <div className={styles.heroCopyCard}>
          <span className={styles.eyebrow}>Built for one gym · 400 members</span>
          <h1 id="hero-heading" className={styles.headline}>
            Answers from your gym&apos;s{" "}
            <span className={styles.headlineAccent}>own records.</span>
          </h1>
          <p className={styles.lead}>
            Check in with the daily whiteboard code, inspect your exact
            attendance dates and payment ledger, and renew your membership with
            automatic confirmation.
          </p>
          <div className={styles.actions}>
            <Link href="/activate" className={styles.primaryCta}>
              Activate with desk code
            </Link>
            <button type="button" className={styles.secondaryCta}>
              Check in
            </button>
          </div>
        </div>

        <aside className={styles.heroShowcase} aria-label="Spotter guarantees">
          <span className={styles.showcaseBadge}>Verified gym records only</span>
          <h2 className={styles.showcaseTitle}>
            No guesses, no stale balances, no missing receipts.
          </h2>
          <div className={styles.showcasePanels}>
            <div className={styles.inversePanel}>
              <span className={styles.inverseLabel}>4-second desk check-in</span>
              <p className={styles.inverseText}>
                Enter the daily 4-digit code inside opening hours and watch
                your monthly visit counter update immediately.
              </p>
            </div>
            <div className={styles.containerPanel}>
              <span className={styles.containerLabel}>Exact payment ledger</span>
              <p className={styles.containerText}>
                Every recorded naira and renewal date is pulled directly from
                your member ledger with a dated receipt.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className={styles.features} aria-label="Core capabilities">
        <article className={styles.card}>
          <span className={styles.tagPrimary}>Approved cards</span>
          <h2 className={styles.cardTitle}>Ask about the gym</h2>
          <p className={styles.cardBody}>
            Timetables, prices, rules, and guest policies answered solely from
            owner-approved records.
          </p>
        </article>

        <article className={styles.card}>
          <span className={styles.tagSecondary}>Session scoped</span>
          <h2 className={styles.cardTitle}>My records</h2>
          <p className={styles.cardBody}>
            Exact check-in dates, ledger balance, and receipts scoped strictly to
            your own member session.
          </p>
        </article>

        <article className={styles.card}>
          <span className={styles.tagTertiary}>Named handoff</span>
          <h2 className={styles.cardTitle}>Ask the desk</h2>
          <p className={styles.cardBody}>
            Questions outside the records open WhatsApp pre-addressed to the
            front desk officer on duty.
          </p>
        </article>
      </section>
    </main>
  );
}
