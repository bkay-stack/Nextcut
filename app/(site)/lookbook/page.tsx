import type { Metadata } from "next";
import { Gallery } from "@/components/lookbook/gallery";
import { PageTransition } from "@/components/motion/page-transition";
import { getBarbers, getLookbook } from "@/lib/data/shop";

export const metadata: Metadata = { title: "Lookbook" };

export default async function LookbookPage() {
  const [items, barbers] = await Promise.all([getLookbook(), getBarbers()]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-page px-5 py-8 md:px-12 md:py-16">
        <Gallery items={items} barbers={barbers} />
      </div>
    </PageTransition>
  );
}
