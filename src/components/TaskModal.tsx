"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { ActionError } from "@/hooks/useTasks";
import {
  Priority,
  PRIORITY_LABEL,
  Status,
  STATUS_LABEL,
  Task,
  TaskInput,
} from "@/lib/types";

interface Props {
  open: boolean;
  task: Task | null;
  saving: boolean;
  error: ActionError | null;
  canDelete: boolean;
  onSubmit: (input: TaskInput) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onClose: () => void;
  onDismissError: () => void;
}

const STATUSES: Status[] = ["todo", "doing", "done"];
const PRIORITIES: Priority[] = ["low", "medium", "high"];
const MAX_TITLE = 80;

/* Segmented control used for Status and Priority */
function Segmented<T extends string>({
  label,
  value,
  options,
  names,
  onChange,
}: {
  label: string;
  value: T;
  options: T[];
  names: Record<T, string>;
  onChange: (v: T) => void;
}) {
  const index = options.indexOf(value);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (index + 1) % options.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + options.length) % options.length;
    else return;
    e.preventDefault();
    onChange(options[next]);
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="inline-flex gap-1 justify-self-start rounded-2xl bg-chip p-1"
    >
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o)}
            className={`rounded-xl px-4 py-2.5 text-base font-medium transition-colors desk:px-5 ${
              active ? "bg-white text-ink shadow-sm" : "text-muted"
            }`}
          >
            {names[o]}
          </button>
        );
      })}
    </div>
  );
}

export default function TaskModal({
  open,
  task,
  saving,
  error,
  canDelete,
  onSubmit,
  onDelete,
  onClose,
  onDismissError,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("medium");
  const [touched, setTouched] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Fill the form from the task each time the popup opens
  useEffect(() => {
    if (!open || !task) return;
    setTitle(task.title);
    setDueDate(task.dueDate ?? "");
    setStatus(task.status);
    setPriority(task.priority);
    setTouched(false);
    setConfirming(false);
  }, [open, task]);

  const trimmed = title.trim();
  const titleError = touched && !trimmed ? "Please enter a title." : null;

  function handleClose() {
    onDismissError();
    onClose();
  }

  async function handleDone() {
    setTouched(true);
    if (!task || !trimmed || saving) return;

    const next: TaskInput = {
      title: trimmed,
      dueDate: dueDate || null,
      status,
      priority,
    };

    const changed =
      next.title !== task.title ||
      next.dueDate !== task.dueDate ||
      next.status !== task.status ||
      next.priority !== task.priority;

    // Nothing changed: just close, no request needed
    if (!changed) {
      handleClose();
      return;
    }

    const ok = await onSubmit(next);
    if (ok) onClose();
  }

  async function handleDelete() {
    if (!task || saving) return;
    const ok = await onDelete(task.id);
    if (ok) onClose();
  }

  return (
    <dialog
      ref={ref}
      aria-label="Edit task"
      className="m-auto mb-0 w-full max-w-full rounded-b-none rounded-t-[28px] border-0 bg-surface p-6 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 desk:mb-auto desk:w-[min(540px,calc(100%-32px))] desk:rounded-[28px] desk:p-8"
      onCancel={(e) => {
        e.preventDefault();
        if (!saving) handleClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current && !saving) handleClose();
      }}
    >
      <form
        className="flex flex-col"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void handleDone();
        }}
      >
        <p className="text-[17px] text-muted">Edit task</p>

        <input
          type="text"
          aria-label="Task title"
          aria-invalid={!!titleError}
          value={title}
          maxLength={MAX_TITLE}
          placeholder="Task title"
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          className="mt-1 w-full border-b-2 border-transparent bg-transparent pb-1 text-[32px] font-semibold leading-tight tracking-tight outline-none placeholder:text-muted/60 focus:border-line aria-[invalid=true]:border-coral"
        />
        {titleError && <p className="mt-1 text-sm text-coral">{titleError}</p>}

        <div className="mt-7 grid grid-cols-[88px_1fr] items-center gap-x-4 gap-y-3 desk:grid-cols-[110px_1fr]">
          <span className="text-[17px] text-muted">Status</span>
          <Segmented
            label="Status"
            value={status}
            options={STATUSES}
            names={STATUS_LABEL}
            onChange={setStatus}
          />

          <span className="text-[17px] text-muted">Priority</span>
          <Segmented
            label="Priority"
            value={priority}
            options={PRIORITIES}
            names={PRIORITY_LABEL}
            onChange={setPriority}
          />

          <label htmlFor="task-due" className="text-[17px] text-muted">
            Due date
          </label>
          <input
            id="task-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full max-w-[240px] justify-self-start rounded-xl bg-chip px-4 py-3 text-base"
          />
        </div>

        {error && (
          <div
            className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-coral-soft px-3.5 py-3 text-sm text-coral"
            role="alert"
          >
            <span>{error.message}</span>
            <button
              type="button"
              disabled={saving}
              onClick={error.retry}
              className="rounded-full border border-coral/40 px-3 py-[7px] text-sm font-medium"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {canDelete ? (
            confirming ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleDelete()}
                  className="rounded-full bg-coral px-4 py-2.5 text-[15px] font-semibold text-white disabled:opacity-50"
                >
                  Yes, delete
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setConfirming(false)}
                  className="rounded-full border border-line px-4 py-2.5 text-[15px] font-medium"
                >
                  Keep
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={() => setConfirming(true)}
                className="text-[19px] font-medium text-[#b23a26] disabled:opacity-50"
              >
                Delete
              </button>
            )
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-2xl bg-ink px-8 py-4 text-[19px] font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving…" : "Done"}
          </button>
        </div>
      </form>
    </dialog>
  );
}