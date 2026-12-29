import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { QuickBooking } from "@/components/landing/quick-booking";
import { Reviews } from "@/components/landing/reviews";
import { MobileMenu } from "@/components/site/mobile-menu";
import { MAIN_NAV } from "@/constants/routes";
import { getBarbers, getServices, getTestimonials } from "@/lib/data/shop";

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

test("the review arrows move through the reviews and wrap around", async () => {
  const reviews = await getTestimonials();
  render(<Reviews testimonials={reviews} />);
  const shown = () => screen.getByRole("figure").textContent;
  expect(shown()).toContain(reviews[0].author);

  const next = screen.getByRole("button", { name: "Next review" });
  await userEvent.click(next);
  expect(shown()).toContain(reviews[1].author);

  const previous = screen.getByRole("button", { name: "Previous review" });
  await userEvent.click(previous);
  await userEvent.click(previous);
  expect(shown()).toContain(reviews.at(-1)!.author);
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
