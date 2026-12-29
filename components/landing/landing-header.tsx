import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { MAIN_NAV, ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

const SIGN_IN = { label: "Sign In", href: ROUTES.signIn };

/** Sits on top of the hero photo. */
export function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-white [--focus:white]">
      <div className="mx-auto flex h-18 max-w-page items-center justify-between gap-4 px-5 md:h-24 md:px-12">
        <Link href={ROUTES.home} className="type-poster-sm md:text-[32px]">
          {SITE.name}
        </Link>

        <nav
          aria-label="Main"
          className="hidden rounded-sm border border-white/70 bg-ink/30 p-0.5 lg:flex"
        >
          {MAIN_NAV.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === ROUTES.home ? "page" : undefined}
              className="rounded-xs px-5 py-2 text-sm transition-colors hover:bg-white/15 aria-[current=page]:bg-white aria-[current=page]:text-ink"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-5">
          <Link
            href={SIGN_IN.href}
            className="hidden text-sm underline-offset-4 hover:underline lg:block"
          >
            {SIGN_IN.label}
          </Link>
          <Link
            href={ROUTES.booking}
            className={cn(
              buttonVariants({ size: "block" }),
              "bg-white text-ink hover:bg-paper max-md:h-10 max-md:px-4"
            )}
          >
            Book now
          </Link>
          <MobileMenu
            nav={[...MAIN_NAV, SIGN_IN]}
            buttonClassName="rounded-sm border-white/70 bg-ink/30"
          />
        </div>
      </div>
    </header>
  );
}
