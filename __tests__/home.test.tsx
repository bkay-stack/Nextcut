import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { QuickBooking } from "@/components/landing/quick-booking";
import { ServicesSection } from "@/components/landing/services-section";
import { MobileMenu } from "@/components/site/mobile-menu";
import { MAIN_NAV } from "@/constants/routes";
import { getBarbers, getServices } from "@/lib/data/shop";

const menuButton = () => screen.getByRole("button", { name: "Menu" });
const mobileMenu = () => screen.queryByRole("navigation", { name: "Mobile" });

test("the hero form sends only the service and barber to booking", async () => {
  const [services, barbers] = await Promise.all([getServices(), getBarbers()]);
  render(
    <QuickBooking services={services} barbers={barbers} nextSlot="Today" />
  );
  const form = screen.getByRole<HTMLFormElement>("form", {
    name: "Make an appointment",
  });
  expect(form.getAttribute("action")).toBe("/booking");

  await userEvent.selectOptions(screen.getByLabelText("Service"), "beard");
  await userEvent.selectOptions(screen.getByLabelText("Barber"), "zuri-diallo");
  expect([...new FormData(form)]).toEqual([
    ["service", "beard"],
    ["barber", "zuri-diallo"],
  ]);
});

test("each service on the home page shows its price and opens booking", async () => {
  render(<ServicesSection services={await getServices()} />);

  expect(screen.getByText("$65")).toBeDefined();
  expect(
    screen.getByRole("link", { name: "Book Haircut" }).getAttribute("href")
  ).toBe("/booking?service=haircut");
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
