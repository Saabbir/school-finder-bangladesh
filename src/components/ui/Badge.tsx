export type BadgeTone = "brand" | "accent" | "gold" | "success" | "warning" | "neutral";

const TONE_CLASSES: Record<BadgeTone, string> = {
  brand: "bg-brand/12 text-brand-strong dark:text-brand ring-1 ring-inset ring-brand/25",
  accent: "bg-accent/12 text-accent ring-1 ring-inset ring-accent/25",
  gold: "bg-gold/15 text-gold ring-1 ring-inset ring-gold/30",
  success: "bg-success/12 text-success ring-1 ring-inset ring-success/25",
  warning: "bg-warning/12 text-warning ring-1 ring-inset ring-warning/25",
  neutral: "bg-foreground/6 text-foreground/70 ring-1 ring-inset ring-foreground/10",
};

const SIZE_CLASSES = {
  sm: "px-3 py-1 text-xs",
  md: "px-4 py-1.5 text-sm",
};

export function Badge({
  children,
  tone = "neutral",
  size = "sm",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold tracking-wide ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}
