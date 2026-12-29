"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LOOKBOOK_SERVICES } from "@/constants/booking";
import { ROUTES } from "@/constants/routes";
import { bookingHref } from "@/lib/booking";
import { cn } from "@/lib/utils";
import type { LookbookItem } from "@/types";

/**
 * Covers a lookbook photo with a button that opens it larger, next to a link
 * to book. The photo's frame needs to be positioned.
 */
export function LookDialog({
  item: { title, category, imageUrl, barberId },
  credit,
}: {
  item: LookbookItem;
  credit?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const leaving = useRef(false);
  // Photos of the space are not of a cut, so they have no service
  const service = LOOKBOOK_SERVICES[category];
  const href = service
    ? bookingHref({ service, barber: barberId })
    : ROUTES.booking;

  function handleOpenChangeComplete(isOpen: boolean) {
    if (isOpen || !leaving.current) return;
    leaving.current = false;
    router.push(href);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <DialogTrigger
        aria-label={`View ${title} larger`}
        className="absolute inset-0 focus-visible:-outline-offset-4"
      />
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 duration-surface-enter ease-atelier sm:max-w-md md:max-w-4xl md:grid-cols-[1.2fr_1fr]"
      >
        <div className="relative h-[55dvh] overflow-hidden md:h-[min(80dvh,42rem)]">
          <Image
            src={imageUrl}
            alt=""
            fill
            // Wide photos are cropped to the frame, so ask for a larger file
            sizes="(min-width: 48rem) 900px, 150vw"
            className="photo-settle object-cover"
          />
        </div>
        <div className="stagger flex flex-col justify-center gap-4 p-6 md:p-10">
          {credit && (
            <DialogDescription className="type-label-sm text-primary-text uppercase">
              {credit}
            </DialogDescription>
          )}
          <DialogTitle className="text-4xl/none uppercase md:text-5xl/none">{title}</DialogTitle>
          <Link
            href={href}
            // Leaving with this open would keep the next page hidden from
            // screen readers, so close it first and go once it has closed
            onNavigate={(event) => {
              event.preventDefault();
              leaving.current = true;
              setOpen(false);
            }}
            className={cn(
              buttonVariants({ variant: "brand", size: "block" }),
              "h-12 w-full"
            )}
          >
            {service ? "Book this look" : "Book an appointment"}
          </Link>
        </div>
        <DialogClose
          aria-label="Close"
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full border border-outline-variant bg-surface transition-colors hover:bg-surface-container"
        >
          <X aria-hidden="true" className="size-4.5" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
