import Link from "next/link";
import type { School } from "@/types/school";
import { getAreaById, getCurriculumById, getMediumById } from "@/lib/data";
import { getGoogleMapsUrl } from "@/lib/filters";
import { Badge } from "./ui/Badge";

export function SchoolCard({ school }: { school: School }) {
  const area = getAreaById(school.area_id);
  const medium = getMediumById(school.medium_id);

  return (
    <div className="flex flex-col justify-between rounded-lg border border-black/10 p-5 transition hover:border-black/30 dark:border-white/10 dark:hover:border-white/30">
      <div>
        <h3 className="text-base font-semibold">
          <Link href={`/schools/${school.slug}`} className="hover:underline">
            {school.name}
          </Link>
        </h3>
        {area && <p className="mt-1 text-sm text-black/60 dark:text-white/60">{area.name}</p>}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {medium && <Badge>{medium.name}</Badge>}
          {school.curriculum_ids.map((id) => {
            const curriculum = getCurriculumById(id);
            return curriculum ? <Badge key={id}>{curriculum.name}</Badge> : null;
          })}
          {school.school_type && <Badge>{school.school_type}</Badge>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <Link href={`/schools/${school.slug}`} className="font-medium hover:underline">
          View details
        </Link>
        <a
          href={getGoogleMapsUrl(school)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-black/60 hover:underline dark:text-white/60"
        >
          Map
        </a>
        {school.website && (
          <a
            href={school.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/60 hover:underline dark:text-white/60"
          >
            Website
          </a>
        )}
        {school.facebook && (
          <a
            href={school.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/60 hover:underline dark:text-white/60"
          >
            Facebook
          </a>
        )}
      </div>
    </div>
  );
}
