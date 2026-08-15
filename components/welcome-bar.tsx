import { promo } from "@/data/site-content";

export function WelcomeBar() {
  return (
    <div className="bg-ocean text-sand">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-[0.72rem] font-bold tracking-[0.18em] uppercase sm:justify-between sm:text-xs">
        <span>
          <span className="text-gold">{promo.welcome}</span>
          <span className="text-lagoon" aria-hidden="true">
            {" "}
            ·{" "}
          </span>
          <span className="sm:hidden">7,000+ islands</span>
          <span className="hidden sm:inline">{promo.welcomeLine}</span>
        </span>
        <span className="hidden text-sand/80 sm:inline">A student island journal</span>
      </p>
    </div>
  );
}
