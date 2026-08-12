import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreas, getMediums, getSchools } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getMediumTone } from "@/lib/badgeTones";
import { Badge } from "@/components/ui/Badge";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isBn = locale === "bn";

  const schools = getSchools();
  const areas = getAreas();
  const mediums = getMediums();
  const popular = schools.slice(0, 3);

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-border-soft bg-surface-muted/50">
        <div className="pointer-events-none absolute inset-0 -z-10 hidden dark:block">
          <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute top-10 right-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl leading-tight font-black tracking-tight text-foreground sm:text-5xl md:text-6xl dark:neon-text">
            {dict.home.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground/65">
            {dict.home.heroSubtitle}
          </p>
          <form
            action={`/${locale}/schools`}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="text"
              name="q"
              placeholder={dict.home.searchPlaceholder}
              className="flex-1 rounded-xl border-2 border-border-soft bg-surface px-4 py-3 text-base outline-none focus:border-brand dark:focus:neon-border"
            />
            <button
              type="submit"
              className="rounded-xl bg-brand px-6 py-3 text-base font-bold text-brand-foreground shadow-md transition hover:opacity-90 dark:neon-border"
            >
              {dict.home.searchButton}
            </button>
          </form>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
            {dict.home.browseByArea}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/${locale}/areas/${area.slug}`}
                className="rounded-full border-2 border-border-soft bg-surface px-4 py-2 text-sm font-bold text-foreground/80 transition hover:border-brand hover:text-brand dark:hover:neon-border"
              >
                {isBn ? area.name_bn : area.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
            {dict.home.browseByMedium}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {mediums.map((medium) => (
              <Link
                key={medium.id}
                href={`/${locale}/schools?medium=${medium.id}`}
                className="transition hover:-translate-y-0.5"
              >
                <Badge tone={getMediumTone(medium.id)} size="md">
                  {isBn ? medium.name_bn : medium.name}
                </Badge>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
              {dict.home.popularSchools}
            </h2>
            <Link
              href={`/${locale}/schools`}
              className="text-sm font-bold text-brand hover:underline"
            >
              {dict.home.viewAll} →
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((school) => (
              <SchoolCard key={school.id} school={school} locale={locale as Locale} />
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="rounded-2xl border-2 border-brand/25 bg-brand/5 p-6 sm:p-8 dark:bg-brand/10">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
              {dict.home.educationGuides}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-foreground/70">{dict.home.guidesTeaser}</p>
            <Link
              href={`/${locale}/guides`}
              className="mt-4 inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground hover:opacity-90 dark:neon-border"
            >
              {dict.home.guidesLink}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
