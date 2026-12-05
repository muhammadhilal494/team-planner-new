"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MAX_TASKS } from "@/lib/types";

interface Props {
  visible: boolean;
  isFull: boolean;
  saving: boolean;
  onAdd: (title: string) => void;
  onUpgrade: () => void;
}

const SHADOW = "shadow-[0_20px_40px_rgba(20,19,16,0.25)]";
const MAX_TITLE = 80;

export default function AddTaskBar({
  visible,
  isFull,
  saving,
  onAdd,
  onUpgrade,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  // Pressing N focuses the bar (or opens Upgrade when the space is full)
  useEffect(() => {
    if (!visible) return;

    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== "n") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const el = document.activeElement as HTMLElement | null;
      const typing =
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable);
      if (typing) return;
      if (document.querySelector("dialog[open]")) return;

      e.preventDefault();
      if (isFull) onUpgrade();
      else inputRef.current?.focus();
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, isFull, onUpgrade]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const title = value.trim();
    if (!title || saving) return;
    onAdd(title);
    setValue(""); // if the request fails, the toast's Retry re-sends this task
  }

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center px-4">
      {isFull ? (
        <div
          role="status"
          className={`pointer-events-auto flex h-16 w-full max-w-[720px] items-center gap-2.5 rounded-full border-[3px] border-coral/55 bg-ink py-0 pl-[18px] pr-2 text-white desk:gap-3 desk:pl-6 desk:pr-3 ${SHADOW}`}
        >
          <span className="size-3 flex-none rounded-full bg-coral" aria-hidden="true" />
          <span className="min-w-0 flex-1 text-[15px] leading-tight desk:text-[19px]">
            Free plan allows up to {MAX_TASKS} tasks
          </span>
          <button
            type="button"
            onClick={onUpgrade}
            className="flex-none whitespace-nowrap rounded-full bg-bg px-4 py-3 text-[15px] font-semibold text-ink desk:px-[26px] desk:py-3.5 desk:text-[17px]"
          >
            Upgrade Plan
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`pointer-events-auto w-full max-w-[720px] rounded-[32px] border-[3px] border-transparent bg-ink px-5 pr-2.5 text-white transition-colors focus-within:border-coral/55 ${SHADOW}`}
        >
          {focused && (
            <p className="pt-3.5 text-[15px] text-white/60">
              Try “Send invoice tomorrow”
            </p>
          )}

          <div className="flex h-[58px] items-center gap-3.5">
            <span className="text-[26px] font-light leading-none opacity-75" aria-hidden="true">
              +
            </span>

            <input
              id="quick-add-input"
              ref={inputRef}
              type="text"
              value={value}
              maxLength={MAX_TITLE}
              placeholder="Add a task"
              aria-label="Add a task"
              autoComplete="off"
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setValue("");
                  inputRef.current?.blur();
                }
              }}
              className="min-w-0 flex-1 bg-transparent text-[19px] text-white outline-none placeholder:text-white/60"
            />

            {value.trim() ? (
              <button
                type="submit"
                disabled={saving}
                className="flex-none whitespace-nowrap rounded-full bg-bg px-5 py-3 text-[15px] font-semibold text-ink disabled:opacity-60 desk:px-6 desk:py-3.5 desk:text-[17px]"
              >
                {saving ? "Adding…" : "Add Task"}
              </button>
            ) : (
              <kbd
                className="mr-2 grid size-8 flex-none place-items-center rounded-lg border border-white/35 font-mono text-sm opacity-80"
                aria-hidden="true"
              >
                N
              </kbd>
            )}
          </div>
        </form>
      )}
    </div>
  );
}