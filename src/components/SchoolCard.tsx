import Link from "next/link";
import type { School } from "@/types/school";
import { getAreaById, getCurriculumById, getMediumById } from "@/lib/data";
import { getGoogleMapsUrl } from "@/lib/filters";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getCurriculumTone, getMediumTone, getSchoolTypeTone } from "@/lib/badgeTones";
import { getVerifiedStars } from "@/lib/rating";
import { Badge } from "./ui/Badge";
import { Rating } from "./ui/Rating";

export function SchoolCard({ school, locale }: { school: School; locale: Locale }) {
  const dict = getDictionary(locale);
  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);
  const name = locale === "bn" ? school.name_bn : school.name;
  const areaName = area ? (locale === "bn" ? area.name_bn : area.name) : null;
  const mediumName = medium ? (locale === "bn" ? medium.name_bn : medium.name) : null;
  const stars = getVerifiedStars(school);

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg dark:hover:neon-border">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg leading-snug font-bold text-foreground">
            <Link href={`/${locale}/schools/${school.slug}`} className="hover:text-brand">
              {name}
            </Link>
          </h3>
        </div>
        {areaName && (
          <p className="mt-1 flex items-center gap-1 text-sm font-medium text-foreground/55">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {areaName}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {mediumName && <Badge tone={getMediumTone(school.medium_id)}>{mediumName}</Badge>}
          {school.curriculum_ids.map((id) => {
            const curriculum = getCurriculumById(id);
            if (!curriculum) return null;
            return (
              <Badge key={id} tone={getCurriculumTone(id)}>
                {locale === "bn" ? curriculum.name_bn : curriculum.name}
              </Badge>
            );
          })}
          {school.school_type && (
            <Badge tone={getSchoolTypeTone(school.school_type)}>
              {dict.schoolType[school.school_type]}
            </Badge>
          )}
        </div>

        <div className="mt-3">
          <Rating value={stars} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border-soft pt-3 text-sm">
        <Link
          href={`/${locale}/schools/${school.slug}`}
          className="font-bold text-brand hover:underline"
        >
          {dict.schoolCard.viewDetails}
        </Link>
        <a
          href={getGoogleMapsUrl(school)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground/55 hover:text-accent"
        >
          {dict.schoolCard.map}
        </a>
        {school.website && (
          <a
            href={school.website}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/55 hover:text-accent"
          >
            {dict.schoolCard.website}
          </a>
        )}
        {school.facebook && (
          <a
            href={school.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/55 hover:text-accent"
          >
            {dict.schoolCard.facebook}
          </a>
        )}
      </div>
    </div>
  );
}
