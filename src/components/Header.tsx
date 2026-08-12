import Link from "next/link";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href={`/${locale}`} className="text-lg font-semibold tracking-tight">
          {dict.siteName}
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href={`/${locale}/schools`} className="hover:underline">
            {dict.nav.schools}
          </Link>
          <Link href={`/${locale}/guides`} className="hover:underline">
            {dict.nav.guides}
          </Link>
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
