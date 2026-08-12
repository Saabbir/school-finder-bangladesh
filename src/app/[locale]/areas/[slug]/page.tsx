import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreaBySlug, getAreas, getSchoolsByArea } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: dict.home_label, href: `/${locale}` },
          { label: areaName },
        ]}
      />
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl dark:neon-text">
        {dict.areaPage.schoolsIn(areaName)}
      </h1>

      {schools.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} locale={locale as Locale} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-base text-foreground/60">
          {dict.areaPage.noSchools(areaName)}{" "}
          <Link href={`/${locale}/schools`} className="font-bold text-brand hover:underline">
            {dict.areaPage.browseAll}
          </Link>
          .
        </p>
      )}
    </main>
  );
}
