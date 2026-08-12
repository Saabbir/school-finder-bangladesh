import type { School } from "@/types/school";

/**
 * Not a quality/opinion rating — this project has no reviews.
 * Reflects how much real, sourced information we have on file for a school.
 */
export function getVerifiedStars(school: School): number {
  const checks = [
    !!school.address,
    !!school.phone || !!school.email,
    !!school.website,
    !!school.facebook,
    !!school.description,
    !!(school.classes.from || school.classes.to),
    school.facilities.length > 0,
    !!school.admission,
    school.source.length >= 2,
  ];
  const filled = checks.filter(Boolean).length;
  return Math.max(1, Math.round((filled / checks.length) * 5));
}
