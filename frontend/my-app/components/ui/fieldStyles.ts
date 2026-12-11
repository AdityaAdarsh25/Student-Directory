export function fieldStyles(hasError: boolean) {
  return [
    "w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink transition placeholder:text-muted/60",
    "focus:outline-none focus:ring-4",
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-line focus:border-primary focus:ring-primary/15",
  ].join(" ");
}