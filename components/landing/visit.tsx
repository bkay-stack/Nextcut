import type { ReactNode } from "react";
import { ArrowRight, MapPin, Phone, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { formatHours } from "@/lib/format";
import { directionsHref, phoneHref } from "@/lib/links";
import type { Shop } from "@/types";

export function Visit({ shop }: { shop: Shop }) {
  return (
    <section
      aria-labelledby="visit-heading"
      className="bg-band py-16 text-white [--focus:white] md:py-28"
    >
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 md:grid-cols-2 md:px-12 lg:grid-cols-[1fr_18rem_1fr] lg:gap-12 xl:gap-20">
        <div className="space-y-6 md:max-lg:col-span-2">
          <h2 id="visit-heading" className="type-poster-md text-balance">
            Quiet craft, unhurried cuts
          </h2>
          <p className="max-w-sm text-sm/6 text-pretty text-white/85">
            Every cut is shaped to your crown, your hair and the way it grows.
            Take the chair, have a hot towel and leave the city noise outside.
          </p>
          <Link
            href={ROUTES.booking}
            className={buttonVariants({ variant: "brand", size: "block" })}
          >
            Book a chair
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="relative isolate aspect-4/5 overflow-hidden rounded-lg bg-[color-mix(in_oklab,var(--color-band),var(--color-paper)_45%)] max-md:aspect-square">
          <Image
            src="/images/sample/map.jpg"
            alt=""
            fill
            sizes="(min-width: 64rem) 600px, (min-width: 48rem) 100vw, 150vw"
            className="origin-[50%_46%] scale-150 object-cover opacity-75 mix-blend-multiply grayscale"
          />
          <MapPin
            aria-hidden="true"
            className="absolute top-[46%] left-1/2 size-12 -translate-x-1/2 -translate-y-3/4 fill-brand stroke-ink stroke-1"
          />
        </div>

        <div className="divide-y divide-white/30">
          <Detail icon={MapPin} title="Location">
            <address className="not-italic">
              {shop.street}
              <br />
              {shop.city}
            </address>
            <a
              href={directionsHref(shop)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-white underline underline-offset-4 hover:text-brand"
            >
              Get directions
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Detail>
          <Detail
            icon={Phone}
            title={
              <a href={phoneHref(shop.phone)} className="hover:text-brand">
                {shop.phone}
              </a>
            }
          >
            <ul className="tabular-nums">
              {shop.hours.map((hours) => (
                <li key={hours.label}>
                  {hours.label}: {formatHours(hours)}
                </li>
              ))}
            </ul>
          </Detail>
        </div>
      </div>
    </section>
  );
}

function Detail({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-5 py-10 first:pt-0 last:pb-0">
      <span className="flex size-14 shrink-0 items-center justify-center rounded bg-white text-ink">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <div className="space-y-1.5 text-sm/6 text-white/85">
        <h3 className="type-poster-sm text-white">{title}</h3>
        {children}
      </div>
    </div>
  );
}
