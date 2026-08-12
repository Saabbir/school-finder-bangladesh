import Link from "next/link";
import { getAreas } from "@/lib/data";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const isBn = locale === "bn";
  const popularAreas = getAreas().slice(0, 6);

  return (
    <footer className="mt-auto w-full border-t border-border-soft bg-surface">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-foreground">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-sm font-black text-brand-foreground">
              S
            </span>
            {dict.siteName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/60">
            {dict.footer.disclaimer}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-wider text-foreground/40 uppercase">
            {isBn ? "লিংক" : "Links"}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href={`/${locale}/schools`} className="font-medium text-foreground/75 hover:text-brand">
                {dict.nav.schools}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/guides`} className="font-medium text-foreground/75 hover:text-brand">
                {dict.nav.guides}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-wider text-foreground/40 uppercase">
            {isBn ? "জনপ্রিয় এলাকা" : "Popular areas"}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {popularAreas.map((area) => (
              <li key={area.id}>
                <Link
                  href={`/${locale}/areas/${area.slug}`}
                  className="rounded-full bg-foreground/5 px-3 py-1 font-medium text-foreground/70 hover:bg-brand/10 hover:text-brand"
                >
                  {isBn ? area.name_bn : area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 text-xs text-foreground/40 sm:px-6 lg:px-8">
          {dict.siteName} — {isBn ? "একটি স্বাধীন প্রকল্প" : "an independent project"}
        </div>
      </div>
    </footer>
  );
}
