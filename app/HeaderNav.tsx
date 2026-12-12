"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

export default function HeaderNav({ showBackLink }: { showBackLink: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 600px)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const menuButton = menuButtonRef.current;

        if (menuButton && menuButton.getClientRects().length > 0) {
          menuButton.focus();
        }
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const menu = menuRef.current;
    const header = menu?.closest("header");
    const page = header?.parentElement;
    const backgroundElements: HTMLElement[] = [];

    if (header && page) {
      for (const child of Array.from(page.children)) {
        if (child === header) {
          for (const headerChild of Array.from(header.children)) {
            if (!headerChild.contains(menu)) {
              backgroundElements.push(headerChild as HTMLElement);
            }
          }
        } else if (child instanceof HTMLElement) {
          backgroundElements.push(child);
        }
      }
    }

    const previousInert = backgroundElements.map((element) => element.inert);
    backgroundElements.forEach((element) => {
      element.inert = true;
    });

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menu) {
        return;
      }

      const focusableElements = Array.from(
        menu.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === firstElement || !menu.contains(activeElement)) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        activeElement === lastElement ||
        !menu.contains(activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      backgroundElements.forEach((element, index) => {
        element.inert = previousInert[index];
      });
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className={styles.headerActions}>
      <button
        ref={menuButtonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={isOpen}
        aria-controls="primary-menu"
        aria-label="Menu"
        tabIndex={isOpen ? -1 : undefined}
        onClick={() => setIsOpen(true)}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <nav
        ref={menuRef}
        id="primary-menu"
        aria-label="Primary"
        className={`${styles.headerMenu} ${
          isOpen ? styles.headerMenuOpen : ""
        }`}
      >
        <div className={styles.mobileMenuHeader}>
          <Link
            href="/"
            className={styles.mobileBrand}
            aria-label="Spotter home"
            onClick={closeMenu}
          >
            <span className={styles.brandMark} aria-hidden="true">
              S
            </span>
            <span className={styles.mobileBrandName}>Spotter</span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <span className={styles.closeIcon} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className={styles.headerMenuLinks}>
          {showBackLink ? (
            <Link
              href="/"
              className={styles.headerSecondaryLink}
              onClick={closeMenu}
            >
              Back to home
            </Link>
          ) : null}
          <Link
            href="/activate"
            className={styles.headerLink}
            onClick={closeMenu}
          >
            Get started
          </Link>
        </div>
      </nav>
    </div>
  );
}
