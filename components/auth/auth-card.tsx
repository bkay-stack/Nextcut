"use client";

import { useState } from "react";
import Link from "next/link";
import { PasswordField } from "@/components/auth/password-field";
import { Field, INPUT_CLASS } from "@/components/site/field";
import { PreviewNotice } from "@/components/site/preview-notice";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import type { Barber } from "@/types";

type Mode = "sign-in" | "sign-up";

const MODES: { id: Mode; label: string }[] = [
  { id: "sign-in", label: "Sign In" },
  { id: "sign-up", label: "Sign Up" },
];

/**
 * The design of the sign-in screen only. Nothing typed here is sent or kept,
 * as there is no sign-in service yet.
 */
export function AuthCard({ barbers }: { barbers: Barber[] }) {
  const [mode, setMode] = useState<Mode>("sign-in");
  const isSignIn = mode === "sign-in";

  return (
    <section
      aria-labelledby="auth-heading"
      className="rise panel w-full max-w-md space-y-6 rounded-md p-6 md:space-y-8 md:p-10"
    >
      <div className="space-y-2">
        <p className="type-label-sm text-primary-text uppercase">
          Member Access
        </p>
        <h1 id="auth-heading" key={mode} className="swap-in type-display-md">
          {isSignIn ? "Enter the Sanctuary" : "Join the Atelier"}
        </h1>
        <p className="type-body-md text-on-surface-variant">
          Sign in to your {SITE.name} profile or create a new membership.
        </p>
      </div>

      <PreviewNotice>
        Accounts are not open yet. You can{" "}
        <Link href={ROUTES.booking} className="underline underline-offset-2">
          book without one
        </Link>
        .
      </PreviewNotice>

      <div
        role="group"
        aria-label="Sign in or sign up"
        className="grid grid-cols-2 gap-1.5 rounded border border-outline-variant bg-surface-dim p-1"
      >
        {MODES.map(({ id, label }) => (
          <Button
            key={id}
            variant={mode === id ? "brand" : "ghost"}
            size="block"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
          >
            {label}
          </Button>
        ))}
      </div>

      <form key={mode} method="post" className="stagger space-y-5">
        {!isSignIn && (
          <Field id="name" label="Full Name" autoComplete="name" required />
        )}
        <Field
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          required
        />
        {!isSignIn && (
          <>
            <Field id="phone" label="Phone" type="tel" autoComplete="tel" />
            <div className="space-y-2">
              <label htmlFor="preferred-barber" className="type-label-md block">
                Preferred Barber (Optional)
              </label>
              <select id="preferred-barber" className={INPUT_CLASS}>
                <option>First Available</option>
                {barbers.map(({ id, name }) => (
                  <option key={id}>{name}</option>
                ))}
              </select>
            </div>
          </>
        )}
        <PasswordField isNew={!isSignIn} />
        <Button
          type="submit"
          variant="brand"
          size="block"
          disabled
          className="h-12 w-full text-sm"
        >
          {isSignIn ? "Sign In to Sanctuary" : "Create Atelier Account"}
        </Button>
      </form>

      <div className="space-y-4">
        <p className="type-label-sm flex items-center gap-3 text-on-surface-variant uppercase before:h-px before:flex-1 before:bg-outline-variant after:h-px after:flex-1 after:bg-outline-variant">
          or continue with
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="quiet" size="block" disabled>
            Apple
          </Button>
          <Button variant="quiet" size="block" disabled>
            Google
          </Button>
        </div>
      </div>
    </section>
  );
}
