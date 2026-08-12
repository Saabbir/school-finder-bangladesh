"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

const LABELS: Record<Locale, string> = {
  en: "EN",
  bn: "বাংলা",
};

function withLocale(pathname: string, locale: Locale): string {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/") || `/${locale}`;
}

export function LanguageSwitcher({ locale, locales }: { locale: Locale; locales: Locale[] }) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1.5 text-sm">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-foreground/25">|</span>}
          {l === locale ? (
            <span className="font-bold text-brand">{LABELS[l]}</span>
          ) : (
            <Link
              href={withLocale(pathname, l)}
              className="font-semibold text-foreground/55 hover:text-brand hover:underline"
            >
              {LABELS[l]}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
