import Link from "next/link";
import type { School } from "@/types/school";
import { getAreaById, getCurriculumById, getMediumById } from "@/lib/data";
import { getGoogleMapsUrl } from "@/lib/filters";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Badge } from "./ui/Badge";

export function SchoolCard({ school, locale }: { school: School; locale: Locale }) {
  const dict = getDictionary(locale);
  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);
  const name = locale === "bn" ? school.name_bn : school.name;
  const areaName = area ? (locale === "bn" ? area.name_bn : area.name) : null;
  const mediumName = medium ? (locale === "bn" ? medium.name_bn : medium.name) : null;

  return (
    <div className="flex flex-col justify-between rounded-lg border border-black/10 p-5 transition hover:border-black/30 dark:border-white/10 dark:hover:border-white/30">
      <div>
        <h3 className="text-base font-semibold">
          <Link href={`/${locale}/schools/${school.slug}`} className="hover:underline">
            {name}
          </Link>
        </h3>
        {areaName && <p className="mt-1 text-sm text-black/60 dark:text-white/60">{areaName}</p>}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {mediumName && <Badge>{mediumName}</Badge>}
          {school.curriculum_ids.map((id) => {
            const curriculum = getCurriculumById(id);
            if (!curriculum) return null;
            return (
              <Badge key={id}>{locale === "bn" ? curriculum.name_bn : curriculum.name}</Badge>
            );
          })}
          {school.school_type && <Badge>{dict.schoolType[school.school_type]}</Badge>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <Link href={`/${locale}/schools/${school.slug}`} className="font-medium hover:underline">
          {dict.schoolCard.viewDetails}
        </Link>
        <a
          href={getGoogleMapsUrl(school)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-black/60 hover:underline dark:text-white/60"
        >
          {dict.schoolCard.map}
        </a>
        {school.website && (
          <a
            href={school.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/60 hover:underline dark:text-white/60"
          >
            {dict.schoolCard.website}
          </a>
        )}
        {school.facebook && (
          <a
            href={school.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/60 hover:underline dark:text-white/60"
          >
            {dict.schoolCard.facebook}
          </a>
        )}
      </div>
    </div>
  );
}
