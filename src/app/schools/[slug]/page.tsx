import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAreaById,
  getCurriculumById,
  getMediumById,
  getSchoolBySlug,
  getSchools,
} from "@/lib/data";
import { getGoogleMapsUrl } from "@/lib/filters";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return getSchools().map((school) => ({ slug: school.slug }));
}

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);
  const curriculums = school.curriculum_ids
    .map((id) => getCurriculumById(id))
    .filter((c) => c !== undefined);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <Link href="/schools" className="text-sm text-black/60 hover:underline dark:text-white/60">
        ← Back to all schools
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{school.name}</h1>
          {area && <p className="mt-1 text-black/60 dark:text-white/60">{area.name}, Dhaka</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {medium && <Badge>{medium.name}</Badge>}
        {curriculums.map((c) => (
          <Badge key={c!.id}>{c!.name}</Badge>
        ))}
        {school.school_type && <Badge>{school.school_type}</Badge>}
      </div>

      {school.description && (
        <p className="mt-6 text-sm leading-relaxed text-black/80 dark:text-white/80">
          {school.description}
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">Contact</h2>
          <dl className="mt-2 space-y-1.5 text-sm">
            {school.address && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">Address: </dt>
                <dd className="inline">{school.address}</dd>
              </div>
            )}
            {school.phone && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">Phone: </dt>
                <dd className="inline">{school.phone}</dd>
              </div>
            )}
            {school.email && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">Email: </dt>
                <dd className="inline">{school.email}</dd>
              </div>
            )}
          </dl>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">Links</h2>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li>
              <a
                href={getGoogleMapsUrl(school)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                View on Google Maps
              </a>
            </li>
            {school.website && (
              <li>
                <a
                  href={school.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Official website
                </a>
              </li>
            )}
            {school.facebook && (
              <li>
                <a
                  href={school.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook page
                </a>
              </li>
            )}
          </ul>
        </section>

        {(school.classes.from || school.classes.to) && (
          <section>
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">Classes</h2>
            <p className="mt-2 text-sm">
              {school.classes.from ?? "?"} – {school.classes.to ?? "?"}
            </p>
          </section>
        )}

        {school.facilities.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">Facilities</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {school.facilities.map((f) => (
                <Badge key={f}>{f}</Badge>
              ))}
            </div>
          </section>
        )}
      </div>

      {school.admission &&
        (school.admission.process ||
          school.admission.start_month ||
          school.admission.age_or_class_requirement ||
          school.admission.admission_fee ||
          school.admission.tuition_fee ||
          school.admission.other_fees) && (
          <section className="mt-8 rounded-lg border border-black/10 p-5 dark:border-white/10">
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">Admission</h2>
            <dl className="mt-3 space-y-3 text-sm">
              {school.admission.process && (
                <div>
                  <dt className="font-medium">How to apply</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {school.admission.process}
                  </dd>
                </div>
              )}
              {school.admission.start_month && (
                <div>
                  <dt className="font-medium">Admission season</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {school.admission.start_month}
                  </dd>
                </div>
              )}
              {school.admission.age_or_class_requirement && (
                <div>
                  <dt className="font-medium">Age / class requirement</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {school.admission.age_or_class_requirement}
                  </dd>
                </div>
              )}
              {(school.admission.admission_fee ||
                school.admission.tuition_fee ||
                school.admission.other_fees) && (
                <div>
                  <dt className="font-medium">Fees</dt>
                  <dd className="mt-0.5 space-y-0.5 text-black/70 dark:text-white/70">
                    {school.admission.admission_fee && (
                      <p>Admission fee: {school.admission.admission_fee}</p>
                    )}
                    {school.admission.tuition_fee && (
                      <p>Tuition fee: {school.admission.tuition_fee}</p>
                    )}
                    {school.admission.other_fees && (
                      <p>Other fees: {school.admission.other_fees}</p>
                    )}
                  </dd>
                </div>
              )}
            </dl>
            {school.admission.source.length > 0 && (
              <p className="mt-3 text-xs text-black/40 dark:text-white/40">
                Admission info verified from: {school.admission.source.join(", ")}
              </p>
            )}
          </section>
        )}

      <div className="mt-10 border-t border-black/10 pt-4 text-xs text-black/40 dark:border-white/10 dark:text-white/40">
        <p>Verified {school.verified_date}. Sources:</p>
        <ul className="mt-1 list-inside list-disc">
          {school.source.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
