export function Rating({
  value,
  max = 5,
  label,
}: {
  value: number;
  max?: number;
  label?: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`${value} / ${max}${label ? ` — ${label}` : ""}`}
      >
        {Array.from({ length: max }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className={`h-4 w-4 fill-current ${i < value ? "text-gold" : "text-foreground/15"}`}
            aria-hidden="true"
          >
            <path d="M12 2.5l2.98 6.04 6.67.97-4.83 4.7 1.14 6.64L12 17.77l-5.96 3.08 1.14-6.64-4.83-4.7 6.67-.97L12 2.5z" />
          </svg>
        ))}
      </div>
      {label && <span className="text-xs text-foreground/55">{label}</span>}
    </div>
  );
}
