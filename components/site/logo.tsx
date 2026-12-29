import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export function Logo() {
  return (
    <Link href={ROUTES.home} className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-full border border-outline-variant font-heading text-lg font-semibold md:size-10"
      >
        {SITE.name[0]}
      </span>
      <span className="type-headline-sm tracking-wide">{SITE.name}</span>
    </Link>
  );
}
