import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import type { LookbookItem } from "@/types";

/** A row of photos that runs off the right edge of the screen. */
export function Work({ items }: { items: LookbookItem[] }) {
  // Cuts first, then photos of the shop
  const ordered = [
    ...items.filter(({ barberId }) => barberId),
    ...items.filter(({ barberId }) => !barberId),
  ];

  return (
    <section
      aria-labelledby="work-heading"
      className="mx-auto grid max-w-page gap-10 pl-5 md:pl-12 lg:grid-cols-[18rem_1fr] lg:gap-20"
    >
      <div className="flex flex-col items-start gap-6 pr-5">
        <h2 id="work-heading" className="type-poster-md">
          Fresh from the chair
        </h2>
        <p className="max-w-sm text-sm/6 text-pretty text-ink/75">
          Skin fades, tapered afros and sculpted beards, all cut by our own
          barbers.
        </p>
        <Link
          href={ROUTES.lookbook}
          className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
        >
          See the lookbook
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {/* Reaches the screen edge; the section around it hides what is past it */}
      <ul
        aria-labelledby="work-heading"
        tabIndex={0}
        className="flex snap-x gap-5 overflow-x-auto pr-5 pb-4 lg:mr-[min(0px,calc((var(--container-page)-100vw)/2))] lg:gap-7"
      >
        {ordered.map(({ id, title, imageUrl }) => (
          <li key={id} className="w-60 shrink-0 snap-start space-y-3 md:w-68">
            <div className="relative aspect-4/5 overflow-hidden rounded-lg">
              <Image
                src={imageUrl}
                alt=""
                fill
                sizes="(min-width: 48rem) 480px, 400px"
                className="object-cover"
              />
            </div>
            <p className="text-sm">{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
