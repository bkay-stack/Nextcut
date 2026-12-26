import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Button } from "@/components/ui/button";

test("a button runs its click handler", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Book now</Button>);

  await userEvent.click(screen.getByRole("button", { name: "Book now" }));

  expect(onClick).toHaveBeenCalledTimes(1);
});

test("a disabled button ignores clicks", async () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      Book now
    </Button>
  );

  await userEvent.click(screen.getByRole("button", { name: "Book now" }));

  expect(onClick).not.toHaveBeenCalled();
});
