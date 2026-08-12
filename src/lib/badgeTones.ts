import type { BadgeTone } from "@/components/ui/Badge";
import type { SchoolType } from "@/types/school";

export function getMediumTone(mediumId: string | null): BadgeTone {
  switch (mediumId) {
    case "english-medium":
      return "brand";
    case "bangla-medium":
      return "success";
    case "english-version":
      return "accent";
    case "madrasah":
      return "gold";
    default:
      return "neutral";
  }
}

export function getCurriculumTone(curriculumId: string): BadgeTone {
  switch (curriculumId) {
    case "ib":
      return "gold";
    case "cambridge":
    case "edexcel":
      return "accent";
    case "dakhil":
      return "gold";
    default:
      return "neutral";
  }
}

export function getSchoolTypeTone(type: SchoolType): BadgeTone {
  switch (type) {
    case "government":
      return "success";
    case "semi-government":
      return "warning";
    case "private":
      return "brand";
  }
}
