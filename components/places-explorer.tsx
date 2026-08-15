"use client";

import { CreditedImage } from "@/components/credited-image";
import { DestinationCard } from "@/components/destination-card";
import { DestinationFilter } from "@/components/destination-filter";
import type { Destination, IslandGroup } from "@/data/site-content";
import { images, promo } from "@/data/site-content";
import { ArrowUpRight, Compass } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";

type RegionValue = "all" | IslandGroup | "unknown";

type PlacesExplorerProps = {
  destinations: Destination[];
};

function readRegionFromLocation(): RegionValue {
  const requested = new URLSearchParams(window.location.search).get("region");
  if (!requested || requested === "all") {
    return "all";
  }
  if (requested === "luzon" || requested === "visayas" || requested === "mindanao") {
    return requested;
  }
  return "unknown";
}

function subscribeToUrl(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

export function PlacesExplorer({ destinations }: PlacesExplorerProps) {
  const pathname = usePathname();
  const region = useSyncExternalStore(
    subscribeToUrl,
    readRegionFromLocation,
    () => "all" as const,
  );

  const visible = useMemo(() => {
    if (region === "unknown") {
      return [];
    }
    if (region === "all") {
      return destinations;
    }
    return destinations.filter((destination) => destination.region === region);
  }, [destinations, region]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) {
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [region]);

  function handleFilter(next: "all" | IslandGroup) {
    const params = new URLSearchParams(window.location.search);
    if (next === "all") {
      params.delete("region");
    } else {
      params.set("region", next);
    }
    const query = params.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  const filterValue: "all" | IslandGroup = region === "unknown" ? "all" : region;
  const counts = {
    all: destinations.length,
    luzon: destinations.filter((destination) => destination.region === "luzon").length,
    visayas: destinations.filter((destination) => destination.region === "visayas").length,
    mindanao: destinations.filter((destination) => destination.region === "mindanao").length,
  };

  return (
    <div>
      <ul className="stagger-cards mb-10 grid gap-4 md:grid-cols-3">
        {promo.groups.map((group) => {
          const image = images[group.imageKey];
          const selected = filterValue === group.id;
          return (
            <li key={group.id}>
              <button
                type="button"
                onClick={() => handleFilter(group.id)}
                aria-pressed={selected}
                className="group relative block w-full overflow-hidden rounded-[1.4rem] text-left image-frame"
              >
                <CreditedImage
                  image={image}
                  className="aspect-[16/10]"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ocean/85 via-ocean/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-paper">
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">
                      {group.kicker}
                    </p>
                    <p className="font-display text-2xl">{group.name}</p>
                  </div>
                  <ArrowUpRight className="size-5 text-gold" aria-hidden="true" />
                </div>
                {selected ? (
                  <span className="absolute top-3 right-3 rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-ink uppercase">
                    Viewing
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sticky top-[6.75rem] z-30 -mx-4 border-y-2 border-gold/35 bg-paper/95 px-4 py-3 shadow-[0_8px_24px_rgba(7,59,76,0.08)] backdrop-blur-md sm:-mx-6 sm:px-6">
        <DestinationFilter value={filterValue} onChange={handleFilter} counts={counts} />
      </div>
      <p className="mt-5 inline-flex rounded-full border border-teal/20 bg-sand px-3 py-1.5 text-sm font-semibold text-ink-soft" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "destination" : "destinations"}
        {region === "all" || region === "unknown"
          ? ""
          : ` in ${region[0].toUpperCase()}${region.slice(1)}`}
        .
      </p>
      {visible.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] border border-dashed border-ocean/20 bg-sand px-6 py-12 text-center">
          <Compass className="mx-auto size-10 text-teal" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl text-ocean">No islands in this filter</h2>
          <p className="mx-auto mt-3 max-w-md text-[1.05rem] text-ink-soft">
            Nothing matches this island group. Choose All, Luzon, Visayas, or Mindanao to
            continue browsing.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-ocean px-5 py-2.5 text-sm font-bold text-paper"
            onClick={() => handleFilter("all")}
          >
            Show all destinations
          </button>
        </div>
      ) : (
        <ul className="stagger-cards mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((destination) => (
            <li key={destination.id} className="min-w-0">
              <DestinationCard destination={destination} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
