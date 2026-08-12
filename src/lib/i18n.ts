export type Locale = "en" | "bn";

export const locales: Locale[] = ["en", "bn"];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export interface Dictionary {
  siteName: string;
  home_label: string;
  nav: {
    schools: string;
    guides: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  footer: {
    disclaimer: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    browseByArea: string;
    browseByMedium: string;
    popularSchools: string;
    viewAll: string;
    educationGuides: string;
    guidesTeaser: string;
    guidesLink: string;
  };
  schoolsPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allAreas: string;
    allMediums: string;
    allCurriculums: string;
    allTypes: string;
    resultsFound: (n: number) => string;
    noResults: string;
  };
  schoolCard: {
    viewDetails: string;
    map: string;
    website: string;
    facebook: string;
  };
  schoolDetail: {
    backToAll: string;
    contact: string;
    links: string;
    address: string;
    phone: string;
    email: string;
    viewOnMap: string;
    officialWebsite: string;
    facebookPage: string;
    classes: string;
    facilities: string;
    admission: string;
    howToApply: string;
    admissionSeason: string;
    ageClassRequirement: string;
    fees: string;
    admissionFee: string;
    tuitionFee: string;
    otherFees: string;
    admissionSource: string;
    verified: string;
    sources: string;
    profileCompleteness: string;
  };
  areaPage: {
    backHome: string;
    schoolsIn: (area: string) => string;
    noSchools: (area: string) => string;
    browseAll: string;
  };
  schoolType: {
    government: string;
    private: string;
    "semi-government": string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    siteName: "School Finder Bangladesh",
    home_label: "Home",
    nav: {
      schools: "Browse Schools",
      guides: "Guides",
    },
    theme: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    footer: {
      disclaimer:
        "School Finder Bangladesh is an independent, unofficial directory. Information is collected from official school websites, Facebook pages, and public sources — always confirm details with the school directly before making a decision.",
    },
    home: {
      heroTitle: "Find the right school in Dhaka",
      heroSubtitle:
        "Browse verified school information in one place — area, medium, curriculum, contact details, and more.",
      searchPlaceholder: "Search school name…",
      searchButton: "Search",
      browseByArea: "Browse by area",
      browseByMedium: "Browse by medium",
      popularSchools: "Popular schools",
      viewAll: "View all",
      educationGuides: "Education guides",
      guidesTeaser: 'Not sure what "English Version" means, or how school mediums differ?',
      guidesLink: "Read the guides →",
    },
    schoolsPage: {
      title: "Browse Schools",
      subtitle: "Filter by area, medium, curriculum, and school type.",
      searchPlaceholder: "Search by name…",
      allAreas: "All areas",
      allMediums: "All mediums",
      allCurriculums: "All curriculums",
      allTypes: "Government / Private",
      resultsFound: (n) => `${n} school${n === 1 ? "" : "s"} found`,
      noResults: "No schools match these filters yet.",
    },
    schoolCard: {
      viewDetails: "View details",
      map: "Map",
      website: "Website",
      facebook: "Facebook",
    },
    schoolDetail: {
      backToAll: "← Back to all schools",
      contact: "Contact",
      links: "Links",
      address: "Address",
      phone: "Phone",
      email: "Email",
      viewOnMap: "View on Google Maps",
      officialWebsite: "Official website",
      facebookPage: "Facebook page",
      classes: "Classes",
      facilities: "Facilities",
      admission: "Admission",
      howToApply: "How to apply",
      admissionSeason: "Admission season",
      ageClassRequirement: "Age / class requirement",
      fees: "Fees",
      admissionFee: "Admission fee",
      tuitionFee: "Tuition fee",
      otherFees: "Other fees",
      admissionSource: "Admission info verified from",
      verified: "Verified",
      sources: "Sources",
      profileCompleteness: "Profile completeness (based on how much verified info is on file)",
    },
    areaPage: {
      backHome: "← Back home",
      schoolsIn: (area) => `Schools in ${area}`,
      noSchools: (area) => `No schools listed in ${area} yet.`,
      browseAll: "Browse all schools",
    },
    schoolType: {
      government: "government",
      private: "private",
      "semi-government": "semi-government",
    },
  },
  bn: {
    siteName: "স্কুল ফাইন্ডার বাংলাদেশ",
    home_label: "হোম",
    nav: {
      schools: "স্কুল খুঁজুন",
      guides: "গাইড",
    },
    theme: {
      switchToLight: "লাইট মোডে যান",
      switchToDark: "ডার্ক মোডে যান",
    },
    footer: {
      disclaimer:
        "স্কুল ফাইন্ডার বাংলাদেশ একটি স্বাধীন, বেসরকারি ডিরেক্টরি। তথ্য সংগ্রহ করা হয়েছে স্কুলের অফিসিয়াল ওয়েবসাইট, ফেসবুক পেজ এবং সরকারি সূত্র থেকে — সিদ্ধান্ত নেওয়ার আগে সবসময় সরাসরি স্কুলের সাথে যোগাযোগ করে তথ্য যাচাই করে নিন।",
    },
    home: {
      heroTitle: "ঢাকায় সঠিক স্কুল খুঁজুন",
      heroSubtitle:
        "এলাকা, মাধ্যম, পাঠ্যক্রম, যোগাযোগের তথ্যসহ যাচাইকৃত স্কুলের তথ্য এক জায়গায় দেখুন।",
      searchPlaceholder: "স্কুলের নাম লিখুন…",
      searchButton: "খুঁজুন",
      browseByArea: "এলাকা অনুযায়ী খুঁজুন",
      browseByMedium: "মাধ্যম অনুযায়ী খুঁজুন",
      popularSchools: "জনপ্রিয় স্কুল",
      viewAll: "সব দেখুন",
      educationGuides: "শিক্ষা গাইড",
      guidesTeaser: '"ইংরেজি ভার্সন" মানে কী, বা স্কুলের মাধ্যমগুলো কীভাবে আলাদা, তা নিশ্চিত নন?',
      guidesLink: "গাইড পড়ুন →",
    },
    schoolsPage: {
      title: "স্কুল খুঁজুন",
      subtitle: "এলাকা, মাধ্যম, পাঠ্যক্রম এবং স্কুলের ধরন অনুযায়ী ফিল্টার করুন।",
      searchPlaceholder: "নাম দিয়ে খুঁজুন…",
      allAreas: "সব এলাকা",
      allMediums: "সব মাধ্যম",
      allCurriculums: "সব পাঠ্যক্রম",
      allTypes: "সরকারি / বেসরকারি",
      resultsFound: (n) => `${n}টি স্কুল পাওয়া গেছে`,
      noResults: "এই ফিল্টারে কোনো স্কুল পাওয়া যায়নি।",
    },
    schoolCard: {
      viewDetails: "বিস্তারিত দেখুন",
      map: "মানচিত্র",
      website: "ওয়েবসাইট",
      facebook: "ফেসবুক",
    },
    schoolDetail: {
      backToAll: "← সব স্কুলে ফিরে যান",
      contact: "যোগাযোগ",
      links: "লিংক",
      address: "ঠিকানা",
      phone: "ফোন",
      email: "ইমেইল",
      viewOnMap: "গুগল ম্যাপে দেখুন",
      officialWebsite: "অফিসিয়াল ওয়েবসাইট",
      facebookPage: "ফেসবুক পেজ",
      classes: "শ্রেণি",
      facilities: "সুযোগ-সুবিধা",
      admission: "ভর্তি তথ্য",
      howToApply: "কীভাবে আবেদন করবেন",
      admissionSeason: "ভর্তির সময়",
      ageClassRequirement: "বয়স / শ্রেণি প্রয়োজনীয়তা",
      fees: "ফি",
      admissionFee: "ভর্তি ফি",
      tuitionFee: "টিউশন ফি",
      otherFees: "অন্যান্য ফি",
      admissionSource: "ভর্তি তথ্যের উৎস",
      verified: "যাচাইকৃত",
      sources: "সূত্র",
      profileCompleteness: "প্রোফাইল সম্পূর্ণতা (কত যাচাইকৃত তথ্য আমাদের কাছে আছে তার ভিত্তিতে)",
    },
    areaPage: {
      backHome: "← হোমে ফিরে যান",
      schoolsIn: (area) => `${area}-এর স্কুলসমূহ`,
      noSchools: (area) => `${area}-এ এখনো কোনো স্কুল তালিকাভুক্ত নেই।`,
      browseAll: "সব স্কুল দেখুন",
    },
    schoolType: {
      government: "সরকারি",
      private: "বেসরকারি",
      "semi-government": "আধা-সরকারি",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
