import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";

import DashboardPage from "@/app/dashboard/page";

beforeEach(async () => {
  render(await DashboardPage());
});

const reservation = () =>
  within(
    screen.getByRole("region", {
      name: /haircut & beard ritual|no upcoming reservation/i,
    })
  );

test("the dashboard greets the client and shows their next appointment", () => {
  screen.getByRole("heading", { level: 1, name: "Welcome back, Marcus." });
  reservation().getByText("$95.00");
});

test("a reservation is only cancelled after confirming", async () => {
  await userEvent.click(reservation().getByRole("button", { name: "Cancel" }));
  await userEvent.click(await screen.findByRole("button", { name: "Keep It" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  reservation().getByRole("heading", { name: "Haircut & Beard Ritual" });

  await userEvent.click(reservation().getByRole("button", { name: "Cancel" }));
  await userEvent.click(
    await screen.findByRole("button", { name: "Cancel Reservation" })
  );
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  reservation().getByRole("heading", { name: "No Upcoming Reservation" });
  screen.getByText("None Booked");
});

test("edited grooming notes show on the card", async () => {
  await userEvent.click(screen.getByRole("button", { name: "Edit Notes" }));
  const dialog = within(await screen.findByRole("dialog"));
  const beard = within(dialog.getByRole("group", { name: "Beard & Line-Up" }));
  const style = beard.getByRole("textbox", { name: "Style" });
  await userEvent.clear(style);
  await userEvent.type(style, "Soft Cheek Line");
  await userEvent.click(dialog.getByRole("button", { name: "Save Notes" }));

  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  screen.getByText("Soft Cheek Line");
  expect(screen.queryByText("Sharp Cheek Contour")).toBeNull();
});
