import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";

import { Photo } from "@/components/site/photo";

const CUT = { src: "/cut.jpg", width: 1600, height: 2400 };

const isCovered = () =>
  !document
    .querySelector('[data-slot="skeleton"]')!
    .hasAttribute("data-settled");

test.each(["load", "error"] as const)(
  "a photo's skeleton leaves on %s",
  async (event) => {
    render(<Photo src={CUT} alt="A cut" sizes="100px" />);
    expect(isCovered()).toBe(true);
    fireEvent[event](screen.getByAltText("A cut"));
    await waitFor(() => expect(isCovered()).toBe(false));
  }
);

test("a photo has the width and height of its file", () => {
  render(<Photo src={CUT} alt="A cut" sizes="100px" />);
  const image = screen.getByAltText("A cut");
  expect(image.getAttribute("width")).toBe("1600");
  expect(image.getAttribute("height")).toBe("2400");
});
