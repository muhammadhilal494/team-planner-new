import { ActionError } from "@/hooks/useTasks";

interface Props {
  error: ActionError | null;
  onDismiss: () => void;
}

export default function ActionToast({ error, onDismiss }: Props) {
  if (!error) return null;

  return (
    <div
      className="fixed bottom-[calc(104px+env(safe-area-inset-bottom))] left-1/2 z-30 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-2xl bg-coral py-2.5 pl-[18px] pr-2 text-white shadow-[0_16px_40px_rgba(217,81,58,0.35)] desk:bottom-[112px]"
      role="alert"
    >
      <span className="min-w-0 text-[15px] leading-snug">{error.message}</span>
      <button
        type="button"
        onClick={() => {
          onDismiss();
          error.retry();
        }}
        className="min-h-9 flex-none rounded-full bg-white px-4 text-sm font-semibold text-ink active:scale-95"
      >
        Retry
      </button>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={onDismiss}
        className="grid size-9 flex-none place-items-center text-[22px] leading-none"
      >
        ×
      </button>
    </div>
  );
}