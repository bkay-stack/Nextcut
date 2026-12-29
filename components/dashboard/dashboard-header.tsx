import { SiteHeader } from "@/components/site/site-header";
import { CLIENT_NAV } from "@/constants/routes";

export function DashboardHeader() {
  return <SiteHeader nav={CLIENT_NAV} />;
}
