export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-navy"
      aria-busy="true"
    >
      <div className="relative h-16 w-16">
        <span className="absolute inset-0 animate-spin-slow rounded-full border border-accent/30 border-t-accent" />
        <span className="absolute inset-3 flex items-center justify-center font-display text-lg font-semibold text-accent">
          TS
        </span>
      </div>
    </div>
  );
}
