import type { Metadata } from "next";
import { Philosophy } from "@/components/landing/philosophy";
import { PageTransition } from "@/components/motion/page-transition";
import { ClosingCta } from "@/components/site/closing-cta";
import { VisitCard } from "@/components/site/visit-card";
import { getShop } from "@/lib/data/shop";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  return (
    <PageTransition>
      <div>
        <Philosophy as="h1" />
        <VisitCard shop={await getShop()} />
        <ClosingCta />
      </div>
    </PageTransition>
  );
}
