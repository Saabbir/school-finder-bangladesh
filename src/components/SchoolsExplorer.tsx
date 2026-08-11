"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Area, Curriculum, Medium, School, SchoolType } from "@/types/school";
import { filterSchools } from "@/lib/filters";
import { SchoolCard } from "./SchoolCard";

const SCHOOL_TYPES: SchoolType[] = ["government", "private", "semi-government"];

export function SchoolsExplorer({
  schools,
  areas,
  mediums,
  curriculums,
}: {
  schools: School[];
  areas: Area[];
  mediums: Medium[];
  curriculums: Curriculum[];
}) {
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
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="text"
          placeholder="Search by name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40 lg:col-span-2"
        />
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40"
        >
          <option value="">All areas</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <select
          value={medium}
          onChange={(e) => setMedium(e.target.value)}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40"
        >
          <option value="">All mediums</option>
          {mediums.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <select
          value={curriculum}
          onChange={(e) => setCurriculum(e.target.value)}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40"
        >
          <option value="">All curriculums</option>
          {curriculums.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={schoolType}
          onChange={(e) => setSchoolType(e.target.value)}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/15 dark:focus:border-white/40"
        >
          <option value="">Government / Private</option>
          {SCHOOL_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm text-black/60 dark:text-white/60">
        {filtered.length} school{filtered.length === 1 ? "" : "s"} found
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-sm text-black/60 dark:text-white/60">
          No schools match these filters yet.
        </p>
      )}
    </div>
  );
}
