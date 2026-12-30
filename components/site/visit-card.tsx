import { DirectionsLink } from "@/components/site/directions-link";
import { Photo } from "@/components/site/photo";
import { Reveal } from "@/components/motion/reveal";
import { formatHours } from "@/lib/format";
import map from "@/public/images/sample/map.jpg";
import type { Shop } from "@/types";

export function VisitCard({ shop }: { shop: Shop }) {
  return (
    <section
      aria-labelledby="visit-heading"
      className="mx-auto w-full max-w-page px-5 py-14 md:px-12 md:py-24"
    >
      <Reveal className="grid overflow-hidden rounded-md border border-outline-variant bg-surface-container-low lg:grid-cols-12">
        <div className="group/photo cursor-pointer relative h-48 overflow-hidden sm:h-72 lg:col-span-7 lg:h-auto lg:min-h-95">
          <Photo
            src={map}
            alt=""
            sizes="(min-width: 64rem) 60vw, 100vw"
            className="parallax photo-zoom object-cover lg:object-bottom"
          />
        </div>
        <div className="flex flex-col items-start gap-6 border-outline-variant p-6 max-lg:border-t md:p-10 lg:col-span-5 lg:border-l">
          <div className="w-full space-y-4">
            <p className="type-label-sm text-on-surface-variant uppercase">
              Visit the Atelier
            </p>
            <h2 id="visit-heading" className="type-headline-lg">
              {shop.name}
            </h2>
            <address className="type-body-md text-on-surface-variant not-italic">
              {shop.street}
              <br />
              {shop.city}
            </address>
            <dl className="type-body-sm space-y-2 border-t border-outline-variant pt-4 tabular-nums">
              {shop.hours.map((hours) => (
                <div key={hours.label} className="flex justify-between gap-4">
                  <dt className="text-on-surface-variant">{hours.label}</dt>
                  <dd>{formatHours(hours)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <DirectionsLink shop={shop} className="max-lg:w-full" />
        </div>
      </Reveal>
    </section>
  );
}
