import type { Metadata } from "next";
import { ConfirmationPass } from "@/components/booking/confirmation-pass";
import { PageTransition } from "@/components/motion/page-transition";
import { getShop } from "@/lib/data/shop";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  robots: { index: false },
};

export default async function BookingConfirmedPage() {
  return (
    <PageTransition>
      <div className="flex min-h-150 items-center justify-center px-5 py-8 md:px-12 md:py-16">
        <ConfirmationPass shop={await getShop()} />
      </div>
    </PageTransition>
  );
}
