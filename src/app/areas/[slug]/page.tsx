import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreaBySlug, getAreas, getSchoolsByArea } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";

export function generateStaticParams() {
  return getAreas().map((area) => ({ slug: area.slug }));
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const schools = getSchoolsByArea(area.id);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <Link href="/" className="text-sm text-black/60 hover:underline dark:text-white/60">
        ← Back home
      </Link>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">Schools in {area.name}</h1>

      {schools.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-black/60 dark:text-white/60">
          No schools listed in {area.name} yet.{" "}
          <Link href="/schools" className="underline">
            Browse all schools
          </Link>
          .
        </p>
      )}
    </main>
  );
}
