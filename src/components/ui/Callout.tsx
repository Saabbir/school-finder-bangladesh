import type { ReactNode } from "react";

type CalloutTone = "info" | "warning" | "danger" | "success";

const TONE_STYLES: Record<CalloutTone, { border: string; bg: string; icon: string; iconBg: string }> = {
  info: {
    border: "border-brand/30",
    bg: "bg-brand/5 dark:bg-brand/10",
    icon: "text-brand",
    iconBg: "bg-brand/15",
  },
  warning: {
    border: "border-warning/40",
    bg: "bg-warning/5 dark:bg-warning/10",
    icon: "text-warning",
    iconBg: "bg-warning/15",
  },
  danger: {
    border: "border-danger/40",
    bg: "bg-danger/5 dark:bg-danger/10",
    icon: "text-danger",
    iconBg: "bg-danger/15",
  },
  success: {
    border: "border-success/40",
    bg: "bg-success/5 dark:bg-success/10",
    icon: "text-success",
    iconBg: "bg-success/15",
  },
};

const ICONS: Record<CalloutTone, ReactNode> = {
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
};

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}) {
  const styles = TONE_STYLES[tone];

  return (
    <div className={`flex gap-3 rounded-xl border ${styles.border} ${styles.bg} p-4`}>
      <span
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${styles.iconBg} ${styles.icon}`}
        aria-hidden="true"
      >
        {ICONS[tone]}
      </span>
      <div className="text-sm leading-relaxed">
        {title && <p className="mb-1 font-semibold text-foreground">{title}</p>}
        <div className="text-foreground/80">{children}</div>
      </div>
    </div>
  );
}
