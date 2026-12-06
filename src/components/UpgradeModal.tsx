"use client";

import { useEffect, useRef } from "react";
import { MAX_TASKS, Space } from "@/lib/types";

interface Props {
  open: boolean;
  space: Space;
  onClose: () => void;
}

export default function UpgradeModal({ open, space, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="upgrade-title"
      className="m-auto mb-0 w-full max-w-full overscroll-contain rounded-b-none rounded-t-[32px] border-0 bg-surface p-6 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px] desk:mb-auto desk:w-[min(480px,calc(100%-32px))] desk:rounded-[28px] desk:p-8"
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

      <div className="flex flex-col gap-4">
        <span
          className="self-start rounded-full bg-coral-soft px-4 py-1.5 font-mono text-lg font-semibold text-coral shadow-[0_6px_18px_rgba(217,81,58,0.18)]"
          aria-hidden="true"
        >
          {MAX_TASKS}/{MAX_TASKS}
        </span>

        <h2
          id="upgrade-title"
          className="text-[28px] font-semibold leading-tight tracking-tight"
        >
          You&apos;ve reached the limit
        </h2>

        <p className="leading-relaxed text-muted">
          The free plan allows up to {MAX_TASKS} tasks in your {space} space,
          including finished ones. Delete a task to free up room, or upgrade to
          add more.
        </p>

        <div className="mt-2 flex flex-col-reverse gap-2.5 desk:flex-row desk:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 rounded-full border border-line px-6 font-medium transition-colors hover:border-ink active:scale-[0.98]"
          >
            Maybe later
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 rounded-full bg-ink px-6 font-semibold text-white shadow-[0_10px_24px_rgba(20,19,16,0.25)] transition-transform active:scale-[0.98]"
          >
            Upgrade plan
          </button>
        </div>
      </div>
    </dialog>
  );
}