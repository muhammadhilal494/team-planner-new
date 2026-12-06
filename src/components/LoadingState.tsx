const BONE = "animate-pulse rounded-xl bg-chip";

export default function LoadingState() {
  return (
    <div
      className="mt-8 grid grid-cols-1 gap-8 desk:mt-12 desk:grid-cols-3 desk:gap-10"
      aria-busy="true"
      role="status"
    >
      <span className="sr-only">Loading tasks…</span>
      {[0, 1, 2].map((i) => (
        <div key={i} aria-hidden="true">
          <div className="flex items-center gap-4 desk:block">
            <div className={`${BONE} h-12 w-12 desk:h-[88px] desk:w-16`} />
            <div className={`${BONE} h-[22px] w-[110px] desk:mt-5`} />
          </div>
          <div className="mb-4 mt-3 h-0.5 rounded-full bg-line desk:mb-5 desk:mt-4" />
          <div className={`${BONE} h-[84px] rounded-[20px] desk:h-[92px]`} />
        </div>
      ))}
    </div>
  );
}