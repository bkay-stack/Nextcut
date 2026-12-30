import { Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/site/photo";
import freshFade from "@/public/images/fresh-fade.jpg";

const PRINCIPLES = [
  {
    title: "Precision",
    text: "Architectural taper geometry tailored to crown structure, hair texture, and natural growth patterns.",
  },
  {
    title: "Consistency",
    text: "Recorded blade guards, parting lines, and botanical formulas so every visit delivers the exact standard.",
  },
  {
    title: "Sanctuary",
    text: "Acoustically calm suites, warm cedar aromatics, and steamed linen towels away from city noise.",
  },
];

/** Also opens the About page, where its heading is the page's main one. */
export function Philosophy({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const Subheading = Heading === "h1" ? "h2" : "h3";

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-surface-container-low py-14 md:py-24"
    >
      <div className="mx-auto grid max-w-page items-center gap-8 px-5 md:px-12 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
        <div className="stagger space-y-2 lg:col-start-2 lg:space-y-3 lg:self-end">
          <p className="type-label-sm text-on-surface-variant uppercase">
            Atelier Philosophy
          </p>
          <Heading id="philosophy-heading" className="type-display-md text-balance">
            Quiet Craftsmanship, Unhurried Ritual.
          </Heading>
        </div>
        <Reveal
          kind="photo"
          immediate
          className="group/photo cursor-pointer relative h-56 overflow-hidden rounded-md border border-outline-variant sm:h-80 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-115"
        >
          {/* Photo by Glen Anthony: https://unsplash.com/photos/Rx3IDTaKVnM */}
          <div className="absolute inset-0">
            <Photo
              src={freshFade}
              alt="A client with a fresh skin fade in a busy barbershop"
              // Near the top of the About page, so start on it at once
              loading="eager"
              sizes="(min-width: 80rem) 560px, (min-width: 64rem) 45vw, 100vw"
              className="parallax photo-zoom object-cover object-[80%_50%]"
            />
          </div>
        </Reveal>
        <ol className="divide-y divide-outline-variant border-y border-outline-variant lg:self-start">
          {PRINCIPLES.map(({ title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              index={index}
              className="flex items-baseline gap-4 py-4 md:gap-10 md:py-5"
            >
              <span
                aria-hidden="true"
                className="type-headline-sm w-8 shrink-0 text-primary-text tabular-nums md:type-headline-md"
              >
                0{index + 1}
              </span>
              <div className="space-y-1">
                <Subheading className="type-headline-sm">{title}</Subheading>
                <p className="type-body-sm text-on-surface-variant md:type-body-md">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
