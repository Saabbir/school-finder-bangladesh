import { getDictionary, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="mt-auto border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-black/60 dark:text-white/60">
        <p>{dict.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
