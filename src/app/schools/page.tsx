import { Suspense } from "react";
import { getAreas, getCurriculums, getMediums, getSchools } from "@/lib/data";
import { SchoolsExplorer } from "@/components/SchoolsExplorer";

export const metadata = {
  title: "Browse Schools — School Finder Bangladesh",
};

export default function SchoolsPage() {
  const schools = getSchools();
  const areas = getAreas();
  const mediums = getMediums();
  const curriculums = getCurriculums();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Browse Schools</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        Filter by area, medium, curriculum, and school type.
      </p>

      <div className="mt-6">
        <Suspense fallback={null}>
          <SchoolsExplorer
            schools={schools}
            areas={areas}
            mediums={mediums}
            curriculums={curriculums}
          />
        </Suspense>
      </div>
    </main>
  );
}
