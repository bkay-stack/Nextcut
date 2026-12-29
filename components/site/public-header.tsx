import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { SiteHeader } from "@/components/site/site-header";
import { MAIN_NAV, ROUTES } from "@/constants/routes";

const SIGN_IN = { label: "Sign In", href: ROUTES.signIn };

/** The header for everyone, signed in or not. */
export function PublicHeader() {
  return (
    <SiteHeader
      nav={MAIN_NAV}
      action={
        <Link
          href={SIGN_IN.href}
          className="group/link link-sweep type-headline-sm hidden py-1 lg:block"
        >
          {/* Moves like the service names in the price list */}
          <span className="block transition-transform duration-300 group-hover/link:translate-x-1">
            {SIGN_IN.label}
          </span>
        </Link>
      }
      menu={<MobileMenu nav={[...MAIN_NAV, SIGN_IN]} />}
    />
  );
}
