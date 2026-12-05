"use client";

import { useState } from "react";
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
  todo: "border-line bg-surface",
  doing: "border-coral bg-surface",
  done: "border-line bg-transparent",
};

const CHECK_STYLE: Record<Status, string> = {
  todo: "border-[#b9b6af]",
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
  const [confirming, setConfirming] = useState(false);
  const done = task.status === "done";
  const due = formatDue(task.dueDate, done);

  const titleClass = `text-left text-[19px] font-medium leading-snug [overflow-wrap:anywhere] ${
    done ? "text-muted line-through" : ""
  }`;

  return (
    <article
      aria-busy={busy}
      className={`flex items-start gap-3.5 rounded-[20px] border p-[18px] transition-opacity ${
        CARD_STYLE[task.status]
      } ${busy ? "opacity-50" : ""}`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={done ? `Reopen "${task.title}"` : `Complete "${task.title}"`}
        disabled={!canComplete || busy}
        onClick={() => onToggle(task)}
        className={`mt-px grid size-7 flex-none place-items-center rounded-full border-2 text-white disabled:opacity-60 ${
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
        {canEdit ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onEdit(task)}
            className={`${titleClass} underline-offset-[3px] hover:underline`}
          >
            {task.title}
          </button>
        ) : (
          <p className={titleClass}>{task.title}</p>
        )}

        {due && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span
              className={`rounded-lg px-3 py-1.5 text-[15px] ${
                due.overdue
                  ? "bg-coral-soft font-medium text-coral"
                  : "bg-chip text-muted"
              }`}
            >
              {due.label}
            </span>
          </div>
        )}
      </div>

      {canDelete && (
        <div className="flex flex-none gap-1.5">
          {confirming ? (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setConfirming(false);
                  onDelete(task.id);
                }}
                className="rounded-full border border-coral bg-coral px-3 py-[7px] text-sm font-medium text-white"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-full border border-line px-3 py-[7px] text-sm font-medium"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              aria-label={`Delete "${task.title}"`}
              disabled={busy}
              onClick={() => setConfirming(true)}
              className="grid size-9 place-items-center rounded-[10px] text-muted hover:bg-chip hover:text-coral"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                   strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />
              </svg>
            </button>
          )}
        </div>
      )}
    </article>
  );
}