"use client";

import { useEffect, useRef } from "react";

export default function ViewFocus({ view }: { view: string }) {
  const previousView = useRef(view);

  useEffect(() => {
    if (previousView.current === view) {
      return;
    }

    previousView.current = view;
    const heading = document.querySelector<HTMLElement>("main h1");

    if (!heading) {
      return;
    }

    heading.tabIndex = -1;
    heading.focus();
  }, [view]);

  return null;
}
