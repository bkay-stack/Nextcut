import { expect, test } from "vitest";

import { formatDate, formatMoney, formatPrice, formatTime } from "@/lib/format";

test("money is shown in dollars from whole cents", () => {
  expect(formatMoney(9500)).toBe("$95.00");
  expect(formatMoney(6550)).toBe("$65.50");
  expect(formatPrice(6500)).toBe("$65");
  expect(formatPrice(6550)).toBe("$65.50");
});

test("dates keep the shop's calendar day", () => {
  expect(formatDate("2027-01-07", "short")).toBe("Thu, Jan 7");
  expect(formatDate("2027-01-07", "medium")).toBe("Jan 7, 2027");
  expect(formatDate("2027-01-07", "long")).toBe("Thursday, Jan 7, 2027");
});

test("times are shown on a 12-hour clock", () => {
  // Some ICU versions put a narrow no-break space before AM and PM.
  const format = (time: string) => formatTime(time).replace(/\s/g, " ");
  expect(format("14:45")).toBe("2:45 PM");
  expect(format("00:05")).toBe("12:05 AM");
});
