"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";
import { ActionError } from "@/hooks/useTasks";
import { todayISO } from "@/lib/dates";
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
  task: Task | null; // null = add mode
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

const ROW_LABEL = "text-[15px] font-medium text-muted desk:text-[17px] desk:font-normal";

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
      className="flex w-full gap-1 rounded-2xl bg-chip p-1 desk:inline-flex desk:w-auto desk:justify-self-start"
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
            className={`min-h-11 flex-1 rounded-xl px-3 text-base font-medium transition-all duration-200 desk:flex-none desk:px-5 ${
              active
                ? "bg-white text-ink shadow-[0_2px_8px_rgba(20,19,16,0.12)]"
                : "text-muted hover:text-ink"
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
  const keyboard = useKeyboardOffset();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("medium");
  const [touched, setTouched] = useState(false);

  const isEdit = task !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Fill the form each time the popup opens
  useEffect(() => {
    if (!open) return;
    setTitle(task?.title ?? "");
    setDueDate(task ? task.dueDate ?? "" : todayISO()); // add mode = today
    setStatus(task?.status ?? "todo");
    setPriority(task?.priority ?? "medium");
    setTouched(false);
  }, [open, task]);

  const trimmed = title.trim();
  const titleError = touched && !trimmed ? "Please enter a title." : null;

  function handleClose() {
    onDismissError();
    onClose();
  }

  async function handleDone() {
    setTouched(true);
    if (!trimmed || saving) return;

    const next: TaskInput = {
      title: trimmed,
      dueDate: dueDate || null,
      status,
      priority,
    };

    // Edit with no changes: just close
    if (
      task &&
      next.title === task.title &&
      next.dueDate === task.dueDate &&
      next.status === task.status &&
      next.priority === task.priority
    ) {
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
      style={{ marginBottom: keyboard || undefined }}
      aria-label={isEdit ? "Edit task" : "New task"}
      className="m-auto mb-0 max-h-[100dvh] w-full max-w-full overflow-y-auto overscroll-contain rounded-b-none rounded-t-[32px] border-0 bg-surface p-6 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px] desk:mb-auto desk:w-[min(540px,calc(100%-32px))] desk:rounded-[28px] desk:p-8"
      onCancel={(e) => {
        e.preventDefault();
        if (!saving) handleClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current && !saving) handleClose();
      }}
    >
      {/* Grab handle (mobile only) */}
      <div
        className="mx-auto -mt-2 mb-4 h-1.5 w-10 rounded-full bg-line desk:hidden"
        aria-hidden="true"
      />

      <form
        className="flex flex-col"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void handleDone();
        }}
      >
        <p className="text-base text-muted desk:text-[17px]">
          {isEdit ? "Edit task" : "New task"}
        </p>

        <input
          type="text"
          aria-label="Task title"
          aria-invalid={!!titleError}
          value={title}
          maxLength={MAX_TITLE}
          placeholder="Task title"
          autoFocus={!isEdit}
          autoComplete="off"
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          className="mt-1 w-full border-b-2 border-transparent bg-transparent pb-1.5 text-[28px] font-semibold leading-tight tracking-tight outline-none transition-colors placeholder:text-muted/50 focus:border-line aria-[invalid=true]:border-coral desk:text-[32px]"
        />
        {titleError && <p className="mt-1.5 text-sm text-coral">{titleError}</p>}

        <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2 desk:mt-7 desk:grid-cols-[110px_1fr] desk:items-center desk:gap-y-3">
          <span className={ROW_LABEL}>Status</span>
          <Segmented
            label="Status"
            value={status}
            options={STATUSES}
            names={STATUS_LABEL}
            onChange={setStatus}
          />

          <span className={`${ROW_LABEL} mt-3 desk:mt-0`}>Priority</span>
          <Segmented
            label="Priority"
            value={priority}
            options={PRIORITIES}
            names={PRIORITY_LABEL}
            onChange={setPriority}
          />

          <label htmlFor="task-due" className={`${ROW_LABEL} mt-3 desk:mt-0`}>
            Due date
          </label>
          <input
            id="task-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="min-h-12 w-full rounded-2xl bg-chip px-4 text-base outline-none transition-shadow focus:ring-2 focus:ring-coral/60 desk:max-w-[240px] desk:justify-self-start"
          />
        </div>

        {error && (
          <div
            className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-coral-soft px-4 py-3 text-sm text-coral"
            role="alert"
          >
            <span>{error.message}</span>
            <button
              type="button"
              disabled={saving}
              onClick={error.retry}
              className="min-h-9 flex-none rounded-full border border-coral/40 px-4 font-medium disabled:opacity-50"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mt-7 flex items-center gap-3 desk:mt-8">
          {isEdit && canDelete && (
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleDelete()}
              className="min-h-12 flex-none rounded-2xl px-4 text-[17px] font-medium text-[#b23a26] transition-colors hover:bg-coral-soft disabled:opacity-50 desk:text-[19px]"
            >
              Delete
            </button>
          )}

          <button
            type="submit"
            disabled={saving}
            className="ml-auto min-h-12 flex-1 rounded-2xl bg-ink px-8 text-[17px] font-semibold text-white shadow-[0_10px_24px_rgba(20,19,16,0.25)] transition-transform active:scale-[0.98] disabled:opacity-60 desk:flex-none desk:text-[19px]"
          >
            {saving ? "Saving…" : isEdit ? "Done" : "Add task"}
          </button>
        </div>
      </form>
    </dialog>
  );
}