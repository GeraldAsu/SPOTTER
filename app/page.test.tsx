import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage, { HomePageView, generateMetadata } from "./page";

afterEach(() => {
  cleanup();
});

describe("HomePage", () => {
  it("exports marketing-only SEO metadata and per-view titles", async () => {
    const metadata = await generateMetadata({
      searchParams: Promise.resolve({}),
    });

    expect(metadata.description?.split(/\s+/)).toHaveLength(4);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.openGraph).toBeTruthy();
    expect(metadata.twitter).toBeTruthy();
    expect(metadata.title).toEqual({
      absolute: "Spotter — Answers From Your Gym's Own Records",
    });

    const privacyMetadata = await generateMetadata({
      searchParams: Promise.resolve({ view: "privacy" }),
    });
    expect(privacyMetadata.title).toEqual({
      absolute: "Privacy Policy | Spotter",
    });

    const termsMetadata = await generateMetadata({
      searchParams: Promise.resolve({ view: "terms" }),
    });
    expect(termsMetadata.title).toEqual({
      absolute: "Terms of Service | Spotter",
    });
  });

  it("renders the simplified marketing hero, nav action, primary CTA, and feature cards", () => {
    render(<HomePageView />);

    const homeLinks = screen.getAllByRole("link", { name: "Spotter home" });
    expect(homeLinks).toHaveLength(2);
    expect(homeLinks[0].textContent?.trim()).toBe("S");
    homeLinks.forEach((link) => {
      expect(link.getAttribute("href")).toBe("/");
    });

    expect(screen.queryByText("Member App")).toBeNull();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeTruthy();

    expect(
      screen.getByRole("link", { name: "Get started" }).getAttribute("href")
    ).toBe("/activate");
    expect(screen.queryByRole("link", { name: "Sign in" })).toBeNull();

    expect(
      screen.getByRole("heading", {
        name: /Answers from your gym's\s+own records\./i,
      })
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Check in daily, view your attendance and ledger, and renew in seconds."
      )
    ).toBeTruthy();

    const primaryCta = screen.getByRole("link", {
      name: "Get started for free",
    });
    expect(primaryCta.getAttribute("href")).toBe("/activate");

    expect(
      screen.queryByText("Verified gym records & instant check-in")
    ).toBeNull();
    expect(
      screen.queryByRole("link", { name: "See how it works" })
    ).toBeNull();
    expect(
      screen.queryByText(
        "No app download required · Scoped strictly to your member session"
      )
    ).toBeNull();

    expect(screen.queryByText(/Built for one gym/i)).toBeNull();
    expect(
      screen.queryByRole("link", { name: "Activate with desk code" })
    ).toBeNull();
    expect(screen.queryByRole("button", { name: "Check in" })).toBeNull();

    expect(
      screen.getByRole("heading", { name: "Built For Member Independence" })
    ).toBeTruthy();
    expect(
      screen.getByRole("region", { name: "Built For Member Independence" })
    ).toBeTruthy();
    expect(
      screen.getByText("Ask, view your records, or reach the desk.")
    ).toBeTruthy();
    ["01", "02", "03", "04", "05"].forEach((number) => {
      expect(screen.getByText(number)).toBeTruthy();
    });
    expect(
      screen.getByRole("heading", { name: "Ask about the gym" })
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "My records" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Ask the desk" })
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Check in" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Pay" })).toBeTruthy();
    expect(screen.getAllByRole("article")).toHaveLength(5);
  });

  it("toggles the mobile menu from the header", () => {
    render(<HomePageView />);

    const menuButton = screen.getByRole("button", { name: "Menu" });
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
    expect(menuButton.getAttribute("aria-controls")).toBe("primary-menu");

    fireEvent.click(menuButton);

    expect(menuButton.getAttribute("aria-expanded")).toBe("true");

    const closeButton = screen.getByRole("button", { name: "Close menu" });
    expect(closeButton).not.toBe(menuButton);

    fireEvent.click(closeButton);

    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("renders the privacy policy as a conditional home view", () => {
    render(<HomePageView view="privacy" />);

    expect(
      screen.getByRole("heading", { name: "Privacy Policy", level: 1 })
    ).toBeTruthy();
    expect(
      screen.queryByRole("heading", {
        name: /Answers from your gym's\s+own records\./i,
      })
    ).toBeNull();

    const privacyLink = screen.getByRole("link", { name: "Privacy Policy" });
    expect(privacyLink.getAttribute("href")).toBe("/?view=privacy");
    expect(privacyLink.getAttribute("aria-current")).toBe("page");
    expect(
      screen.getByRole("link", { name: "Back to home" }).getAttribute("href")
    ).toBe("/");
  });

  it("renders the terms of service as a conditional home view", () => {
    render(<HomePageView view="terms" />);

    expect(
      screen.getByRole("heading", { name: "Terms of Service", level: 1 })
    ).toBeTruthy();
    expect(
      screen.queryByRole("heading", {
        name: /Answers from your gym's\s+own records\./i,
      })
    ).toBeNull();

    const termsLink = screen.getByRole("link", { name: "Terms of Service" });
    expect(termsLink.getAttribute("href")).toBe("/?view=terms");
    expect(termsLink.getAttribute("aria-current")).toBe("page");
  });

  it("renders the footer legal links", () => {
    render(<HomePageView />);

    expect(screen.getByRole("navigation", { name: "Legal" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")
    ).toBe("/?view=privacy");
    expect(
      screen.getByRole("link", { name: "Terms of Service" }).getAttribute("href")
    ).toBe("/?view=terms");
  });

  it("exports an awaitable page that resolves the requested view", async () => {
    const page = await HomePage({
      searchParams: Promise.resolve({ view: "privacy" }),
    });

    render(page);

    expect(
      screen.getByRole("heading", { name: "Privacy Policy", level: 1 })
    ).toBeTruthy();
  });
});
