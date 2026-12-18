import type { ReactNode } from "react";
import { PaintSplash } from "./Decor";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: Props) {
  const centered = align === "center";
  return (
    <div className={`relative ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <PaintSplash
        className="decoration absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 opacity-30"
        fill="#FFD24D"
      />
      {eyebrow && (
        <span
          data-reveal
          className={`inline-block rounded-full bg-sky-soft px-4 py-1.5 text-sm font-bold tracking-wide text-ink ${
            centered ? "mx-auto" : ""
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        data-reveal
        className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {subtitle && (
        <p data-reveal className="mt-4 text-lg leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  bg = "white",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  bg?: "white" | "cream";
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 sm:py-24 ${bg === "cream" ? "bg-cream" : "bg-white"} ${className}`}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
