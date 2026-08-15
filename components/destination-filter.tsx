"use client";

import type { IslandGroup } from "@/data/site-content";
import { regionFilters } from "@/data/site-content";

type DestinationFilterProps = {
  value: "all" | IslandGroup;
  onChange: (value: "all" | IslandGroup) => void;
  counts: Record<"all" | IslandGroup, number>;
};

export function DestinationFilter({ value, onChange, counts }: DestinationFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter destinations by island group"
    >
      {regionFilters.map((filter) => {
        const selected = value === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            aria-pressed={selected}
            className={`rounded-full px-4 py-2.5 text-sm font-bold tracking-wide motion-safe:transition-colors ${
              selected
                ? "bg-ocean text-paper shadow-md shadow-ocean/20"
                : "border border-ocean/15 bg-paper text-ink-soft hover:border-teal hover:text-teal"
            }`}
          >
            {filter.label}
            <span className={`ml-2 text-xs ${selected ? "text-gold" : "text-teal"}`}>
              {counts[filter.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
