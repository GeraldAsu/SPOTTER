import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import PrivacyView from "./PrivacyView";

afterEach(() => {
  cleanup();
});

describe("PrivacyView", () => {
  it("renders the Nigerian data protection terms and retention periods", () => {
    render(<PrivacyView />);

    expect(
      screen.getByRole("heading", { name: "Privacy Policy", level: 1 })
    ).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "On this page" })
    ).toBeTruthy();
    expect(
      screen.getAllByText(/Nigeria Data Protection Act 2023/i).length
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/data controller/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/data processor/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Argon2id/i).length).toBeGreaterThan(0);
    screen.getAllByRole("link", { name: "ndpc.gov.ng" }).forEach((link) => {
      expect(link.getAttribute("href")).toBe("https://ndpc.gov.ng");
    });
    screen.getAllByRole("link", { name: "Terms of Service" }).forEach((link) => {
      expect(link.getAttribute("href")).toBe("/?view=terms");
    });
    expect(screen.getByText("24 months")).toBeTruthy();
    expect(screen.getByText("7 years")).toBeTruthy();
  });

  it("links back to the home view", () => {
    render(<PrivacyView />);

    screen.getAllByRole("link", { name: "Spotter home" }).forEach((link) => {
      expect(link.getAttribute("href")).toBe("/");
    });
  });
});
