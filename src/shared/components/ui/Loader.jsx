export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-border" />
        <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-t-primary animate-spin" />
      </div>
      <p className="text-sm text-text-muted animate-pulse">Loading books…</p>
    </div>
  );
}