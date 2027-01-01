import { expect, test } from "vitest";

import { getOpenDays, getOpenSlots, toShopTime } from "@/lib/availability";
import { toCalendarFile } from "@/lib/calendar";
import { getShop } from "@/lib/data/shop";

// A time zone whose clocks change, unlike the shop's own, so summer is tested too
const shop = { ...(await getShop()), timeZone: "America/New_York" };
const barberIds = ["kevin", "evans", "tony"];
// A Thursday
const now = { date: "2027-01-07", time: "12:00" };

const times = (options: Partial<Parameters<typeof getOpenSlots>[0]>) =>
  getOpenSlots({
    shop,
    barberIds,
    date: "2027-01-08",
    durationMinutes: 60,
    now,
    ...options,
  }).map(({ time }) => time);

test("past times and closed days are not offered", () => {
  expect(times({ date: "2027-01-07" })[0]).toBe("13:15");
  expect(times({ date: "2027-01-06" })).toEqual([]);
  expect(times({ date: "2027-01-11" })).toEqual([]);
  expect(getOpenDays({ shop, barberIds, durationMinutes: 0, now })).toEqual([
    "2027-01-07",
    "2027-01-08",
    "2027-01-09",
    "2027-01-10",
    "2027-01-12",
    "2027-01-13",
  ]);
});

test("a service must finish before the shop closes", () => {
  // Sunday closes at 4:00 PM
  const sunday = { date: "2027-01-10" };
  expect(times({ ...sunday, durationMinutes: 60 })).toContain("14:45");
  expect(times({ ...sunday, durationMinutes: 90 })).not.toContain("14:45");
});

test("a barber's booked times are not offered, unless someone else is free", () => {
  expect(times({ barberIds: ["kevin"] })).not.toContain("13:15");
  expect(getOpenSlots({
    shop,
    barberIds,
    date: "2027-01-08",
    durationMinutes: 60,
    now,
  })).toContainEqual({ time: "13:15", barberId: "evans" });
});

test("the shop's clock is used, whatever the visitor's time zone", () => {
  expect(toShopTime(new Date("2027-01-08T02:30Z"), shop.timeZone)).toEqual({
    date: "2027-01-07",
    time: "21:30",
  });
});

test("the calendar file holds the right moment in winter and summer", () => {
  const booking = {
    reference: "NC-000001",
    serviceName: "Haircut",
    addOnNames: [],
    barber: { name: "Kevin", title: "" },
    time: "11:00",
    durationMinutes: 45,
    total: 6500,
  };
  const winter = toCalendarFile({ ...booking, date: "2027-01-08" }, shop);
  expect(winter).toContain("DTSTART:20270108T160000Z\r\nDTEND:20270108T164500Z");
  const summer = toCalendarFile({ ...booking, date: "2027-07-08" }, shop);
  expect(summer).toContain("DTSTART:20270708T150000Z");
});
