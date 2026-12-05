import { ActionError } from "@/hooks/useTasks";

interface Props {
  error: ActionError | null;
  onDismiss: () => void;
}

export default function ActionToast({ error, onDismiss }: Props) {
  if (!error) return null;

  return (
    <div
      className="fixed bottom-24 left-1/2 z-30 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-2xl bg-coral py-3 pl-[18px] pr-3.5 text-white shadow-[0_16px_40px_rgba(217,81,58,0.35)] desk:bottom-[100px]"
      role="alert"
    >
      <span className="text-[15px]">{error.message}</span>
      <button
        type="button"
        onClick={() => {
          onDismiss();
          error.retry();
        }}
        className="rounded-full bg-white px-3 py-[7px] text-sm font-medium text-ink"
      >
        Retry
      </button>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={onDismiss}
        className="px-1.5 text-[22px] leading-none"
      >
        ×
      </button>
    </div>
  );
}