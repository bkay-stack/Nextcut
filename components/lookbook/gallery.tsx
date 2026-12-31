"use client";

import { startTransition, useState, ViewTransition } from "react";
import { LookDialog } from "@/components/lookbook/look-dialog";
import { Reveal } from "@/components/motion/reveal";
import { ALL, FilterPills } from "@/components/site/filter-pills";
import { PageHeading } from "@/components/site/page-heading";
import { Photo } from "@/components/site/photo";
import { LOOKBOOK_CATEGORIES } from "@/constants/booking";
import type { Barber, LookbookCategory, LookbookItem } from "@/types";

/**
 * How wide a photo is shown: the page, less its padding and the gaps, shared by
 * the columns. Keep in step with the grid below and the padding of the page.
 */
const TILE_SIZES = [
  "(min-width: 80rem) 24rem",
  "(min-width: 64rem) calc((100vw - 9rem) / 3)",
  "(min-width: 48rem) calc((100vw - 7.5rem) / 2)",
  "calc((100vw - 3.25rem) / 2)",
].join(", ");

export function Gallery({
  items,
  barbers,
}: {
  items: LookbookItem[];
  barbers: Barber[];
}) {
  const [category, setCategory] = useState<LookbookCategory | typeof ALL>(ALL);
  const shown = items.filter(
    (item) => category === ALL || item.category === category
  );

  function credit({ barberId, category }: LookbookItem) {
    const barber = barbers.find(({ id }) => id === barberId);
    return barber
      ? `By ${barber.name}`
      : LOOKBOOK_CATEGORIES.find(({ id }) => id === category)?.label;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 border-b border-outline-variant pb-6 md:pb-8">
        <PageHeading label="Visual Archive" title="Lookbook & Craft" />
        <FilterPills
          label="Filter photos"
          options={LOOKBOOK_CATEGORIES}
          value={category}
          // As a transition, so the photos left behind glide to their new places
          onChange={(next) => startTransition(() => setCategory(next))}
        />
      </div>
      <ul className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
        {shown.map((item, index) => (
          <ViewTransition
            key={item.id}
            update="tile"
            exit="tile-out"
            default="none"
          >
            <Reveal
              as="li"
              index={index % 3}
              // The rows in view at first. By place in the full list, which
              // filtering leaves alone, so no photo moves in twice
              immediate={items.indexOf(item) < 4}
              className="group/photo cursor-pointer flex flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-low"
            >
              <div className="relative aspect-3/4 overflow-hidden">
                <Photo
                  src={item.image}
                  alt=""
                  // The first row on phones goes ahead of the scripts
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index < 2 ? "high" : undefined}
                  sizes={TILE_SIZES}
                  quality={85}
                  className="object-cover photo-zoom"
                />
                <LookDialog item={item} credit={credit(item)} />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 p-3 md:p-4 lg:flex-row lg:items-center">
                <h2 className="text-lg/6 font-heading font-semibold md:type-headline-sm">
                  {item.title}
                </h2>
                <p className="type-label-sm shrink-0 text-on-surface-variant">
                  {credit(item)}
                </p>
              </div>
            </Reveal>
          </ViewTransition>
        ))}
      </ul>
    </div>
  );
}
