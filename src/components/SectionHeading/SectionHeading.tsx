import type { ReactNode } from "react";
import { Reveal } from "../Reveal/Reveal";
import "./SectionHeading.css";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  titleId,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-heading${align === "center" ? " section-heading--center" : ""}`}>
      <p className="section-heading__eyebrow">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-heading__title" id={titleId}>
        {title}
      </h2>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </Reveal>
  );
}
