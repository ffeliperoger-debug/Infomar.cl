import type { ReactNode } from "react";

export const fieldClass =
  "mt-1 h-11 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";

export function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-foreground">
      {label}
      {children}
    </label>
  );
}
