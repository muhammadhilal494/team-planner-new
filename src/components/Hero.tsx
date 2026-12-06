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
    <section className="mt-8 flex flex-col items-center gap-8 text-center desk:mt-[88px] desk:flex-row desk:justify-between desk:gap-8 desk:text-left">
      <div className="@container w-full min-w-0 desk:w-auto desk:flex-1">
        <p className="mb-3 text-base text-muted desk:mb-[18px] desk:text-lg">
          {today || "\u00A0"}
        </p>

        <h1 className="whitespace-nowrap text-[clamp(24px,9.2cqw,112px)] font-bold leading-[0.95] tracking-[-0.055em]">
          Welcome back, <span className="text-coral">{name}</span>
        </h1>

        <p className="mx-auto mt-5 max-w-[34ch] text-[17px] leading-[1.45] text-muted desk:mx-0 desk:mt-7 desk:max-w-[560px] desk:text-[clamp(18px,2vw,24px)] desk:leading-[1.4]">
          {SUBTITLE[space]}
        </p>
      </div>

      <ProgressRing done={done} doing={doing} total={total} />
    </section>
  );
}