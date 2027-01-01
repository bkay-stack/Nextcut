import type { Metadata } from "next";
import { BadgeCheck, CalendarDays, Scissors, Wallet } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { GroomingFormulaCard } from "@/components/dashboard/grooming-formula";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PreferredBarber } from "@/components/dashboard/preferred-barber";
import { RecentVisits } from "@/components/dashboard/recent-visits";
import { SavedLooks } from "@/components/dashboard/saved-looks";
import {
  ReservationCard,
  UpcomingAppointmentMetric,
  UpcomingAppointmentProvider,
} from "@/components/dashboard/upcoming-appointment";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { SITE } from "@/constants/site";
import { getDashboard } from "@/lib/data/dashboard";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const {
    client,
    shop,
    preferredBarber,
    upcoming,
    recentVisits,
    formula,
    savedLooks,
  } = await getDashboard();

  return (
    <>
      <DashboardHeader />

      <PageTransition>
        <main className="mx-auto w-full max-w-page flex-1 space-y-8 px-5 py-8 md:space-y-12 md:px-12 md:py-16">
          <UpcomingAppointmentProvider initial={upcoming}>
            <div className="space-y-8 md:border-b md:border-outline-variant md:pb-12">
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div className="stagger space-y-2">
                  <p className="type-label-sm text-primary-text uppercase">
                    Private Client Sanctuary
                  </p>
                  <h1 className="max-md:type-display-md md:type-display-lg">
                    Welcome back, {client.firstName}.
                  </h1>
                  <p className="type-body-md text-on-surface-variant md:type-body-lg">
                    {shop.name} Member • Preferred Chair: {preferredBarber.name}
                  </p>
                </div>
                <p className="panel type-label-md inline-flex cursor-default items-center gap-2 rounded-full px-4 py-2">
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 text-primary-text"
                  />
                  {client.tier}
                </p>
              </div>

              <dl className="stagger grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
                {/* On a phone the reservation card sits right below instead */}
                <MetricCard
                  label="Next Appointment"
                  icon={CalendarDays}
                  className="hidden md:flex"
                >
                  <UpcomingAppointmentMetric />
                </MetricCard>
                <MetricCard label="Visits This Year" icon={Scissors}>
                  <dd className="type-headline-sm tabular-nums md:type-headline-md">
                    {client.visitsThisYear} Visits
                  </dd>
                  <dd className="type-body-sm text-on-surface-variant tabular-nums">
                    Consistent {client.cadenceDays}-day cadence
                  </dd>
                </MetricCard>
                <MetricCard label="Atelier Credit" icon={Wallet}>
                  <dd className="type-headline-sm tabular-nums md:type-headline-md">
                    {formatMoney(client.credit)}
                  </dd>
                  <dd className="type-body-sm text-on-surface-variant">
                    {client.perk}
                  </dd>
                </MetricCard>
              </dl>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-8 md:space-y-10 lg:col-span-8">
                <Reveal>
                  <ReservationCard shopName={shop.name} />
                </Reveal>
                <Reveal>
                  <GroomingFormulaCard initial={formula} />
                </Reveal>
                <Reveal>
                  <RecentVisits visits={recentVisits} />
                </Reveal>
              </div>
              <aside
                aria-label="Your barber and saved looks"
                className="grid items-start gap-8 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
              >
                <Reveal className="hidden md:block">
                  <PreferredBarber barber={preferredBarber} />
                </Reveal>
                <Reveal index={1}>
                  <SavedLooks looks={savedLooks} />
                </Reveal>
              </aside>
            </div>
          </UpcomingAppointmentProvider>
        </main>
      </PageTransition>

      <footer className="border-t border-outline-variant bg-surface-dim py-10">
        <div className="mx-auto flex max-w-page flex-col gap-2 px-5 md:flex-row md:items-center md:justify-between md:px-12">
          <p className="font-heading text-lg font-semibold">{SITE.name}</p>
          <p className="type-body-sm text-on-surface-variant">{shop.address}</p>
        </div>
      </footer>
    </>
  );
}
