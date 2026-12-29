import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { SiteHeader } from "@/components/site/site-header";
import { MAIN_NAV, ROUTES } from "@/constants/routes";

const SIGN_IN = { label: "Sign In", href: ROUTES.signIn };

/** The header for everyone, signed in or not. */
export function PublicHeader({ overlay }: { overlay?: boolean }) {
  return (
    <SiteHeader
      nav={MAIN_NAV}
      overlay={overlay}
      action={
        <Link
          href={SIGN_IN.href}
          className="hidden text-sm underline-offset-4 hover:underline lg:block"
        >
          {SIGN_IN.label}
        </Link>
      }
      menu={<MobileMenu nav={[...MAIN_NAV, SIGN_IN]} />}
    />
  );
}
