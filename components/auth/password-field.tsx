"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field } from "@/components/site/field";

export function PasswordField({ isNew }: { isNew: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <Field
      id="password"
      label={isNew ? "Create Password" : "Password"}
      type={isVisible ? "text" : "password"}
      autoComplete={isNew ? "new-password" : "current-password"}
      minLength={isNew ? 8 : undefined}
      placeholder={isNew ? "Minimum 8 characters" : undefined}
      required
      inputExtra={
        <button
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          onClick={() => setIsVisible(!isVisible)}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-on-surface-variant hover:text-on-surface"
        >
          <Icon aria-hidden="true" className="size-4.5" />
        </button>
      }
    />
  );
}
