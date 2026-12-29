import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MAIN_NAV, ROUTES } from "@/constants/routes";

const SIGN_IN = { label: "Sign In", href: ROUTES.signIn };

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader
        nav={MAIN_NAV}
        action={
          <Link
            href={SIGN_IN.href}
            className="type-label-lg mr-4 hidden text-on-surface-variant transition-colors hover:text-on-surface lg:block"
          >
            {SIGN_IN.label}
          </Link>
        }
        menu={<MobileMenu nav={[...MAIN_NAV, SIGN_IN]} />}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
