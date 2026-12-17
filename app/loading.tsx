// Shown at once while the next page loads, so a click never looks ignored.
export default function Loading() {
  return (
    <div role="status" className="flex min-h-[70vh] items-center justify-center">
      <span className="size-12 animate-spin rounded-full border-2 border-sky-500/20 border-t-sky-400" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
