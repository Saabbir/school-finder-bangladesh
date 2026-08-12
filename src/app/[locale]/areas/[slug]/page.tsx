import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreaBySlug, getAreas, getSchoolsByArea } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  const areas = getAreas();
  return locales.flatMap((locale) => areas.map((area) => ({ locale, slug: area.slug })));
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isBn = locale === "bn";

  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const areaName = isBn ? area.name_bn : area.name;
  const schools = getSchoolsByArea(area.id);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <Link href={`/${locale}`} className="text-sm text-black/60 hover:underline dark:text-white/60">
        {dict.areaPage.backHome}
      </Link>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">
        {dict.areaPage.schoolsIn(areaName)}
      </h1>

      {schools.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} locale={locale as Locale} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-black/60 dark:text-white/60">
          {dict.areaPage.noSchools(areaName)}{" "}
          <Link href={`/${locale}/schools`} className="underline">
            {dict.areaPage.browseAll}
          </Link>
          .
        </p>
      )}
    </main>
  );
}
