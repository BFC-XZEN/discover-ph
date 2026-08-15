import { promo } from "@/data/site-content";

export function IslandMarquee() {
  const names = [...promo.marquee, ...promo.marquee];

  return (
    <div className="border-y border-ocean/10 bg-sand/80 py-3" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {names.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="font-display text-lg tracking-wide text-ocean whitespace-nowrap sm:text-xl"
            >
              {name}
              <span className="ml-10 text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">
        Featured names along the route: {promo.marquee.join(", ")}.
      </p>
    </div>
  );
}
