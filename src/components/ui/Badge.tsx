export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/5 px-2.5 py-0.5 text-xs font-medium text-black/70 dark:bg-white/10 dark:text-white/70">
      {children}
    </span>
  );
}
