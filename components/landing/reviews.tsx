"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Testimonial } from "@/types";

const ARROW =
  "flex size-11 items-center justify-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-brand";

export function Reviews({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const move = (step: number) => setIndex((index + step + count) % count);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="flex flex-col justify-between gap-10 rounded-lg bg-brand p-6 md:p-10"
    >
      <h2 id="reviews-heading" className="type-poster-sm">
        Client reviews
      </h2>
      {/* Every review shares one cell, so the card keeps the height of the longest */}
      <div aria-live="polite" className="grid flex-1">
        {testimonials.map(({ id, quote, author, role, rating }, position) => (
          <figure
            key={id}
            className="col-start-1 row-start-1 flex flex-col gap-6 aria-hidden:invisible"
            aria-hidden={position !== index}
          >
            <p className="flex gap-1">
              <span className="sr-only">{rating} out of 5 stars</span>
              {Array.from({ length: rating }, (_, star) => (
                <Star
                  key={star}
                  aria-hidden="true"
                  className="size-4 fill-current"
                />
              ))}
            </p>
            <blockquote className="text-lg/7 text-pretty md:text-xl/8">
              “{quote}”
            </blockquote>
            <figcaption className="text-sm/6">
              <span className="font-semibold">{author}</span>
              <br />
              {role}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm tabular-nums">
          {index + 1} of {count}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => move(-1)}
            className={ARROW}
          >
            <ArrowLeft aria-hidden="true" className="size-4.5" />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => move(1)}
            className={ARROW}
          >
            <ArrowRight aria-hidden="true" className="size-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
