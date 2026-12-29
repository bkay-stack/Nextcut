import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";

import { BookingForm } from "@/components/booking/booking-form";
import { ConfirmationPass } from "@/components/booking/confirmation-pass";
import { ServiceMenu } from "@/components/services/service-menu";
import { getBarbers, getServices, getShop } from "@/lib/data/shop";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const [shop, services, barbers] = await Promise.all([
  getShop(),
  getServices(),
  getBarbers(),
]);

beforeEach(() => {
  push.mockClear();
  sessionStorage.clear();
});

function renderForm() {
  render(
    <BookingForm
      shop={shop}
      services={services}
      barbers={barbers}
      days={["2027-01-07", "2027-01-08"]}
      now={{ date: "2027-01-07", time: "08:00" }}
      initial={{ service: null, barber: null, addOnIds: [] }}
    />
  );
}

test("a visitor books without an account and sees the confirmation", async () => {
  renderForm();
  const user = userEvent.setup();
  await user.click(screen.getByRole("radio", { name: /^Haircut45/ }));
  await user.click(screen.getByRole("checkbox", { name: /Sponge Define/ }));
  await user.click(screen.getByRole("radio", { name: /First Available/ }));
  await user.click(screen.getByRole("radio", { name: /Jan 8/ }));
  await user.click(screen.getByRole("radio", { name: /1:15/ }));
  await user.type(screen.getByLabelText("Full Name"), "Ada Obi");
  await user.type(screen.getByLabelText("Phone / WhatsApp"), "212 555 0100");
  within(
    screen.getByRole("complementary", { name: "Booking Receipt" })
  ).getByText("$80.00");
  await user.click(screen.getByRole("button", { name: "Confirm Appointment" }));
  expect(push).toHaveBeenCalledWith("/booking/confirmed");

  render(<ConfirmationPass shop={shop} />);
  screen.getByRole("heading", { name: "Your Chair Is Reserved" });
  // Kwame is taken at 1:15 PM, so the next free barber gets it
  screen.getByRole("heading", { name: "Malik Okafor" });
  expect(sessionStorage.getItem("nextcut:last-booking")).not.toContain("Ada");
});

test("an unfinished booking says what is missing and goes nowhere", async () => {
  renderForm();
  await userEvent.click(
    screen.getByRole("button", { name: "Confirm Appointment" })
  );
  screen.getByText("Choose a service.");
  screen.getByText("Choose a barber.");
  screen.getByText("Choose a date and time.");
  screen.getByText("Enter your name.");
  expect(push).not.toHaveBeenCalled();
});

test("the confirmation page without a booking offers to make one", () => {
  render(<ConfirmationPass shop={shop} />);
  screen.getByRole("heading", { name: "No Booking to Show" });
});

test("the service menu filters, and carries add-ons into the booking", async () => {
  render(<ServiceMenu services={services} />);
  await userEvent.click(screen.getByRole("button", { name: "Beard & Shave" }));
  expect(screen.getAllByRole("article")).toHaveLength(1);

  await userEvent.click(screen.getByRole("checkbox", { name: /Jade Roller/ }));
  expect(
    screen.getByRole("link", { name: "Book Beard Grooming" }).getAttribute("href")
  ).toBe("/booking?service=beard&addOn=jade-roller");
});
