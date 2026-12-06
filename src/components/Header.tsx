import { MAX_TASKS } from "@/lib/types";

interface Props {
  count: number;
  userInitial: string;
  onAvatarClick: () => void;
}

export default function Header({ count, userInitial, onAvatarClick }: Props) {
  const full = count >= MAX_TASKS;

  return (
    <header className="sticky top-0 z-10 -mx-4 border-b border-line/60 bg-bg/85 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur-xl desk:-mx-6 desk:px-6 desk:pb-4 desk:pt-6">
      <div className="flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="grid size-9 flex-none place-items-center rounded-xl bg-ink text-white shadow-[0_6px_16px_rgba(20,19,16,0.25)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
                 stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                 strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span className="truncate text-lg font-semibold tracking-tight">
            Team Planner
          </span>
          <span className="hidden text-[15px] text-muted desk:inline">
            Plan. Collaborate. Achieve.
          </span>
        </div>

        {/* Right side */}
        <div className="flex flex-none items-center gap-3.5">
          {/* Desktop pill */}
          <div
            className="hidden items-center gap-3 whitespace-nowrap rounded-full border border-line bg-surface/60 px-5 py-3 text-[15px] font-medium desk:flex"
            role="img"
            aria-label={`${count} of ${MAX_TASKS} tasks used in this space`}
          >
            <span className="flex gap-1" aria-hidden="true">
              {Array.from({ length: MAX_TASKS }, (_, i) => (
                <span
                  key={i}
                  className={`h-[5px] w-[18px] rounded-[3px] ${
                    i < count ? (full ? "bg-coral" : "bg-ink") : "bg-line"
                  }`}
                />
              ))}
            </span>
            <span>
              {count} / {MAX_TASKS} tasks
            </span>
          </div>

          <button
            type="button"
            onClick={onAvatarClick}
            aria-label="Open settings"
            className="grid size-10 place-items-center rounded-full bg-ink font-semibold text-white shadow-[0_6px_16px_rgba(20,19,16,0.25)] transition-transform hover:scale-105 active:scale-95 desk:size-[46px]"
          >
            {userInitial}
          </button>
        </div>
      </div>

      {/* Mobile pill: its own row, centered, never overlaps the brand */}
      <div
        className="mx-auto mt-3 flex w-fit items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface/60 px-4 py-2 text-sm font-medium desk:hidden"
        role="img"
        aria-label={`${count} of ${MAX_TASKS} tasks used in this space`}
      >
        <span className="flex gap-1" aria-hidden="true">
          {Array.from({ length: MAX_TASKS }, (_, i) => (
            <span
              key={i}
              className={`h-[5px] w-6 rounded-[3px] ${
                i < count ? (full ? "bg-coral" : "bg-ink") : "bg-line"
              }`}
            />
          ))}
        </span>
        <span>
          {count} / {MAX_TASKS} tasks
        </span>
      </div>
    </header>
  );
}