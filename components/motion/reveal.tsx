"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ElementType,
} from "react";

/**
 * Moves its content in the first time it is scrolled to. "photo" uncovers its
 * one child instead, so give the frame a size and overflow-hidden.
 */
export function Reveal({
  as: Tag = "div",
  kind = "rise",
  index = 0,
  style,
  ...props
}: ComponentProps<"div"> & {
  as?: ElementType;
  kind?: "rise" | "photo";
  /** Place in a group: later items start a little after earlier ones. */
  index?: number;
}) {
  const element = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!element.current || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also true for anything already passed, such as after jumping down
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setVisible(true);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={element}
      data-reveal={kind}
      data-visible={visible || undefined}
      style={{ "--i": index, ...style } as CSSProperties}
      {...props}
    />
  );
}
