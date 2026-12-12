import type { Metadata } from "next";
import Link from "next/link";
import HeaderNav from "./HeaderNav";
import ViewFocus from "./ViewFocus";
import PrivacyView from "./legal/PrivacyView";
import TermsView from "./legal/TermsView";
import styles from "./page.module.css";

type HomeView = "home" | "privacy" | "terms";

type HomeSearchParams = {
  [key: string]: string | string[] | undefined;
};

const viewTitles: Record<HomeView, string> = {
  home: "Spotter — Answers From Your Gym's Own Records",
  privacy: "Privacy Policy | Spotter",
  terms: "Terms of Service | Spotter",
};

const description = "Verified gym member assistant";

function resolveView(searchParams: HomeSearchParams): HomeView {
  const view = Array.isArray(searchParams.view)
    ? searchParams.view[0]
    : searchParams.view;

  return view === "privacy" || view === "terms" ? view : "home";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<HomeSearchParams>;
}): Promise<Metadata> {
  const view = resolveView(await searchParams);
  const title = viewTitles[view];
  const url = view === "home" ? "/" : `/?view=${view}`;

  return {
    title: {
      absolute: title,
    },
    description,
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
      canonical: url,
    },
    openGraph: {
      type: "website",
      siteName: "Spotter",
      title,
      description,
      url,
      locale: "en_NG",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function HomePageView({ view = "home" }: { view?: HomeView }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brandGroup} aria-label="Spotter home">
          <span className={styles.brandMark} aria-hidden="true">
            S
          </span>
        </Link>
        <HeaderNav showBackLink={view !== "home"} />
      </header>

      {view === "privacy" ? (
        <PrivacyView />
      ) : view === "terms" ? (
        <TermsView />
      ) : (
        <main>
          <section className={styles.hero} aria-labelledby="hero-heading">
            <h1 id="hero-heading" className={styles.headline}>
              Answers from your gym&apos;s{" "}
              <span className={styles.headlineAccent}>own records.</span>
            </h1>
            <p className={styles.lead}>
              Check in daily, view your attendance{" "}
              <br />
              and ledger, and renew in seconds.
            </p>
            <div className={styles.actions}>
              <Link href="/activate" className={styles.primaryCta}>
                Get started for free
              </Link>
            </div>
          </section>

          <section
            className={styles.features}
            aria-labelledby="card-section-heading"
            aria-describedby="card-section-description"
          >
            <header className={styles.sectionHeader}>
              <h2 id="card-section-heading" className={styles.sectionTitle}>
                Built For Member Independence
              </h2>
              <p
                id="card-section-description"
                className={styles.sectionDescription}
              >
                Ask, view your records, or reach the desk.
              </p>
            </header>
            <article className={styles.card}>
              <span className={styles.cardNumber}>01</span>
              <h3 className={styles.cardTitle}>Ask about the gym</h3>
              <p className={styles.cardBody}>
                Timetables, prices, rules, and guest policies from approved
                records.
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.cardNumber}>02</span>
              <h3 className={styles.cardTitle}>My records</h3>
              <p className={styles.cardBody}>
                Your check-ins, balance, and receipts.
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.cardNumber}>03</span>
              <h3 className={styles.cardTitle}>Ask the desk</h3>
              <p className={styles.cardBody}>
                Unanswered questions open WhatsApp with the duty officer.
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.cardNumber}>04</span>
              <h3 className={styles.cardTitle}>Check in</h3>
              <p className={styles.cardBody}>
                Four-digit code, in-gym, once a day.
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.cardNumber}>05</span>
              <h3 className={styles.cardTitle}>Pay</h3>
              <p className={styles.cardBody}>
                Renew or settle arrears; extension is automatic.
              </p>
            </article>
          </section>
        </main>
      )}

      <footer className={styles.footer}>
        <nav className={styles.footerLinks} aria-label="Legal">
          <Link
            href="/?view=privacy"
            className={styles.footerLink}
            aria-current={view === "privacy" ? "page" : undefined}
          >
            Privacy Policy
          </Link>
          <Link
            href="/?view=terms"
            className={styles.footerLink}
            aria-current={view === "terms" ? "page" : undefined}
          >
            Terms of Service
          </Link>
        </nav>
      </footer>
      <ViewFocus view={view} />
    </div>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<HomeSearchParams>;
}) {
  const params = await searchParams;

  return <HomePageView view={resolveView(params)} />;
}
