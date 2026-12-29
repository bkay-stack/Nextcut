import { Hero } from "@/components/landing/hero";
import { MobileMenu } from "@/components/landing/mobile-menu";
import { SiteHeader } from "@/components/site-header";
import { LANDING_NAV, ROUTES } from "@/constants/routes";
import { getLanding } from "@/lib/data/landing";

export default async function Home() {
  const { rating, nextSlot } = await getLanding();

  return (
    <>
      <SiteHeader
        nav={LANDING_NAV}
        currentHref={ROUTES.home}
        menu={<MobileMenu nav={LANDING_NAV} currentHref={ROUTES.home} />}
      />
      <main className="flex-1">
        <Hero rating={rating} nextSlot={nextSlot} />
      </main>
    </>
  );
}
