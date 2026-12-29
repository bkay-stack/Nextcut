import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { Reveal } from "@/components/motion/reveal";
import { MAIN_NAV } from "@/constants/routes";
import { getShop } from "@/lib/data/shop";
import { formatHours } from "@/lib/format";
import { phoneHref } from "@/lib/links";

export async function SiteFooter() {
  const shop = await getShop();

  return (
    <footer className="border-t border-outline-variant bg-surface-dim py-10 md:py-16">
      <Reveal className="type-body-sm mx-auto grid max-w-page grid-cols-2 gap-x-6 gap-y-8 px-5 text-on-surface-variant md:px-12 lg:grid-cols-4 lg:gap-12">
        <div className="col-span-2 space-y-4 text-on-surface sm:col-span-1">
          <Logo />
          <p className="text-on-surface-variant">
            Afro-minimalist grooming atelier dedicated to precision, stillness,
            and craft.
          </p>
        </div>

        <nav aria-label="Footer" className="space-y-3">
          <h2 className="type-label-sm uppercase">Navigation</h2>
          <ul className="text-on-surface">
            {MAIN_NAV.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1 hover:text-primary-text">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="type-label-sm uppercase">Atelier Hours</h2>
          <ul className="space-y-2 tabular-nums">
            {shop.hours.map((hours) => (
              <li key={hours.label}>
                {hours.label}
                <br />
                {formatHours(hours)}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="type-label-sm uppercase">Contact</h2>
          <address className="space-y-2 not-italic">
            <p>{shop.street}</p>
            <p>{shop.city}</p>
            <p>
              <a
                href={phoneHref(shop.phone)}
                className="tabular-nums hover:text-primary-text"
              >
                {shop.phone}
              </a>
            </p>
          </address>
        </div>
      </Reveal>
    </footer>
  );
}
