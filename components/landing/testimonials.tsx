import { Star } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import type { Testimonial } from "@/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-outline-variant bg-surface-container-low py-14 md:py-24"
    >
      <div className="mx-auto max-w-page px-5 md:px-12">
        <SectionHeading
          id="testimonials-heading"
          label="Client Reflections"
          title="Words from the Chair"
        />
        <ul className="mt-6 grid gap-4 md:mt-12 lg:grid-cols-3 lg:gap-6">
          {testimonials.map(({ id, quote, author, role, rating }) => (
            <li key={id} className="glass-amber rounded-md p-5 md:p-7">
              <figure className="flex h-full flex-col gap-5 md:gap-6">
                <p className="flex gap-1 text-primary-text">
                  <span className="sr-only">{rating} out of 5 stars</span>
                  {Array.from({ length: rating }, (_, star) => (
                    <Star
                      key={star}
                      aria-hidden="true"
                      className="size-4 fill-current"
                    />
                  ))}
                </p>
                <blockquote className="type-body-md flex-1 text-pretty">
                  “{quote}”
                </blockquote>
                <figcaption className="border-t border-outline-variant/60 pt-3">
                  <p className="type-title-md">{author}</p>
                  <p className="type-body-sm text-on-surface-variant">{role}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
