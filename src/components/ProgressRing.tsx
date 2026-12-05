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
        className={`fill-none [stroke-width:9] ${color}`}
        cx="60"
        cy="60"
        r="54"
        pathLength={100}
        strokeDasharray={`${pct} ${100 - pct}`}
        strokeDashoffset={-start}
      />
    );

  return (
    <div
      className="relative size-[120px] flex-none desk:size-[168px]"
      role="img"
      aria-label={`${label}% of tasks done`}
    >
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle
          className="fill-none stroke-line [stroke-width:9]"
          cx="60"
          cy="60"
          r="54"
        />
        {arc(donePct, 0, "stroke-ink")}
        {arc(doingPct, donePct, "stroke-coral")}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <strong className="text-[28px] font-medium tracking-[-0.04em] desk:text-[40px]">
          {label}%
        </strong>
        <span className="text-[15px] text-muted">done</span>
      </div>
    </div>
  );
}