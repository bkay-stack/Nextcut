import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { ServiceMenu } from "@/components/services/service-menu";
import { PageHeading } from "@/components/site/page-heading";
import { getServices } from "@/lib/data/shop";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-page space-y-6 px-5 py-8 md:px-12 md:py-16">
        <PageHeading label="Atelier Menu" title="Services & Grooming Rituals">
          Every appointment includes an unhurried consultation, warm cedarwood
          towel service, and botanical finishing products.
        </PageHeading>
        <ServiceMenu services={await getServices()} />
      </div>
    </PageTransition>
  );
}
