import type { ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MAIN_NAV, ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { formatHours } from "@/lib/format";
import { directionsHref, phoneHref } from "@/lib/links";
import type { Shop } from "@/types";

const LINK = "inline-block py-1 underline-offset-4 hover:underline";

export function LandingFooter({ shop }: { shop: Shop }) {
  return (
    <footer className="border-t border-ink/15 py-12 text-sm md:py-16">
      <div className="mx-auto grid max-w-page grid-cols-2 gap-x-6 gap-y-10 px-5 md:px-12 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
        <div className="col-span-2 space-y-3 lg:col-span-1">
          <Link href={ROUTES.home} className="type-poster-sm">
            {SITE.name}
          </Link>
          <address className="leading-6 text-ink/75 not-italic">
            {shop.street}
            <br />
            {shop.city}
          </address>
        </div>
        <Column title="Menu">
          <ul>
            {MAIN_NAV.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>
        <Column title="Quick links">
          <ul>
            <li>
              <Link href={ROUTES.signIn} className={LINK}>
                Sign in
              </Link>
            </li>
            <li>
              <a
                href={directionsHref(shop)}
                target="_blank"
                rel="noreferrer"
                className={LINK}
              >
                Directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={phoneHref(shop.phone)} className={LINK}>
                Call the shop
              </a>
            </li>
          </ul>
        </Column>
        <Column title="Opening hours" className="col-span-2 sm:col-span-1">
          <ul className="space-y-1 text-ink/75 tabular-nums">
            {shop.hours.map((hours) => (
              <li key={hours.label}>
                {hours.label}: {formatHours(hours)}
              </li>
            ))}
          </ul>
          <Link
            href={ROUTES.booking}
            className={buttonVariants({ variant: "brand", size: "block" })}
          >
            Reserve now
          </Link>
        </Column>
      </div>
      <p className="mx-auto mt-12 max-w-page px-5 text-xs text-ink/75 md:px-12 lg:text-right">
        © {SITE.name}
      </p>
    </footer>
  );
}

function Column({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-3 font-semibold">{title}</h2>
      <div className="flex flex-col items-start gap-5">{children}</div>
    </div>
  );
}
