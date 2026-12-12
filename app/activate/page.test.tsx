import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ActivatePage, { metadata } from "./page";

afterEach(() => {
  cleanup();
});

describe("ActivatePage", () => {
  it("exports route-specific title without marketing SEO tags", () => {
    expect(metadata.title).toBe("Activate Member Pass");
    expect(metadata.openGraph).toBeUndefined();
    expect(metadata.twitter).toBeUndefined();
    expect(metadata.keywords).toBeUndefined();
  });

  it("renders activation code input, PIN input, privacy checkbox, and desk prompt", () => {
    render(<ActivatePage />);

    expect(
      screen.getByRole("heading", { name: "Activate your member pass" })
    ).toBeTruthy();
    expect(screen.getByLabelText("Activation code")).toBeTruthy();
    expect(screen.getByLabelText("Choose a 4-digit PIN")).toBeTruthy();
    expect(screen.getByRole("checkbox")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")
    ).toBe("/?view=privacy");
    expect(
      screen.getByRole("link", { name: "Terms of Service" }).getAttribute("href")
    ).toBe("/?view=terms");
    expect(
      screen.getByText(/Ask at the front desk or message the desk officer on WhatsApp/i)
    ).toBeTruthy();
  });
});
