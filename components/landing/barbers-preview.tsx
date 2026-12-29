import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { bookingHref } from "@/lib/booking";
import { firstName } from "@/lib/format";
import type { Barber } from "@/types";

export function BarbersPreview({ barbers }: { barbers: Barber[] }) {
  return (
    <section
      aria-labelledby="barbers-heading"
      className="mx-auto w-full max-w-page px-5 py-16 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h2 id="barbers-heading" className="type-poster-md">
          Meet your barbers
        </h2>
        <p className="text-sm/6 text-pretty text-ink/75">
          Fades, beards or natural texture: choose the person who knows your
          hair best.
        </p>
      </div>

      <ul className="mt-10 grid items-start gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {barbers.map(({ id, name, title, imageUrl }) => (
          <li key={id} className="space-y-3">
            <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-paper">
              <Image
                src={imageUrl}
                alt={`Portrait of ${name}`}
                fill
                sizes="(min-width: 64rem) 300px, (min-width: 40rem) 45vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-medium">{name}</h3>
                <p className="text-sm text-ink/75">{title}</p>
              </div>
              <Link
                href={bookingHref({ barber: id })}
                className="shrink-0 text-sm/6 underline underline-offset-4 hover:no-underline"
              >
                Book<span className="sr-only"> with {firstName(name)}</span>
              </Link>
            </div>
          </li>
        ))}
        <li className="relative aspect-3/4 overflow-hidden rounded-lg lg:aspect-auto lg:h-full lg:min-h-105">
          <Image
            src="/images/sample/grooming-tools.jpg"
            alt=""
            fill
            sizes="(min-width: 64rem) 560px, (min-width: 40rem) 90vw, 150vw"
            className="object-cover object-[60%_50%]"
          />
          <div className="absolute inset-x-3 bottom-3 space-y-2 rounded bg-white p-4">
            <p className="font-medium">Not sure who to pick?</p>
            <Link
              href={ROUTES.barbers}
              className="group flex items-center gap-3 text-sm underline underline-offset-4"
            >
              Compare the barbers
              <span className="flex size-7 items-center justify-center rounded-sm bg-brand">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </div>
        </li>
      </ul>
    </section>
  );
}
