"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { GroomingFormula } from "@/types";

const FIELDS: readonly { key: keyof GroomingFormula; label: string }[] = [
  { key: "crownAndTop", label: "Crown & Top" },
  { key: "fadeAndTaper", label: "Fade & Taper" },
  { key: "beardAndLineUp", label: "Beard & Line-Up" },
  { key: "botanicalFinish", label: "Botanical Finish" },
];

const INPUT_CLASS =
  "type-body-md h-10 w-full rounded border border-input bg-surface px-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

/** Edits only last until the page reloads, as nothing is saved yet. */
export function GroomingFormulaCard({ initial }: { initial: GroomingFormula }) {
  const [formula, setFormula] = useState(initial);
  const [isEditing, setIsEditing] = useState(false);

  function save(data: FormData) {
    const read = (key: keyof GroomingFormula) => ({
      value: String(data.get(`${key}.value`)).trim(),
      detail: String(data.get(`${key}.detail`)).trim(),
    });
    setFormula({
      crownAndTop: read("crownAndTop"),
      fadeAndTaper: read("fadeAndTaper"),
      beardAndLineUp: read("beardAndLineUp"),
      botanicalFinish: read("botanicalFinish"),
    });
    setIsEditing(false);
  }

  return (
    <section
      aria-labelledby="formula-heading"
      className="panel space-y-4 rounded-md p-5 md:space-y-6 md:p-8"
    >
      <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3 md:pb-4">
        <div>
          <p className="type-label-sm hidden text-primary-text uppercase md:block">
            Atelier Specification
          </p>
          <h2
            id="formula-heading"
            className="type-headline-sm md:type-headline-md"
          >
            Your Recorded Grooming Formula
          </h2>
        </div>

        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogTrigger className="type-label-md shrink-0 py-2 text-primary-text hover:underline">
            Edit Notes
          </DialogTrigger>
          <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[22px] leading-7 font-semibold">
                Edit Your Grooming Formula
              </DialogTitle>
              <DialogDescription>
                Your barber reads these notes before every visit.
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                save(new FormData(event.currentTarget));
              }}
              className="space-y-4"
            >
              {FIELDS.map(({ key, label }) => (
                <fieldset key={key} className="space-y-2">
                  <legend className="type-label-sm mb-2 text-on-surface-variant uppercase">
                    {label}
                  </legend>
                  <input
                    name={`${key}.value`}
                    aria-label="Style"
                    defaultValue={formula[key].value}
                    required
                    className={INPUT_CLASS}
                  />
                  <input
                    name={`${key}.detail`}
                    aria-label="Note"
                    defaultValue={formula[key].detail}
                    className={INPUT_CLASS}
                  />
                </fieldset>
              ))}
              <DialogFooter>
                <DialogClose render={<Button variant="quiet" size="block" />}>
                  Discard
                </DialogClose>
                <Button type="submit" variant="brand" size="block">
                  Save Notes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <dl className="grid gap-3 md:grid-cols-2 md:gap-6">
        {FIELDS.map(({ key, label }) => (
          <div
            key={key}
            className="flex justify-between gap-4 md:block md:space-y-1"
          >
            <dt className="type-body-sm shrink-0 text-on-surface-variant md:type-label-sm md:uppercase">
              {label}
            </dt>
            <dd className="type-body-sm text-right font-medium tabular-nums md:type-title-md md:text-left">
              {formula[key].value}
            </dd>
            <dd className="type-body-sm hidden text-on-surface-variant md:block">
              {formula[key].detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
