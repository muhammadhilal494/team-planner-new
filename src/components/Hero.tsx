"use client";

import { useEffect, useState } from "react";
import ProgressRing from "./ProgressRing";
import { Space } from "@/lib/types";

interface Props {
  name: string;
  space: Space;
  done: number;
  doing: number;
  total: number;
}

const SUBTITLE: Record<Space, string> = {
  personal: "Track your personal priorities and upcoming deadlines in one place.",
  team: "See what the team is working on and what is due next.",
};

export default function Hero({ name, space, done, doing, total }: Props) {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <section className="mt-8 flex flex-col items-start gap-6 desk:mt-12 desk:flex-row desk:items-center desk:justify-between desk:gap-8">
      <div className="@container w-full min-w-0 desk:w-auto desk:flex-1">
        <p className="mb-3 text-lg text-muted">{today || "\u00A0"}</p>

        <h1 className="whitespace-nowrap text-[clamp(34px,9.2cqw,112px)] font-bold leading-[0.95] tracking-[-0.055em]">
          Welcome back, <span className="text-coral">{name}</span>
        </h1>

        <p className="mt-4 max-w-[680px] text-[clamp(17px,2vw,24px)] leading-[1.4] text-muted">
          {SUBTITLE[space]}
        </p>
      </div>

      <ProgressRing done={done} doing={doing} total={total} />
    </section>
  );
}