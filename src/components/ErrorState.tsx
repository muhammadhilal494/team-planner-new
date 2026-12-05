interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div
      className="mt-12 flex flex-col items-center gap-3 rounded-[20px] border border-dashed border-coral bg-coral-soft px-6 py-14 text-center"
      role="alert"
    >
      <div
        className="grid size-[52px] place-items-center rounded-full bg-coral text-[22px] font-semibold text-white"
        aria-hidden="true"
      >
        !
      </div>
      <h2 className="text-[22px] font-semibold">Couldn&apos;t load your tasks</h2>
      <p className="mb-2 max-w-[380px] text-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-full bg-ink px-6 py-[13px] font-medium text-white"
      >
        Try again
      </button>
    </div>
  );
}