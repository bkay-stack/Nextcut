import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";

import { Photo } from "@/components/site/photo";

const isCovered = () =>
  !document
    .querySelector('[data-slot="skeleton"]')!
    .hasAttribute("data-settled");

test.each(["load", "error"] as const)(
  "a photo's skeleton leaves on %s",
  async (event) => {
    render(<Photo src="/cut.jpg" alt="A cut" sizes="100px" />);
    expect(isCovered()).toBe(true);
    fireEvent[event](screen.getByAltText("A cut"));
    await waitFor(() => expect(isCovered()).toBe(false));
  }
);
