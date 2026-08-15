type SectionHeadingProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  id,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className={`eyebrow-pill ${inverted ? "bg-gold/20 text-gold" : ""}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`mt-3 font-display text-3xl sm:text-4xl ${inverted ? "text-paper" : "text-ocean"}`}
      >
        {heading}
      </h2>
      <span
        className={`gold-rule mt-4 block ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {description ? (
        <p
          className={`mt-4 text-[1.05rem] leading-relaxed ${inverted ? "text-sand" : "text-ink-soft"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
