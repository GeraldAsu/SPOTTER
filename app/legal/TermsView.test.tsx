import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import TermsView from "./TermsView";

afterEach(() => {
  cleanup();
});

describe("TermsView", () => {
  it("renders the five member features and payment rules", () => {
    render(<TermsView />);

    expect(
      screen.getByRole("heading", { name: "Terms of Service", level: 1 })
    ).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "On this page" })
    ).toBeTruthy();

    const featureTable = screen.getByRole("table", {
      name: "The five member features",
    });
    expect(within(featureTable).getByText("Ask about the gym")).toBeTruthy();
    expect(within(featureTable).getByText("My records")).toBeTruthy();
    expect(within(featureTable).getByText("Check in")).toBeTruthy();
    expect(within(featureTable).getByText("Pay")).toBeTruthy();
    expect(within(featureTable).getByText("Ask the desk")).toBeTruthy();

    expect(screen.getByText(/verified confirmation/i)).toBeTruthy();
    expect(screen.getByText(/append-only/i)).toBeTruthy();
    expect(screen.getByText(/three days/i)).toBeTruthy();
  });

  it("names the Nigerian consumer and data protection framework", () => {
    render(<TermsView />);

    screen.getAllByRole("link", { name: "Privacy Policy" }).forEach((link) => {
      expect(link.getAttribute("href")).toBe("/?view=privacy");
    });
    expect(
      screen.getAllByText(/Federal Competition and Consumer Protection Act 2018/i)
        .length
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(/laws of the Federal Republic of Nigeria/i)
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "fccpc.gov.ng" }).getAttribute("href")
    ).toBe("https://fccpc.gov.ng");
    expect(
      screen.getByRole("link", { name: "ndpc.gov.ng" }).getAttribute("href")
    ).toBe("https://ndpc.gov.ng");
  });
});
