interface Props {
  done: number;
  doing: number;
  total: number;
}

export default function ProgressRing({ done, doing, total }: Props) {
  const donePct = total ? (done / total) * 100 : 0;
  const doingPct = total ? (doing / total) * 100 : 0;
  const label = Math.round(donePct);

  const arc = (pct: number, start: number, color: string) =>
    pct > 0 && (
      <circle
        className={`fill-none transition-[stroke-dasharray] duration-500 [stroke-width:7] ${color}`}
        cx="60"
        cy="60"
        r="56"
        pathLength={100}
        strokeDasharray={`${pct} ${100 - pct}`}
        strokeDashoffset={-start}
      />
    );

  return (
    <div
      className="relative size-[140px] flex-none desk:size-[184px]"
      role="img"
      aria-label={`${label}% of tasks done`}
    >
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle
          className="fill-none stroke-line [stroke-width:7]"
          cx="60"
          cy="60"
          r="56"
        />
        {arc(donePct, 0, "stroke-ink")}
        {arc(doingPct, donePct, "stroke-coral")}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <strong className="text-[34px] font-normal leading-none tracking-[-0.04em] desk:text-[48px]">
          {label}%
        </strong>
        <span className="mt-1.5 text-sm text-muted desk:text-base">done</span>
      </div>
    </div>
  );
}