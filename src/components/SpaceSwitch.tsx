"use client";

import { KeyboardEvent } from "react";
import { Space } from "@/lib/types";

interface Props {
  space: Space;
  counts: Record<Space, number>;
  onChange: (space: Space) => void;
}

const TABS: { id: Space; label: string }[] = [
  { id: "personal", label: "Personal" },
  { id: "team", label: "Team" },
];

export default function SpaceSwitch({ space, counts, onChange }: Props) {
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    onChange(space === "personal" ? "team" : "personal");
  }

  return (
    <div
      className="inline-flex w-full gap-1 rounded-full bg-chip p-[7px] desk:w-auto"
      role="tablist"
      aria-label="Space"
      onKeyDown={onKeyDown}
    >
      {TABS.map((tab) => {
        const active = tab.id === space;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2.5 rounded-full px-4 py-[13px] text-[17px] font-medium transition-colors desk:flex-none desk:px-8 desk:py-3.5 desk:text-[19px] ${
              active ? "bg-ink text-white" : "text-muted"
            }`}
          >
            {tab.label}
            <span
              className={`grid h-[26px] min-w-[26px] place-items-center rounded-full px-[7px] text-[13px] ${
                active ? "bg-white/20" : "bg-black/[0.08]"
              }`}
            >
              {counts[tab.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}