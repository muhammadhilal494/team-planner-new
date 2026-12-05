const BONE = "animate-pulse rounded-xl bg-chip";

export default function LoadingState() {
  return (
    <div
      className="mt-8 grid grid-cols-1 gap-9 desk:mt-12 desk:grid-cols-3 desk:gap-10"
      aria-busy="true"
      role="status"
    >
      <span className="sr-only">Loading tasks…</span>
      {[0, 1, 2].map((i) => (
        <div key={i} aria-hidden="true">
          <div className={`${BONE} h-[88px] w-16`} />
          <div className={`${BONE} mt-5 h-[22px] w-[110px]`} />
          <div className="mb-5 mt-4 h-0.5 bg-line" />
          <div className={`${BONE} h-[92px] rounded-[20px]`} />
        </div>
      ))}
    </div>
  );
}