import Link from "next/link";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-soft bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-base font-black text-brand-foreground dark:neon-border">
            S
          </span>
          <span className="dark:neon-text">{dict.siteName}</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href={`/${locale}/schools`}
            className="rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground/75 hover:bg-foreground/5 hover:text-foreground sm:px-3"
          >
            {dict.nav.schools}
          </Link>
          <Link
            href={`/${locale}/guides`}
            className="rounded-lg px-2.5 py-2 text-sm font-semibold text-foreground/75 hover:bg-foreground/5 hover:text-foreground sm:px-3"
          >
            {dict.nav.guides}
          </Link>
          <span className="mx-1 hidden h-6 w-px bg-border-soft sm:block" aria-hidden="true" />
          <LanguageSwitcher locale={locale} locales={locales} />
          <ThemeToggle
            switchToLightLabel={dict.theme.switchToLight}
            switchToDarkLabel={dict.theme.switchToDark}
          />
        </nav>
      </div>
    </header>
  );
}
