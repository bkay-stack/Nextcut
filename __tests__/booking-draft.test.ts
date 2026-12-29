import { act, renderHook } from "@testing-library/react";
import { expect, test } from "vitest";

import { useBookingDraft } from "@/hooks/use-booking-draft";
import type { Service } from "@/types";

const HAIRCUT: Service = {
  id: "haircut",
  name: "Signature Haircut",
  summary: "",
  description: "",
  category: "haircuts",
  price: 6500,
  durationMinutes: 45,
  addOns: [{ id: "towel", name: "Hot Towel", price: 1500 }],
};

test("the total follows the service and its add-ons", () => {
  const { result } = renderHook(() => useBookingDraft());
  expect(result.current.total).toBe(0);

  act(() => result.current.selectService(HAIRCUT));
  act(() => result.current.toggleAddOn("towel"));
  expect(result.current.total).toBe(8000);

  act(() => result.current.toggleAddOn("not-offered"));
  expect(result.current.total).toBe(8000);

  act(() => result.current.toggleAddOn("towel"));
  expect(result.current.total).toBe(6500);
});

test("changing the barber or date clears the chosen time", () => {
  const { result } = renderHook(() => useBookingDraft());
  act(() => result.current.selectDate("2027-01-07"));
  act(() => result.current.selectTime("11:00"));

  act(() => result.current.selectBarber("kwame-mensah"));
  expect(result.current.draft.time).toBeNull();

  act(() => result.current.selectTime("11:00"));
  act(() => result.current.selectDate("2027-01-08"));
  expect(result.current.draft.time).toBeNull();
});

test("a booking is complete once every step is filled in", () => {
  const { result } = renderHook(() => useBookingDraft());
  act(() => result.current.selectService(HAIRCUT));
  act(() => result.current.selectBarber("kwame-mensah"));
  act(() => result.current.selectDate("2027-01-07"));
  act(() => result.current.selectTime("11:00"));
  act(() => result.current.updateDetails({ fullName: "Marcus", phone: " " }));
  expect(result.current.isComplete).toBe(false);

  act(() => result.current.updateDetails({ phone: "555-0100" }));
  expect(result.current.isComplete).toBe(true);
});
