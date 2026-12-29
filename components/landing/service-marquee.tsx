"use client";

import { useState } from "react";
import { Pause, Play, Scissors } from "lucide-react";
import type { Service } from "@/types";

/**
 * The service names, gliding past. The list below says the same thing, so this
 * is hidden from screen readers.
 */
export function ServiceMarquee({ services }: { services: Service[] }) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <div
      data-paused={paused || undefined}
      className="marquee relative overflow-hidden border-y border-outline-variant py-5 md:py-7"
    >
      {/* Two identical halves, so moving by one half loops without a jump */}
      <div aria-hidden="true" className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[0, 1].flatMap((repeat) =>
              services.map(({ id, name }) => (
                <span
                  key={`${id}-${repeat}`}
                  className="type-display-md flex items-center gap-6 pr-6 whitespace-nowrap md:gap-10 md:pr-10"
                >
                  {name}
                  <Scissors className="size-6 text-brand md:size-8" />
                </span>
              ))
            )}
          </div>
        ))}
      </div>
      {/* Its own white end to the strip, so the names slide behind the button */}
      <div className="absolute inset-y-0 right-0 flex items-center bg-surface pr-3 pl-2 before:absolute before:inset-y-0 before:right-full before:w-10 before:bg-linear-to-l before:from-surface before:to-transparent motion-reduce:hidden md:pr-6 md:pl-4">
        <button
          type="button"
          aria-label={paused ? "Play moving text" : "Pause moving text"}
          onClick={() => setPaused(!paused)}
          className="flex size-9 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-container"
        >
          <Icon aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
