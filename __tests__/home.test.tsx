import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";

import Home from "@/app/page";

beforeEach(async () => {
  render(await Home());
});

const menuButton = () => screen.getByRole("button", { name: "Menu" });
const mobileMenu = () => screen.queryByRole("navigation", { name: "Mobile" });

test("the hero leads to booking without an account", () => {
  screen.getByRole("heading", {
    level: 1,
    name: "Your Style. Your Identity. Your Barber.",
  });
  const book = screen.getByRole("link", { name: "Book an Appointment" });
  expect(book.getAttribute("href")).toBe("/booking");
});

test("the mobile menu opens, and closes when a link is chosen", async () => {
  expect(mobileMenu()).toBeNull();

  await userEvent.click(menuButton());
  expect(menuButton().getAttribute("aria-expanded")).toBe("true");
  const links = mobileMenu()!.querySelectorAll("a");
  expect([...links].map((link) => link.textContent)).toEqual([
    "Home",
    "Services",
    "Barbers",
    "Lookbook",
    "About",
  ]);

  await userEvent.click(links[1]);
  expect(mobileMenu()).toBeNull();
});

test("Escape closes the mobile menu and returns focus to its button", async () => {
  await userEvent.click(menuButton());
  await userEvent.keyboard("{Escape}");
  expect(mobileMenu()).toBeNull();
  expect(document.activeElement).toBe(menuButton());
});
