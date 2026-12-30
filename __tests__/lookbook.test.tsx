import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Gallery } from "@/components/lookbook/gallery";
import { LOOKBOOK_SERVICES } from "@/constants/booking";
import { getBarbers, getLookbook, getServices } from "@/lib/data/shop";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  useRouter: () => ({ push: vi.fn() }),
}));

async function open(title: string) {
  const [items, barbers] = await Promise.all([getLookbook(), getBarbers()]);
  render(<Gallery items={items} barbers={barbers} />);
  await userEvent.click(
    screen.getByRole("button", { name: `View ${title} larger` })
  );
  return within(await screen.findByRole("dialog", { name: title }));
}

test("a photo of a cut opens larger, with a link that books its service", async () => {
  const dialog = await open("Full Beard Sculpt");
  expect(
    dialog.getByRole("link", { name: "Book this look" }).getAttribute("href")
  ).toBe("/booking?service=beard");

  await userEvent.click(dialog.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("a photo of a barber at work links to booking with nothing chosen", async () => {
  const dialog = await open("Clipper Line-Up");
  expect(
    dialog
      .getByRole("link", { name: "Book an appointment" })
      .getAttribute("href")
  ).toBe("/booking");
});

test("every service a photo books is on the menu", async () => {
  const ids = (await getServices()).map(({ id }) => id);
  for (const id of Object.values(LOOKBOOK_SERVICES)) expect(ids).toContain(id);
});
