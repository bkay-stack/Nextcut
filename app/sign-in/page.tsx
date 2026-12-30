import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { PageTransition } from "@/components/motion/page-transition";
import { Logo } from "@/components/site/logo";
import { Photo } from "@/components/site/photo";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getBarbers } from "@/lib/data/shop";
import { cn } from "@/lib/utils";
import atelierInterior from "@/public/images/sample/atelier-interior.jpg";

export const metadata: Metadata = { title: "Sign In" };

export default async function SignInPage() {
  return (
    <PageTransition>
      <div className="flex flex-1 flex-col lg:grid lg:min-h-dvh lg:grid-cols-2">
        <div className="flex flex-col border-outline-variant max-lg:border-b lg:gap-8 lg:border-r lg:p-12">
          <header className="flex h-16 items-center justify-between gap-4 px-5 md:px-12 lg:h-auto lg:px-0">
            <Logo />
            <Link
              href={ROUTES.home}
              className={cn(buttonVariants({ variant: "quiet", size: "block" }), "px-4")}
            >
              <span aria-hidden="true">←</span>
              <span>
                Back<span className="max-sm:sr-only"> to Atelier</span>
              </span>
            </Link>
          </header>

          <div className="group/photo cursor-pointer photo-wipe relative min-h-64 flex-1 overflow-hidden rounded-md max-lg:hidden">
            <div className="photo-zoom absolute inset-0">
              <Photo
                src={atelierInterior}
                alt=""
                // Not loaded early, so phones, which hide it, never download it.
                // The photo is wide and the frame is tall, so ask for a larger file
                sizes="(min-width: 64rem) 90vw, 1px"
                className="photo-settle object-cover"
              />
            </div>
          </div>

          <div className="stagger max-w-lg space-y-4 max-lg:hidden">
            <p className="type-label-sm text-primary-text uppercase">
              Private Client Sanctuary
            </p>
            <p className="type-display-md text-balance">
              Precision grooming, recorded to your exact formula.
            </p>
            <p className="type-body-md text-pretty text-on-surface-variant">
              Manage upcoming chair reservations, review your barber’s blade and
              botanical notes, and rebook your signature ritual in seconds.
            </p>
          </div>
        </div>

        <main className="flex flex-1 items-center justify-center px-5 py-10 md:px-12 md:py-16">
          <AuthCard barbers={await getBarbers()} />
        </main>
      </div>
    </PageTransition>
  );
}
