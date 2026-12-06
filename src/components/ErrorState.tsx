interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div
      className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 rounded-[24px] border border-dashed border-coral/70 bg-coral-soft px-6 py-12 text-center shadow-[0_12px_32px_rgba(217,81,58,0.10)] desk:mt-12 desk:py-14"
      role="alert"
    >
      <div
        className="grid size-14 place-items-center rounded-full bg-coral text-2xl font-semibold text-white shadow-[0_8px_20px_rgba(217,81,58,0.35)]"
        aria-hidden="true"
      >
        !
      </div>
      <h2 className="text-[22px] font-semibold tracking-tight desk:text-2xl">
        Couldn&apos;t load your tasks
      </h2>
      <p className="mb-2 max-w-[380px] text-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-12 rounded-full bg-ink px-8 font-semibold text-white shadow-[0_10px_24px_rgba(20,19,16,0.25)] transition-transform active:scale-95"
      >
        Try again
      </button>
    </div>
  );
}