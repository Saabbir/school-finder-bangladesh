import { Suspense } from "react";
import { getAreas, getCurriculums, getMediums, getSchools } from "@/lib/data";
import { SchoolsExplorer } from "@/components/SchoolsExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const title =
    locale === "bn" ? "স্কুল খুঁজুন — স্কুল ফাইন্ডার বাংলাদেশ" : "Browse Schools — School Finder Bangladesh";
  return { title };
}

export default async function SchoolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);
  const schools = getSchools();
  const areas = getAreas();
  const mediums = getMediums();
  const curriculums = getCurriculums();

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: dict.home_label, href: `/${locale}` }, { label: dict.schoolsPage.title }]} />
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl dark:neon-text">
        {dict.schoolsPage.title}
      </h1>
      <p className="mt-2 text-base text-foreground/60">{dict.schoolsPage.subtitle}</p>

      <div className="mt-8">
        <Suspense fallback={null}>
          <SchoolsExplorer
            schools={schools}
            areas={areas}
            mediums={mediums}
            curriculums={curriculums}
            locale={locale as Locale}
          />
        </Suspense>
      </div>
    </main>
  );
}
