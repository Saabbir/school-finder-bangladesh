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
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  const schools = getSchools();
  return locales.flatMap((locale) =>
    schools.map((school) => ({ locale, slug: school.slug }))
  );
}

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const isBn = locale === "bn";
  const name = isBn ? school.name_bn : school.name;
  const description = isBn ? school.description_bn : school.description;
  const admissionText = isBn ? school.admission_bn : school.admission;

  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);
  const curriculums = school.curriculum_ids
    .map((id) => getCurriculumById(id))
    .filter((c) => c !== undefined);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <Link
        href={`/${locale}/schools`}
        className="text-sm text-black/60 hover:underline dark:text-white/60"
      >
        {dict.schoolDetail.backToAll}
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
          {area && (
            <p className="mt-1 text-black/60 dark:text-white/60">
              {isBn ? area.name_bn : area.name}, {isBn ? "ঢাকা" : "Dhaka"}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {medium && <Badge>{isBn ? medium.name_bn : medium.name}</Badge>}
        {curriculums.map((c) => (
          <Badge key={c!.id}>{isBn ? c!.name_bn : c!.name}</Badge>
        ))}
        {school.school_type && <Badge>{dict.schoolType[school.school_type]}</Badge>}
      </div>

      {description && (
        <p className="mt-6 text-sm leading-relaxed text-black/80 dark:text-white/80">
          {description}
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">
            {dict.schoolDetail.contact}
          </h2>
          <dl className="mt-2 space-y-1.5 text-sm">
            {school.address && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">
                  {dict.schoolDetail.address}:{" "}
                </dt>
                <dd className="inline">{school.address}</dd>
              </div>
            )}
            {school.phone && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">
                  {dict.schoolDetail.phone}:{" "}
                </dt>
                <dd className="inline">{school.phone}</dd>
              </div>
            )}
            {school.email && (
              <div>
                <dt className="inline text-black/50 dark:text-white/50">
                  {dict.schoolDetail.email}:{" "}
                </dt>
                <dd className="inline">{school.email}</dd>
              </div>
            )}
          </dl>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">
            {dict.schoolDetail.links}
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li>
              <a
                href={getGoogleMapsUrl(school)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {dict.schoolDetail.viewOnMap}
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
                  {dict.schoolDetail.officialWebsite}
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
                  {dict.schoolDetail.facebookPage}
                </a>
              </li>
            )}
          </ul>
        </section>

        {(school.classes.from || school.classes.to) && (
          <section>
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">
              {dict.schoolDetail.classes}
            </h2>
            <p className="mt-2 text-sm">
              {school.classes.from ?? "?"} – {school.classes.to ?? "?"}
            </p>
          </section>
        )}

        {school.facilities.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">
              {dict.schoolDetail.facilities}
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {school.facilities.map((f) => (
                <Badge key={f}>{f}</Badge>
              ))}
            </div>
          </section>
        )}
      </div>

      {school.admission &&
        admissionText &&
        (admissionText.process ||
          admissionText.start_month ||
          admissionText.age_or_class_requirement ||
          admissionText.admission_fee ||
          admissionText.tuition_fee ||
          admissionText.other_fees) && (
          <section className="mt-8 rounded-lg border border-black/10 p-5 dark:border-white/10">
            <h2 className="text-sm font-semibold text-black/60 dark:text-white/60">
              {dict.schoolDetail.admission}
            </h2>
            <dl className="mt-3 space-y-3 text-sm">
              {admissionText.process && (
                <div>
                  <dt className="font-medium">{dict.schoolDetail.howToApply}</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {admissionText.process}
                  </dd>
                </div>
              )}
              {admissionText.start_month && (
                <div>
                  <dt className="font-medium">{dict.schoolDetail.admissionSeason}</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {admissionText.start_month}
                  </dd>
                </div>
              )}
              {admissionText.age_or_class_requirement && (
                <div>
                  <dt className="font-medium">{dict.schoolDetail.ageClassRequirement}</dt>
                  <dd className="mt-0.5 text-black/70 dark:text-white/70">
                    {admissionText.age_or_class_requirement}
                  </dd>
                </div>
              )}
              {(admissionText.admission_fee ||
                admissionText.tuition_fee ||
                admissionText.other_fees) && (
                <div>
                  <dt className="font-medium">{dict.schoolDetail.fees}</dt>
                  <dd className="mt-0.5 space-y-0.5 text-black/70 dark:text-white/70">
                    {admissionText.admission_fee && (
                      <p>
                        {dict.schoolDetail.admissionFee}: {admissionText.admission_fee}
                      </p>
                    )}
                    {admissionText.tuition_fee && (
                      <p>
                        {dict.schoolDetail.tuitionFee}: {admissionText.tuition_fee}
                      </p>
                    )}
                    {admissionText.other_fees && (
                      <p>
                        {dict.schoolDetail.otherFees}: {admissionText.other_fees}
                      </p>
                    )}
                  </dd>
                </div>
              )}
            </dl>
            {school.admission.source.length > 0 && (
              <p className="mt-3 text-xs text-black/40 dark:text-white/40">
                {dict.schoolDetail.admissionSource}: {school.admission.source.join(", ")}
              </p>
            )}
          </section>
        )}

      <div className="mt-10 border-t border-black/10 pt-4 text-xs text-black/40 dark:border-white/10 dark:text-white/40">
        <p>
          {dict.schoolDetail.verified} {school.verified_date}. {dict.schoolDetail.sources}:
        </p>
        <ul className="mt-1 list-inside list-disc">
          {school.source.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
