import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage, { metadata } from "./page";

afterEach(() => {
  cleanup();
});

describe("HomePage", () => {
  it("exports marketing-only SEO metadata and 4-word description", () => {
    expect(metadata.description?.split(/\s+/)).toHaveLength(4);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.openGraph).toBeTruthy();
    expect(metadata.twitter).toBeTruthy();
  });

  it("renders the 100vh marketing hero, activation CTA, and Check in button", () => {
    render(<HomePage />);

    const brandMark = screen.getByLabelText("Spotter");
    expect(brandMark.textContent?.trim()).toBe("S");
    expect(screen.queryByText("Spotter")).toBeNull();
    expect(screen.queryByText("Member App")).toBeNull();
    expect(
      screen.getByRole("link", { name: "Get started" }).getAttribute("href")
    ).toBe("/activate");
    expect(
      screen.getByRole("heading", {
        name: /Answers from your gym's\s+own records\./i,
      })
    ).toBeTruthy();

    const activateLink = screen.getByRole("link", {
      name: "Activate with desk code",
    });
    expect(activateLink.getAttribute("href")).toBe("/activate");

    const checkInButton = screen.getByRole("button", { name: "Check in" });
    expect(checkInButton.getAttribute("type")).toBe("button");

    expect(screen.getByText("Ask about the gym")).toBeTruthy();
    expect(screen.getByText("My records")).toBeTruthy();
    expect(screen.getByText("Ask the desk")).toBeTruthy();
  });
});
