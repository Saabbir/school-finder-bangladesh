import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreas, getMediums, getSchools } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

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
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <section className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {dict.home.heroTitle}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-black/60 dark:text-white/60">
          {dict.home.heroSubtitle}
        </p>
        <form action={`/${locale}/schools`} className="mx-auto mt-6 flex max-w-md gap-2">
          <input
            type="text"
            name="q"
            placeholder={dict.home.searchPlaceholder}
            className="flex-1 rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40"
          />
          <button
            type="submit"
            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-black"
          >
            {dict.home.searchButton}
          </button>
        </form>
      </section>

      <section className="mt-16">
        <h2 className="text-lg font-semibold">{dict.home.browseByArea}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {areas.map((area) => (
            <Link
              key={area.id}
              href={`/${locale}/areas/${area.slug}`}
              className="rounded-full border border-black/15 px-3.5 py-1.5 text-sm hover:border-black/40 dark:border-white/15 dark:hover:border-white/40"
            >
              {isBn ? area.name_bn : area.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">{dict.home.browseByMedium}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {mediums.map((medium) => (
            <Link
              key={medium.id}
              href={`/${locale}/schools?medium=${medium.id}`}
              className="rounded-full border border-black/15 px-3.5 py-1.5 text-sm hover:border-black/40 dark:border-white/15 dark:hover:border-white/40"
            >
              {isBn ? medium.name_bn : medium.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{dict.home.popularSchools}</h2>
          <Link href={`/${locale}/schools`} className="text-sm hover:underline">
            {dict.home.viewAll}
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((school) => (
            <SchoolCard key={school.id} school={school} locale={locale as Locale} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">{dict.home.educationGuides}</h2>
        <p className="mt-2 text-sm text-black/60 dark:text-white/60">{dict.home.guidesTeaser}</p>
        <Link
          href={`/${locale}/guides`}
          className="mt-2 inline-block text-sm font-medium hover:underline"
        >
          {dict.home.guidesLink}
        </Link>
      </section>
    </main>
  );
}
