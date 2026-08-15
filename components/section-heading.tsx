type SectionHeadingProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className="text-sm font-bold tracking-[0.22em] text-teal uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="mt-2 font-display text-3xl text-ocean sm:text-4xl">
        {heading}
      </h2>
      <span
        className={`mt-4 block h-1 w-16 rounded-full bg-gold ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {description ? (
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}
