import schoolsData from "../../data/schools.json";
import areasData from "../../data/areas.json";
import curriculumsData from "../../data/curriculums.json";
import mediumsData from "../../data/mediums.json";
import type { Area, Curriculum, Medium, School } from "@/types/school";

const schools = schoolsData as School[];
const areas = areasData as Area[];
const curriculums = curriculumsData as Curriculum[];
const mediums = mediumsData as Medium[];

export function getSchools(): School[] {
  return schools;
}

export function getSchoolBySlug(slug: string): School | undefined {
  return schools.find((school) => school.slug === slug);
}

export function getSchoolsByArea(areaId: string): School[] {
  return schools.filter((school) => school.area_id === areaId);
}

export function getAreas(): Area[] {
  return areas;
}

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}

export function getAreaById(id: string): Area | undefined {
  return areas.find((area) => area.id === id);
}

export function getCurriculums(): Curriculum[] {
  return curriculums;
}

export function getCurriculumById(id: string): Curriculum | undefined {
  return curriculums.find((curriculum) => curriculum.id === id);
}

export function getMediums(): Medium[] {
  return mediums;
}

export function getMediumById(id: string | null): Medium | undefined {
  return mediums.find((medium) => medium.id === id);
}
