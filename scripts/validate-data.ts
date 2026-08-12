import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import type { Area, Curriculum, Medium, School } from "../src/types/school.ts";

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data");

function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(path.join(dataDir, file), "utf-8")) as T;
}

const schools = readJson<School[]>("schools.json");
const areas = readJson<Area[]>("areas.json");
const curriculums = readJson<Curriculum[]>("curriculums.json");
const mediums = readJson<Medium[]>("mediums.json");

const areaIds = new Set(areas.map((a) => a.id));
const curriculumIds = new Set(curriculums.map((c) => c.id));
const mediumIds = new Set(mediums.map((m) => m.id));
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

const errors: string[] = [];
const slugs = new Set<string>();

for (const school of schools) {
  const label = school.id || school.name || "(unnamed school)";

  if (!school.id) errors.push(`${label}: missing id`);
  if (!school.name) errors.push(`${label}: missing name`);
  if (!school.name_bn) errors.push(`${label}: missing name_bn`);
  if (school.description && !school.description_bn) {
    errors.push(`${label}: has description but missing description_bn`);
  }
  if ((school.admission === null) !== (school.admission_bn === null)) {
    errors.push(`${label}: admission and admission_bn presence mismatch`);
  }
  if (!school.slug) errors.push(`${label}: missing slug`);
  if (school.slug && slugs.has(school.slug)) errors.push(`${label}: duplicate slug "${school.slug}"`);
  if (school.slug) slugs.add(school.slug);

  if (!areaIds.has(school.area_id)) errors.push(`${label}: unknown area_id "${school.area_id}"`);
  if (school.medium_id !== null && !mediumIds.has(school.medium_id)) {
    errors.push(`${label}: unknown medium_id "${school.medium_id}"`);
  }
  for (const cId of school.curriculum_ids ?? []) {
    if (!curriculumIds.has(cId)) errors.push(`${label}: unknown curriculum_id "${cId}"`);
  }

  if (!school.verified_date || !dateRegex.test(school.verified_date)) {
    errors.push(`${label}: missing or invalid verified_date`);
  }

  if (!school.source || school.source.length === 0) {
    errors.push(`${label}: has no source entries — every school must cite at least one source`);
  }
}

if (errors.length > 0) {
  console.error(`Data validation failed with ${errors.length} error(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Data validation passed: ${schools.length} schools, ${areas.length} areas, ${curriculums.length} curriculums, ${mediums.length} mediums.`);
