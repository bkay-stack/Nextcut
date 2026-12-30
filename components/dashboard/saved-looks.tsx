import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { ROUTES } from "@/constants/routes";
import type { LookbookItem } from "@/types";

export function SavedLooks({ looks }: { looks: LookbookItem[] }) {
  return (
    <section
      aria-labelledby="looks-heading"
      className="space-y-3 md:panel md:space-y-4 md:rounded-md md:p-6"
    >
      <div className="flex items-baseline justify-between">
        <h2 id="looks-heading" className="type-headline-sm">
          Saved Lookbook
        </h2>
        <Link
          href={ROUTES.lookbook}
          className="type-label-sm py-1 text-primary-text hover:underline"
        >
          View All
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {looks.map(({ id, title, imageUrl }) => (
          <li key={id} className="group/photo cursor-pointer space-y-1.5">
            <div className="relative aspect-square overflow-hidden rounded border border-outline-variant">
              <Photo
                src={imageUrl}
                alt=""
                sizes="(min-width: 64rem) 160px, 50vw"
                className="object-cover object-[50%_20%] photo-zoom"
              />
            </div>
            <p className="type-body-sm text-on-surface-variant">{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
