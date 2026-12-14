import type { ReactNode } from "react";

interface SectionHeadingProps {
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "start",
  className = ""
}: SectionHeadingProps) {
  return (
    <div
      className={`section-head${align === "center" ? " is-center" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      <p className="section-kicker">
        <span aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-copy">{description}</p> : null}
    </div>
  );
}
