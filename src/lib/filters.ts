import type { School } from "@/types/school";

export interface SchoolFilters {
  area?: string;
  medium?: string;
  curriculum?: string;
  schoolType?: string;
  query?: string;
}

export function filterSchools(schools: School[], filters: SchoolFilters): School[] {
  return schools.filter((school) => {
    if (filters.area && school.area_id !== filters.area) return false;
    if (filters.medium && school.medium_id !== filters.medium) return false;
    if (filters.curriculum && !school.curriculum_ids.includes(filters.curriculum)) return false;
    if (filters.schoolType && school.school_type !== filters.schoolType) return false;
    if (filters.query) {
      const q = filters.query.trim().toLowerCase();
      if (q && !school.name.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

export function getGoogleMapsUrl(school: School): string {
  if (school.google_maps_url) return school.google_maps_url;
  const query = encodeURIComponent(`${school.name}, ${school.address ?? "Dhaka, Bangladesh"}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
