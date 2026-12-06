"use client";

import { Status, Task } from "@/lib/types";
import { formatDue } from "@/lib/dates";

interface Props {
  task: Task;
  busy: boolean;
  canEdit: boolean;
  canComplete: boolean;
  canDelete: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const CARD_STYLE: Record<Status, string> = {
  todo: "border-line bg-surface shadow-[0_2px_10px_rgba(20,19,16,0.04)]",
  doing: "border-coral/70 bg-surface shadow-[0_6px_18px_rgba(217,81,58,0.10)]",
  done: "border-line bg-transparent",
};

const CHECK_STYLE: Record<Status, string> = {
  todo: "border-[#b9b6af] hover:border-ink",
  doing: "border-coral border-r-transparent",
  done: "border-ink bg-ink",
};

export default function TaskCard({
  task,
  busy,
  canEdit,
  canComplete,
  canDelete,
  onToggle,
  onEdit,
  onDelete,
}: Props) {
  const done = task.status === "done";
  const due = formatDue(task.dueDate, done);
  const showHigh = task.priority === "high" && !done;

  const titleClass = `text-left text-[18px] font-medium leading-snug [overflow-wrap:anywhere] desk:text-[19px] ${
    done ? "text-muted line-through" : ""
  }`;

  return (
    <article
      aria-busy={busy}
      role={canEdit ? "button" : undefined}
      tabIndex={canEdit ? 0 : undefined}
      onClick={() => {
        if (canEdit && !busy) onEdit(task);
      }}
      onKeyDown={(e) => {
        if (!canEdit || busy || e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onEdit(task);
        }
      }}
      className={`group flex items-start gap-3.5 rounded-[20px] border p-4 transition-all duration-200 desk:p-[18px] ${
        CARD_STYLE[task.status]
      } ${canEdit ? "cursor-pointer" : ""} ${
        busy ? "opacity-50" : "hover:-translate-y-0.5"
      }`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={done ? `Reopen "${task.title}"` : `Complete "${task.title}"`}
        disabled={!canComplete || busy}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(task);
        }}
        className={`mt-px grid size-7 flex-none place-items-center rounded-full border-2 text-white transition-colors disabled:opacity-60 ${
          CHECK_STYLE[task.status]
        }`}
      >
        {done && (
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none"
               stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"
               strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={titleClass}>{task.title}</p>

        {(due || showHigh) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {due && (
              <span
                className={`rounded-lg px-3 py-1.5 text-sm desk:text-[15px] ${
                  due.overdue
                    ? "bg-coral-soft font-medium text-coral"
                    : "bg-chip text-muted"
                }`}
              >
                {due.label}
              </span>
            )}
            {showHigh && (
              <span className="flex items-center gap-1.5 rounded-lg bg-coral-soft px-3 py-1.5 text-sm font-medium text-coral desk:text-[15px]">
                <span className="size-1.5 rounded-full bg-coral" aria-hidden="true" />
                High
              </span>
            )}
          </div>
        )}
      </div>

      {canDelete && (
        <button
          type="button"
          aria-label={`Delete "${task.title}"`}
          disabled={busy}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="-mr-1 -mt-1 grid size-10 flex-none place-items-center rounded-xl text-muted transition-colors hover:bg-coral-soft hover:text-coral active:bg-coral-soft"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round"
               strokeLinejoin="round" aria-hidden="true">
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />
          </svg>
        </button>
      )}
    </article>
  );
}