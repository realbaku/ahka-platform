import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Small set of shared building blocks. Styling lives in the design tokens (globals.css). */

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 font-semibold transition-colors disabled:opacity-60";
const buttonVariants = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border-[1.5px] border-ink bg-surface text-ink hover:bg-page",
  danger: "bg-danger text-white hover:opacity-90",
} as const;

type Variant = keyof typeof buttonVariants;

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...props} />;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card bg-surface p-5 ${className}`}>{children}</div>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{children}</h1>;
}

const inputClass =
  "min-h-12 w-full rounded-control border-[1.5px] border-line bg-surface px-4 text-base text-ink placeholder:text-muted aria-[invalid=true]:border-danger";

/** Label + input + optional hint/error, wired up for screen readers. */
export function Field({
  label,
  hint,
  error,
  id,
  as = "input",
  ...props
}: {
  label: string;
  hint?: string;
  error?: string;
  id: string;
  as?: "input" | "textarea";
} & ComponentProps<"input"> &
  ComponentProps<"textarea">) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {as === "textarea" ? (
        <textarea
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClass} min-h-28 py-3`}
          {...(props as ComponentProps<"textarea">)}
        />
      ) : (
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={inputClass}
          {...(props as ComponentProps<"input">)}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "error"; children: ReactNode }) {
  const cls = tone === "error" ? "bg-danger-soft text-danger" : "bg-accent-soft text-accent-hover";
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-control px-4 py-3 font-medium ${cls}`}>
      {children}
    </p>
  );
}
