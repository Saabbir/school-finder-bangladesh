import { Suspense } from "react";
import { getAreas, getCurriculums, getMediums, getSchools } from "@/lib/data";
import { SchoolsExplorer } from "@/components/SchoolsExplorer";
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
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">{dict.schoolsPage.title}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">{dict.schoolsPage.subtitle}</p>

      <div className="mt-6">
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
