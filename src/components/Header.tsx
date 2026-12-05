import { MAX_TASKS } from "@/lib/types";

interface Props {
  count: number;
  userInitial: string;
  onAvatarClick: () => void;
}

export default function Header({ count, userInitial, onAvatarClick }: Props) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="grid size-[34px] place-items-center rounded-[10px] bg-ink text-white"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
               stroke="currentColor" strokeWidth="3" strokeLinecap="round"
               strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span className="whitespace-nowrap text-lg font-semibold tracking-tight">
          Team Planner
        </span>
        <span className="hidden text-[15px] text-muted desk:inline">
          Plan. Collaborate. Achieve.
        </span>
      </div>

      <div className="flex items-center gap-3.5">
        <div
          className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line px-3.5 py-[9px] text-sm font-medium desk:gap-3 desk:px-5 desk:py-3 desk:text-[15px]"
          role="img"
          aria-label={`${count} of ${MAX_TASKS} tasks used in this space`}
        >
          <span className="flex gap-1" aria-hidden="true">
            {Array.from({ length: MAX_TASKS }, (_, i) => (
              <span
                key={i}
                className={`h-[5px] w-3 rounded-[3px] desk:w-[18px] ${
                  i < count ? "bg-ink" : "bg-line"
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
          className="grid size-10 place-items-center rounded-full bg-ink font-semibold text-white transition-transform hover:scale-105 desk:size-[46px]"
        >
          {userInitial}
        </button>
      </div>
    </header>
  );
}