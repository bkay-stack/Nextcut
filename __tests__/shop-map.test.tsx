import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { ShopMap } from "@/components/site/shop-map";
import { directionsHref, mapEmbedHref } from "@/lib/links";

const SHOP = { name: "The Shop", street: "1 Main Road & Co", city: "Benin City" };

let scrollTo: (isIntersecting: boolean) => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(onChange: (entries: { isIntersecting: boolean }[]) => void) {
        scrollTo = (isIntersecting) =>
          act(() => onChange([{ isIntersecting }]));
      }
      observe() {}
      disconnect() {}
    }
  );
});

test("the map is only fetched once it is scrolled to", () => {
  render(<ShopMap shop={SHOP} />);
  scrollTo(false);
  expect(screen.queryByTitle("Map of The Shop")).toBeNull();

  scrollTo(true);
  const map = screen.getByTitle("Map of The Shop");
  expect(map.getAttribute("src")).toBe(mapEmbedHref(SHOP));

  const skeleton = document.querySelector('[data-slot="skeleton"]')!;
  expect(skeleton.hasAttribute("data-settled")).toBe(false);
  fireEvent.load(map);
  expect(skeleton.hasAttribute("data-settled")).toBe(true);
});

test("the map and the directions go to the same address", () => {
  const address = "1 Main Road & Co, Benin City";
  expect(new URL(mapEmbedHref(SHOP)).searchParams.get("q")).toBe(address);
  expect(new URL(directionsHref(SHOP)).searchParams.get("destination")).toBe(
    address
  );
});
