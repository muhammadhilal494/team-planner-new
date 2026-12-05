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
      className="m-auto mb-0 w-full max-w-full rounded-b-none rounded-t-[28px] border-0 bg-surface p-5 pb-[calc(24px+env(safe-area-inset-bottom))] text-ink shadow-[0_30px_80px_rgba(20,19,16,0.3)] backdrop:bg-ink/45 desk:mb-auto desk:w-[min(480px,calc(100%-32px))] desk:rounded-[28px] desk:p-7"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="flex flex-col gap-[18px]">
        <span
          className="self-start rounded-full bg-coral-soft px-3.5 py-1.5 font-mono font-semibold text-coral"
          aria-hidden="true"
        >
          {MAX_TASKS}/{MAX_TASKS}
        </span>
        <h2
          id="upgrade-title"
          className="text-2xl font-semibold tracking-tight"
        >
          You&apos;ve reached the limit
        </h2>
        <p className="leading-relaxed text-muted">
          The free plan allows up to {MAX_TASKS} tasks in your {space} space,
          including finished ones. Delete a task to free up room, or upgrade to
          add more.
        </p>
        <div className="mt-1.5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-line px-6 py-[13px] font-medium desk:flex-none"
          >
            Maybe later
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-ink px-6 py-[13px] font-medium text-white desk:flex-none"
          >
            Upgrade plan
          </button>
        </div>
      </div>
    </dialog>
  );
}