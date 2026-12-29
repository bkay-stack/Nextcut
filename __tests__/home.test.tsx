import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { Hero } from "@/components/landing/hero";
import { MobileMenu } from "@/components/site/mobile-menu";
import { MAIN_NAV } from "@/constants/routes";

const menuButton = () => screen.getByRole("button", { name: "Menu" });
const mobileMenu = () => screen.queryByRole("navigation", { name: "Mobile" });

test("the hero leads to booking", () => {
  render(<Hero rating={4.9} />);
  screen.getByRole("heading", {
    level: 1,
    name: "Your Style. Your Identity. Your Barber.",
  });
  const book = screen.getByRole("link", { name: "Book an Appointment" });
  expect(book.getAttribute("href")).toBe("/booking");
});

test("the mobile menu opens, and closes when a link is chosen", async () => {
  render(<MobileMenu nav={MAIN_NAV} />);
  expect(mobileMenu()).toBeNull();

  await userEvent.click(menuButton());
  expect(menuButton().getAttribute("aria-expanded")).toBe("true");
  const links = mobileMenu()!.querySelectorAll("a");
  expect(links).toHaveLength(MAIN_NAV.length);

  await userEvent.click(links[1]);
  expect(mobileMenu()).toBeNull();
});

test("Escape closes the mobile menu and returns focus to its button", async () => {
  render(<MobileMenu nav={MAIN_NAV} />);
  await userEvent.click(menuButton());
  await userEvent.keyboard("{Escape}");
  expect(mobileMenu()).toBeNull();
  expect(document.activeElement).toBe(menuButton());
});
