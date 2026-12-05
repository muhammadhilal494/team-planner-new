"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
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

  return (
    <dialog
      ref={ref}
      aria-labelledby="settings-title"
      className="m-auto mb-0 w-full max-w-full rounded-b-none rounded-t-[28px] border-0 bg-surface p-5 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 desk:mb-auto desk:w-[min(480px,calc(100%-32px))] desk:rounded-[28px] desk:p-7"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <h2 id="settings-title" className="text-[28px] font-semibold tracking-tight">
          Settings
        </h2>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-line py-4">
          <label htmlFor="settings-name" className="text-muted">
            Name
          </label>
          <input
            id="settings-name"
            type="text"
            value={value}
            maxLength={MAX_NAME}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            className="w-full max-w-[220px] rounded-xl bg-chip px-4 py-3 text-base"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          <div>
            <p className="font-medium">Free Plan</p>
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
            className="rounded-full border border-line px-5 py-3 font-semibold"
          >
            Upgrade Plan
          </button>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-ink px-8 py-3.5 font-semibold text-white"
          >
            Done
          </button>
        </div>
      </form>
    </dialog>
  );
}