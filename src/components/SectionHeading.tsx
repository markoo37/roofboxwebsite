import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow ? (
        <p className="font-subtext text-xs font-semibold uppercase tracking-[0.14em] text-subtle-foreground">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-title text-3xl text-foreground sm:text-[2.5rem] sm:leading-[1.1] ${
          eyebrow ? "mt-3.5" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`font-subtext mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
