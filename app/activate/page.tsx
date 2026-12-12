import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Activate Member Pass",
  description: "Verified gym member assistant",
};

export default function ActivatePage() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="activate-heading">
        <div className={styles.topBar}>
          <Link href="/" className={styles.backLink}>
            Back to Spotter
          </Link>
          <span className={styles.badge}>Member Activation</span>
        </div>

        <h1 id="activate-heading" className={styles.title}>
          Activate your member pass
        </h1>
        <p className={styles.subtitle}>
          Enter the 8-character activation code from the front desk and choose
          your 4-digit PIN.
        </p>

        <form className={styles.form} aria-label="Member activation form">
          <div className={styles.field}>
            <label htmlFor="activation-code" className={styles.label}>
              Activation code
            </label>
            <input
              id="activation-code"
              name="activationCode"
              type="text"
              maxLength={8}
              autoCapitalize="characters"
              placeholder="8-character code"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="member-pin" className={styles.label}>
              Choose a 4-digit PIN
            </label>
            <input
              id="member-pin"
              name="pin"
              type="password"
              inputMode="numeric"
              maxLength={4}
              placeholder="4 digits"
              className={styles.input}
            />
          </div>

          <label className={styles.checkboxRow}>
            <input type="checkbox" name="privacyAccepted" />
            <span>
              I have read the <Link href="/?view=privacy">Privacy Policy</Link>{" "}
              describing what Spotter stores and how long records are kept, and
              I accept the <Link href="/?view=terms">Terms of Service</Link>.
            </span>
          </label>

          <button type="submit" className={styles.submitButton} disabled>
            Activation backend awaiting database setup
          </button>
        </form>

        <p className={styles.deskNote}>
          Need an activation code? Ask at the front desk or message the desk
          officer on WhatsApp.
        </p>
      </section>
    </main>
  );
}
