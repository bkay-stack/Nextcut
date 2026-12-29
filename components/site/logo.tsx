import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export function Logo() {
  return (
    <Link href={ROUTES.home} className="type-poster-sm md:text-[32px]">
      {SITE.name}
    </Link>
  );
}
