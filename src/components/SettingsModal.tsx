"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";
import { MAX_TASKS } from "@/lib/types";

interface Props {
  open: boolean;
  name: string;
  count: number;
  onSave: (name: string) => void;
  onUpgrade: () => void;
  onClose: () => void;
}

export const MAX_NAME = 14; // keeps the one-line title from overflowing

export default function SettingsModal({
  open,
  name,
  count,
  onSave,
  onUpgrade,
  onClose,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const keyboard = useKeyboardOffset();
  const [value, setValue] = useState(name);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open) setValue(name);
  }, [open, name]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSave(trimmed);
    onClose();
  }

  const initial = (value.trim() || name).charAt(0).toUpperCase();
  const full = count >= MAX_TASKS;

  return (
    <dialog
      ref={ref}
      style={{ marginBottom: keyboard || undefined }}
      aria-labelledby="settings-title"
      className="m-auto mb-0 max-h-[100dvh] w-full max-w-full overflow-y-auto overscroll-contain rounded-b-none rounded-t-[32px] border-0 bg-surface p-6 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px] desk:mb-auto desk:w-[min(480px,calc(100%-32px))] desk:rounded-[28px] desk:p-8"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {/* Grab handle (mobile only) */}
      <div
        className="mx-auto -mt-2 mb-4 h-1.5 w-10 rounded-full bg-line desk:hidden"
        aria-hidden="true"
      />

      <form className="flex flex-col" onSubmit={handleSubmit}>
        <div className="flex items-center gap-4">
          <div
            className="grid size-14 flex-none place-items-center rounded-full bg-ink text-xl font-semibold text-white shadow-[0_8px_20px_rgba(20,19,16,0.25)]"
            aria-hidden="true"
          >
            {initial}
          </div>
          <h2
            id="settings-title"
            className="text-[28px] font-semibold tracking-tight"
          >
            Settings
          </h2>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
          <label htmlFor="settings-name" className="text-sm font-medium text-muted">
            Your name
          </label>
          <input
            id="settings-name"
            type="text"
            value={value}
            maxLength={MAX_NAME}
            autoComplete="off"
            onChange={(e) => setValue(e.target.value)}
            className="min-h-12 w-full rounded-2xl bg-chip px-4 text-base outline-none ring-coral/0 transition-shadow focus:ring-2 focus:ring-coral/60"
          />
          <p className="text-right text-xs text-muted">
            {value.length}/{MAX_NAME}
          </p>
        </div>

        <div className="mt-3 rounded-2xl border border-line bg-bg/60 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-semibold">Free Plan</p>
              <p className="text-sm text-muted">
                {count} of {MAX_TASKS} tasks used
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onUpgrade();
              }}
              className="min-h-11 flex-none rounded-full border border-line bg-surface px-5 font-semibold transition-colors hover:border-ink active:scale-95"
            >
              Upgrade Plan
            </button>
          </div>

          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: MAX_TASKS }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < count ? (full ? "bg-coral" : "bg-ink") : "bg-line"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 min-h-12 w-full rounded-2xl bg-ink px-8 text-[17px] font-semibold text-white transition-transform active:scale-[0.98] desk:ml-auto desk:w-auto"
        >
          Done
        </button>
      </form>
    </dialog>
  );
}