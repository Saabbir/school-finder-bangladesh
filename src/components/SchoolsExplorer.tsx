"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Area, Curriculum, Medium, School, SchoolType } from "@/types/school";
import { filterSchools } from "@/lib/filters";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SchoolCard } from "./SchoolCard";

const SCHOOL_TYPES: SchoolType[] = ["government", "private", "semi-government"];

const FIELD_CLASSES =
  "rounded-xl border-2 border-border-soft bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground outline-none transition focus:border-brand dark:focus:neon-border";

export function SchoolsExplorer({
  schools,
  areas,
  mediums,
  curriculums,
  locale,
}: {
  schools: School[];
  areas: Area[];
  mediums: Medium[];
  curriculums: Curriculum[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const searchParams = useSearchParams();
  const [area, setArea] = useState(searchParams.get("area") ?? "");
  const [medium, setMedium] = useState(searchParams.get("medium") ?? "");
  const [curriculum, setCurriculum] = useState("");
  const [schoolType, setSchoolType] = useState("");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const filtered = useMemo(
    () => filterSchools(schools, { area, medium, curriculum, schoolType, query }),
    [schools, area, medium, curriculum, schoolType, query]
  );

  return (
    <div>
      <div className="rounded-2xl border-2 border-border-soft bg-surface-muted/60 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            placeholder={dict.schoolsPage.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`${FIELD_CLASSES} lg:col-span-2`}
          />
          <select value={area} onChange={(e) => setArea(e.target.value)} className={FIELD_CLASSES}>
            <option value="">{dict.schoolsPage.allAreas}</option>
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {locale === "bn" ? a.name_bn : a.name}
              </option>
            ))}
          </select>
          <select value={medium} onChange={(e) => setMedium(e.target.value)} className={FIELD_CLASSES}>
            <option value="">{dict.schoolsPage.allMediums}</option>
            {mediums.map((m) => (
              <option key={m.id} value={m.id}>
                {locale === "bn" ? m.name_bn : m.name}
              </option>
            ))}
          </select>
          <select
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            className={FIELD_CLASSES}
          >
            <option value="">{dict.schoolsPage.allCurriculums}</option>
            {curriculums.map((c) => (
              <option key={c.id} value={c.id}>
                {locale === "bn" ? c.name_bn : c.name}
              </option>
            ))}
          </select>
          <select
            value={schoolType}
            onChange={(e) => setSchoolType(e.target.value)}
            className={FIELD_CLASSES}
          >
            <option value="">{dict.schoolsPage.allTypes}</option>
            {SCHOOL_TYPES.map((t) => (
              <option key={t} value={t}>
                {dict.schoolType[t]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-5 text-base font-bold text-foreground">
        {dict.schoolsPage.resultsFound(filtered.length)}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((school) => (
          <SchoolCard key={school.id} school={school} locale={locale} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-sm text-foreground/60">{dict.schoolsPage.noResults}</p>
      )}
    </div>
  );
}
