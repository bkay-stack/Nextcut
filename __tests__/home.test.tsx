import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Home from "@/app/page";

test("the home page shows a main heading", () => {
  render(<Home />);

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent?.trim()).toBeTruthy();
});
