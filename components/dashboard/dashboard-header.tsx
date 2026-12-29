import { SiteHeader } from "@/components/site-header";
import { CLIENT_NAV, ROUTES } from "@/constants/routes";

export function DashboardHeader() {
  return <SiteHeader nav={CLIENT_NAV} currentHref={ROUTES.dashboard} />;
}
