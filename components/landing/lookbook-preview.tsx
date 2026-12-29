import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/site/section-heading";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { LookbookItem } from "@/types";

/* The place of each photo in the gallery, in order. The fifth is left out on a phone. */
const TILES = [
  "lg:col-span-5 lg:h-105",
  "max-lg:order-1 max-lg:col-span-2 lg:col-span-7 lg:h-105",
  "lg:col-span-4 lg:row-span-2",
  "max-lg:order-1 lg:col-span-4 lg:row-span-2",
  "max-lg:hidden lg:col-span-4 lg:h-39.5",
  "max-lg:order-1 lg:col-span-4 lg:h-39.5",
];

export function LookbookPreview({ items }: { items: LookbookItem[] }) {
  return (
    <section
      aria-labelledby="lookbook-heading"
      className="mx-auto w-full max-w-page px-5 py-14 md:px-12 md:py-24"
    >
      <SectionHeading
        id="lookbook-heading"
        label="Visual Archive"
        title="Atelier Lookbook"
      >
        <Link
          href={ROUTES.lookbook}
          className="type-label-lg text-primary-text hover:text-on-surface"
        >
          Explore Full Gallery <span aria-hidden="true">→</span>
        </Link>
      </SectionHeading>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-12 lg:grid-cols-12 lg:gap-6">
        {items.slice(0, TILES.length).map(({ id, title, imageUrl }, index) => (
          <li
            key={id}
            className={cn(
              "relative h-44 overflow-hidden rounded-md border border-outline-variant sm:h-72 lg:h-auto",
              TILES[index]
            )}
          >
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(min-width: 64rem) 55vw, (min-width: 40rem) 90vw, 100vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
