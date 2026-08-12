export type SchoolType = "government" | "private" | "semi-government";

export interface Area {
  id: string;
  name: string;
  name_bn: string;
  slug: string;
}

export interface Curriculum {
  id: string;
  name: string;
  name_bn: string;
}

export interface Medium {
  id: string;
  name: string;
  name_bn: string;
}

export interface Admission {
  process: string | null;
  start_month: string | null;
  age_or_class_requirement: string | null;
  admission_fee: string | null;
  tuition_fee: string | null;
  other_fees: string | null;
  source: string[];
}

export interface AdmissionTranslation {
  process: string | null;
  start_month: string | null;
  age_or_class_requirement: string | null;
  admission_fee: string | null;
  tuition_fee: string | null;
  other_fees: string | null;
}

export interface School {
  id: string;
  name: string;
  name_bn: string;
  slug: string;
  logo: string | null;
  area_id: string;
  address: string | null;
  google_maps_url: string | null;
  website: string | null;
  facebook: string | null;
  phone: string | null;
  email: string | null;
  medium_id: string | null;
  curriculum_ids: string[];
  school_type: SchoolType | null;
  classes: { from: string | null; to: string | null };
  facilities: string[];
  has_playground: boolean | null;
  photos: string[];
  description: string | null;
  description_bn: string | null;
  admission: Admission | null;
  admission_bn: AdmissionTranslation | null;
  source: string[];
  verified_date: string;
}
