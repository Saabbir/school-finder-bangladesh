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
import { getCurriculumTone, getMediumTone, getSchoolTypeTone } from "@/lib/badgeTones";
import { getVerifiedStars } from "@/lib/rating";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Callout } from "@/components/ui/Callout";
import { Rating } from "@/components/ui/Rating";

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
  const stars = getVerifiedStars(school);

  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);
  const curriculums = school.curriculum_ids
    .map((id) => getCurriculumById(id))
    .filter((c) => c !== undefined);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: dict.home_label, href: `/${locale}` },
          { label: dict.nav.schools, href: `/${locale}/schools` },
          { label: name },
        ]}
      />

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl leading-tight font-black tracking-tight text-foreground sm:text-4xl dark:neon-text">
            {name}
          </h1>
          {area && (
            <p className="mt-2 flex items-center gap-1.5 text-base font-medium text-foreground/60">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {isBn ? area.name_bn : area.name}, {isBn ? "ঢাকা" : "Dhaka"}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {medium && <Badge tone={getMediumTone(school.medium_id)}>{isBn ? medium.name_bn : medium.name}</Badge>}
        {curriculums.map((c) => (
          <Badge key={c!.id} tone={getCurriculumTone(c!.id)}>
            {isBn ? c!.name_bn : c!.name}
          </Badge>
        ))}
        {school.school_type && (
          <Badge tone={getSchoolTypeTone(school.school_type)}>{dict.schoolType[school.school_type]}</Badge>
        )}
      </div>

      <div className="mt-4">
        <Rating value={stars} label={dict.schoolDetail.profileCompleteness} />
      </div>

      {description && (
        <p className="mt-6 text-base leading-relaxed text-foreground/80">{description}</p>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-border-soft bg-surface p-5">
          <h2 className="text-xs font-bold tracking-wider text-brand uppercase">
            {dict.schoolDetail.contact}
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            {school.address && (
              <div>
                <dt className="inline font-semibold text-foreground/50">
                  {dict.schoolDetail.address}:{" "}
                </dt>
                <dd className="inline text-foreground/85">{school.address}</dd>
              </div>
            )}
            {school.phone && (
              <div>
                <dt className="inline font-semibold text-foreground/50">
                  {dict.schoolDetail.phone}:{" "}
                </dt>
                <dd className="inline text-foreground/85">{school.phone}</dd>
              </div>
            )}
            {school.email && (
              <div>
                <dt className="inline font-semibold text-foreground/50">
                  {dict.schoolDetail.email}:{" "}
                </dt>
                <dd className="inline text-foreground/85">{school.email}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className="rounded-2xl border border-border-soft bg-surface p-5">
          <h2 className="text-xs font-bold tracking-wider text-brand uppercase">
            {dict.schoolDetail.links}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={getGoogleMapsUrl(school)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline"
              >
                {dict.schoolDetail.viewOnMap} ↗
              </a>
            </li>
            {school.website && (
              <li>
                <a
                  href={school.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline"
                >
                  {dict.schoolDetail.officialWebsite} ↗
                </a>
              </li>
            )}
            {school.facebook && (
              <li>
                <a
                  href={school.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline"
                >
                  {dict.schoolDetail.facebookPage} ↗
                </a>
              </li>
            )}
          </ul>
        </section>

        {(school.classes.from || school.classes.to) && (
          <section className="rounded-2xl border border-border-soft bg-surface p-5">
            <h2 className="text-xs font-bold tracking-wider text-brand uppercase">
              {dict.schoolDetail.classes}
            </h2>
            <p className="mt-3 text-base font-semibold text-foreground/85">
              {school.classes.from ?? "?"} – {school.classes.to ?? "?"}
            </p>
          </section>
        )}

        {school.facilities.length > 0 && (
          <section className="rounded-2xl border border-border-soft bg-surface p-5">
            <h2 className="text-xs font-bold tracking-wider text-brand uppercase">
              {dict.schoolDetail.facilities}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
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
          <section className="mt-8 rounded-2xl border-2 border-brand/25 bg-brand/5 p-6 dark:bg-brand/10">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5 text-brand"
                aria-hidden="true"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              {dict.schoolDetail.admission}
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              {admissionText.process && (
                <div>
                  <dt className="font-bold text-foreground">{dict.schoolDetail.howToApply}</dt>
                  <dd className="mt-1 leading-relaxed text-foreground/75">
                    {admissionText.process}
                  </dd>
                </div>
              )}
              {admissionText.start_month && (
                <div>
                  <dt className="font-bold text-foreground">{dict.schoolDetail.admissionSeason}</dt>
                  <dd className="mt-1 leading-relaxed text-foreground/75">
                    {admissionText.start_month}
                  </dd>
                </div>
              )}
              {admissionText.age_or_class_requirement && (
                <div>
                  <dt className="font-bold text-foreground">
                    {dict.schoolDetail.ageClassRequirement}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-foreground/75">
                    {admissionText.age_or_class_requirement}
                  </dd>
                </div>
              )}
              {(admissionText.admission_fee ||
                admissionText.tuition_fee ||
                admissionText.other_fees) && (
                <div>
                  <dt className="font-bold text-foreground">{dict.schoolDetail.fees}</dt>
                  <dd className="mt-1 space-y-1 leading-relaxed text-foreground/75">
                    {admissionText.admission_fee && (
                      <p>
                        <span className="font-semibold text-gold">
                          {dict.schoolDetail.admissionFee}:
                        </span>{" "}
                        {admissionText.admission_fee}
                      </p>
                    )}
                    {admissionText.tuition_fee && (
                      <p>
                        <span className="font-semibold text-gold">
                          {dict.schoolDetail.tuitionFee}:
                        </span>{" "}
                        {admissionText.tuition_fee}
                      </p>
                    )}
                    {admissionText.other_fees && (
                      <p>
                        <span className="font-semibold text-gold">
                          {dict.schoolDetail.otherFees}:
                        </span>{" "}
                        {admissionText.other_fees}
                      </p>
                    )}
                  </dd>
                </div>
              )}
            </dl>
            {school.admission.source.length > 0 && (
              <p className="mt-4 text-xs text-foreground/45">
                {dict.schoolDetail.admissionSource}: {school.admission.source.join(", ")}
              </p>
            )}
          </section>
        )}

      <div className="mt-10">
        <Callout tone="info" title={`${dict.schoolDetail.verified} ${school.verified_date}`}>
          <p className="mb-1">{dict.schoolDetail.sources}:</p>
          <ul className="list-inside list-disc space-y-0.5">
            {school.source.map((s) => (
              <li key={s} className="break-all">
                {s}
              </li>
            ))}
          </ul>
        </Callout>
      </div>
    </main>
  );
}
