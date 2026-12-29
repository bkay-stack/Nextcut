import type { CSSProperties } from "react";

const PIECES = Array.from({ length: 18 }, (_, index) => {
  const angle = (index / 18) * Math.PI * 2;
  const distance = 70 + (index % 3) * 34;
  return {
    "--x": `${Math.round(Math.cos(angle) * distance)}px`,
    "--y": `${Math.round(Math.sin(angle) * distance)}px`,
    "--turn": `${(index % 2 ? 1 : -1) * (160 + index * 12)}deg`,
  } as CSSProperties;
});

/** Clippings that fly out once from the middle of a positioned parent. */
export function Burst() {
  return (
    <span
      aria-hidden="true"
      className="burst pointer-events-none absolute top-1/2 left-1/2 motion-reduce:hidden"
    >
      {PIECES.map((style, index) => (
        <span
          key={index}
          style={style}
          className="absolute h-2.5 w-1 rounded-full bg-brand opacity-0 odd:bg-primary"
        />
      ))}
    </span>
  );
}
