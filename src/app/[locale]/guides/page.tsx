import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Callout } from "@/components/ui/Callout";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return {
    title: locale === "bn" ? "গাইড — স্কুল ফাইন্ডার বাংলাদেশ" : "Guides — School Finder Bangladesh",
  };
}

const BACKGROUND_GUIDES_EN = [
  {
    title: "School mediums in Bangladesh, explained",
    body: `"Bangla Medium" schools teach the National Curriculum in Bengali. "English Version" schools teach the same National Curriculum, but in English. "English Medium" schools follow a foreign curriculum (commonly Cambridge or Edexcel) taught in English, leading to O-Level/A-Level or IGCSE qualifications. "Madrasah" institutions follow the Bangladesh Madrasah Education Board's curriculum (Ebtedayi, Dakhil, Alim), combining religious and general education.`,
  },
  {
    title: "Government vs. private schools",
    body: `Government schools are run and funded by the state, typically with lower fees and a National Curriculum, Bangla-medium track. Private schools are independently run and may follow the National Curriculum (Bangla Medium or English Version) or a foreign curriculum (English Medium). Some schools are "semi-government" (MPO-listed), receiving partial government funding while operating privately.`,
  },
  {
    title: "Understanding curriculum options",
    body: `Cambridge (CAIE) and Edexcel are UK exam boards offering IGCSE and A-Level qualifications, common in English Medium private schools. The National Curriculum, set by NCTB, is followed by Bangla Medium and English Version schools and leads to SSC/HSC. The International Baccalaureate (IB) is offered by a small number of schools and is recognized internationally.`,
  },
];

const BACKGROUND_GUIDES_BN = [
  {
    title: "বাংলাদেশে স্কুলের মাধ্যম বোঝা",
    body: `"বাংলা মাধ্যম" স্কুলগুলো বাংলায় জাতীয় শিক্ষাক্রম পড়ায়। "ইংরেজি ভার্সন" স্কুলগুলো একই জাতীয় শিক্ষাক্রম পড়ায়, তবে ইংরেজিতে। "ইংরেজি মাধ্যম" স্কুলগুলো একটি বিদেশি পাঠ্যক্রম (সাধারণত ক্যামব্রিজ বা এডেক্সেল) ইংরেজিতে পড়ায়, যা ও-লেভেল/এ-লেভেল বা আইজিসিএসই যোগ্যতার দিকে নিয়ে যায়। "মাদরাসা" প্রতিষ্ঠানগুলো বাংলাদেশ মাদরাসা শিক্ষা বোর্ডের পাঠ্যক্রম (এবতেদায়ী, দাখিল, আলিম) অনুসরণ করে, যা ধর্মীয় ও সাধারণ শিক্ষার সমন্বয়ে গঠিত।`,
  },
  {
    title: "সরকারি বনাম বেসরকারি স্কুল",
    body: `সরকারি স্কুলগুলো রাষ্ট্র কর্তৃক পরিচালিত ও অর্থায়িত, সাধারণত কম ফি এবং জাতীয় শিক্ষাক্রম, বাংলা মাধ্যমের ধারায় পরিচালিত হয়। বেসরকারি স্কুলগুলো স্বাধীনভাবে পরিচালিত এবং জাতীয় শিক্ষাক্রম (বাংলা মাধ্যম বা ইংরেজি ভার্সন) অথবা একটি বিদেশি পাঠ্যক্রম (ইংরেজি মাধ্যম) অনুসরণ করতে পারে। কিছু স্কুল "আধা-সরকারি" (এমপিওভুক্ত), যা বেসরকারিভাবে পরিচালিত হলেও আংশিক সরকারি অনুদান পায়।`,
  },
  {
    title: "পাঠ্যক্রমের বিকল্পগুলো বোঝা",
    body: `ক্যামব্রিজ (CAIE) এবং এডেক্সেল যুক্তরাজ্যের পরীক্ষা বোর্ড, যারা আইজিসিএসই ও এ-লেভেল যোগ্যতা প্রদান করে, যা বেসরকারি ইংরেজি মাধ্যম স্কুলে সাধারণ। এনসিটিবি কর্তৃক নির্ধারিত জাতীয় শিক্ষাক্রম বাংলা মাধ্যম ও ইংরেজি ভার্সন স্কুলগুলো অনুসরণ করে এবং এসএসসি/এইচএসসি-তে নিয়ে যায়। আন্তর্জাতিক ব্যাকালরিয়েট (আইবি) অল্প কিছু স্কুলে প্রদান করা হয় এবং এটি আন্তর্জাতিকভাবে স্বীকৃত।`,
  },
];

const PRE_PRIMARY_TABLE_EN = [
  { stage: "Play Group", age: "~3 years", track: "Private English-medium schools" },
  { stage: "Nursery", age: "~4 years", track: "Private English-medium schools" },
  { stage: "KG (KG-1 / KG-2)", age: "~5–6 years", track: "Private English-medium schools" },
  {
    stage: "Prak-Prathomik (প্রাক-প্রাথমিক / pre-primary)",
    age: "5+ years, one year before Class 1",
    track: "Government & NCTB-curriculum (Bangla Medium / English Version) schools",
  },
];

const PRE_PRIMARY_TABLE_BN = [
  { stage: "প্লে গ্রুপ", age: "আনুমানিক ৩ বছর", track: "বেসরকারি ইংরেজি মাধ্যম স্কুল" },
  { stage: "নার্সারি", age: "আনুমানিক ৪ বছর", track: "বেসরকারি ইংরেজি মাধ্যম স্কুল" },
  { stage: "কেজি (কেজি-১ / কেজি-২)", age: "আনুমানিক ৫–৬ বছর", track: "বেসরকারি ইংরেজি মাধ্যম স্কুল" },
  {
    stage: "প্রাক-প্রাথমিক (Prak-Prathomik)",
    age: "৫+ বছর, প্রথম শ্রেণির আগে এক বছর",
    track: "সরকারি ও এনসিটিবি পাঠ্যক্রমের (বাংলা মাধ্যম / ইংরেজি ভার্সন) স্কুল",
  },
];

const AGE_TABLE_EN = [
  { grade: "Class 1", age: "6+ years by 1 January of the admission year" },
  { grade: "Class 2", age: "7+ years by 1 January of the admission year" },
  { grade: "Class 3", age: "8+ years by 1 January of the admission year" },
  { grade: "Class 4", age: "9+ years by 1 January of the admission year" },
  { grade: "Class 5", age: "10+ years by 1 January of the admission year" },
  { grade: "Class 6", age: "11+ years, and must have passed Class 5 (or equivalent)" },
];

const AGE_TABLE_BN = [
  { grade: "প্রথম শ্রেণি", age: "ভর্তি বর্ষের ১ জানুয়ারি নাগাদ ৬+ বছর" },
  { grade: "দ্বিতীয় শ্রেণি", age: "ভর্তি বর্ষের ১ জানুয়ারি নাগাদ ৭+ বছর" },
  { grade: "তৃতীয় শ্রেণি", age: "ভর্তি বর্ষের ১ জানুয়ারি নাগাদ ৮+ বছর" },
  { grade: "চতুর্থ শ্রেণি", age: "ভর্তি বর্ষের ১ জানুয়ারি নাগাদ ৯+ বছর" },
  { grade: "পঞ্চম শ্রেণি", age: "ভর্তি বর্ষের ১ জানুয়ারি নাগাদ ১০+ বছর" },
  { grade: "ষষ্ঠ শ্রেণি", age: "১১+ বছর, এবং পঞ্চম শ্রেণি (বা সমমান) উত্তীর্ণ হতে হবে" },
];

const DOCUMENTS_EN = [
  "Child's birth certificate / online birth registration number",
  "Child's vaccination (EPI) card",
  "Passport-size photographs of the child, and sometimes of both parents/guardians",
  "Parents' or guardians' NID copies",
  "Proof of address (utility bill or similar) — especially for catchment-area-based government admission",
  "Transfer certificate and recent report card / academic transcript, if the child is moving from another school",
];

const DOCUMENTS_BN = [
  "সন্তানের জন্ম সনদ / অনলাইন জন্মনিবন্ধন নম্বর",
  "সন্তানের টিকাদান (ইপিআই) কার্ড",
  "সন্তানের পাসপোর্ট সাইজ ছবি, এবং কখনো কখনো উভয় অভিভাবকের ছবিও",
  "অভিভাবকদের জাতীয় পরিচয়পত্রের (এনআইডি) কপি",
  "ঠিকানার প্রমাণ (ইউটিলিটি বিল বা অনুরূপ) — বিশেষত ক্যাচমেন্ট-এলাকাভিত্তিক সরকারি ভর্তির ক্ষেত্রে",
  "স্থানান্তর সনদ ও সাম্প্রতিক রিপোর্ট কার্ড/একাডেমিক ট্রান্সক্রিপ্ট, যদি সন্তান অন্য স্কুল থেকে স্থানান্তরিত হয়",
];

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const isBn = locale === "bn";

  const backgroundGuides = isBn ? BACKGROUND_GUIDES_BN : BACKGROUND_GUIDES_EN;
  const prePrimaryTable = isBn ? PRE_PRIMARY_TABLE_BN : PRE_PRIMARY_TABLE_EN;
  const ageTable = isBn ? AGE_TABLE_BN : AGE_TABLE_EN;
  const documents = isBn ? DOCUMENTS_BN : DOCUMENTS_EN;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: dict.home_label, href: `/${locale}` },
          { label: isBn ? "শিক্ষা গাইড" : "Education Guides" },
        ]}
      />
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl dark:neon-text">
        {isBn ? "শিক্ষা গাইড" : "Education Guides"}
      </h1>
      <p className="mt-3 text-lg text-foreground/65">
        {isBn
          ? "স্কুলের পরিভাষা সম্পর্কে প্রেক্ষাপট, এবং ঢাকায় ভর্তি প্রক্রিয়া কীভাবে কাজ করে তার একটি ব্যবহারিক গাইড।"
          : "Background on school terminology, plus a practical walkthrough of how admission works in Dhaka."}
      </p>

      <div className="mt-10 space-y-12">
        {backgroundGuides.map((guide) => (
          <section key={guide.title}>
            <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">{guide.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-foreground/75">{guide.body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {isBn ? "ভর্তি প্রক্রিয়া কীভাবে কাজ করে: ধাপে ধাপে গাইড" : "How admission works: a step-by-step guide"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "স্কুলের ধরনের ওপর নির্ভর করে প্রক্রিয়া ভিন্ন হয়, তবে ঢাকার বেশিরভাগ অভিভাবকের জন্য মোটামুটি একই কাঠামো অনুসরণ করে:"
              : "The process differs depending on the type of school, but broadly follows the same shape for most parents in Dhaka:"}
          </p>
          <div className="mt-4">
            <Callout tone="info" title={isBn ? "মূল কথা" : "Key takeaway"}>
              {isBn
                ? "সরকারি ও বেশিরভাগ এমপিওভুক্ত স্কুল একটি কেন্দ্রীয় অনলাইন লটারিতে ভর্তি করে (কোনো পরীক্ষা নেই); বেসরকারি ইংরেজি মাধ্যম স্কুল ও মাদরাসা নিজস্ব ফরম, পরীক্ষা/সাক্ষাৎকার এবং সময়সূচি অনুসরণ করে।"
                : "Government and most MPO-listed schools admit via a centralized online lottery (no test); private English-medium schools and madrasahs each run their own form, test/interview, and timeline."}
            </Callout>
          </div>
          {isBn ? (
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-relaxed text-foreground/75 marker:font-bold marker:text-brand">
              <li>
                <strong className="text-foreground">স্কুল বাছাই করুন</strong> এলাকা, মাধ্যম ও পাঠ্যক্রম অনুযায়ী{" "}
                <Link href={`/${locale}/schools`} className="underline">
                  ব্রাউজ পাতা
                </Link>{" "}
                ব্যবহার করে — প্রতিটি স্কুলের বিস্তারিত পাতায় তার নিজস্ব ভর্তি বিভাগ (প্রক্রিয়া, ফি এবং সময়, যেখানে প্রকাশিত আছে) দেখুন।
              </li>
              <li>
                <strong>বয়স/শ্রেণির মিল যাচাই করুন</strong> আপনার সন্তানের সাথে স্কুলের ভর্তি শ্রেণির (সরকারি-সিস্টেম নিয়মের জন্য নিচের বয়স টেবিল দেখুন; বেসরকারি স্কুলগুলো প্রি-প্রাইমারি স্তরের জন্য নিজস্ব সর্বনিম্ন বয়স নির্ধারণ করে)।
              </li>
              <li>
                <strong>স্কুলটি কোন সিস্টেম ব্যবহার করে তা জানুন।</strong> ঢাকার সরকারি এবং বেশিরভাগ এমপিওভুক্ত (বাংলা মাধ্যম/ইংরেজি ভার্সন) স্কুল মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তরের (DSHE) পরিচালিত{" "}
                <span className="whitespace-nowrap">gsa.teletalk.com.bd</span>-এ একটি{" "}
                <strong>কেন্দ্রীয় অনলাইন লটারি</strong>র মাধ্যমে ভর্তি করে — কোনো ভর্তি পরীক্ষা নেই, একটি একক অনলাইন আবেদনে সর্বোচ্চ পাঁচটি স্কুল পছন্দ করা যায়, এবং লটারির মাধ্যমে আসন বরাদ্দ করা হয় (ভাইবোন, সরকারি প্রাথমিক স্নাতক, মন্ত্রণালয়ের কর্মীদের সন্তান এবং বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীদের জন্য কোটাসহ)। আবেদনের সময়সীমা প্রতি বছর সার্কুলারের মাধ্যমে ঘোষণা করা হয়, সাধারণত নভেম্বরে শুরু হয়ে ডিসেম্বরের শুরুতে শেষ হয়, এবং লটারি ডিসেম্বরে অনুষ্ঠিত হয়। বেসরকারি ইংরেজি মাধ্যম (ক্যামব্রিজ/এডেক্সেল/আইবি) স্কুল এবং বেশিরভাগ মাদরাসা এই সিস্টেমের <strong>অংশ নয়</strong> — প্রতিটি নিজস্ব ভর্তি প্রক্রিয়া ও সময়সূচি অনুসরণ করে, সাধারণত একটি ফরম, বয়স-উপযুক্ত মূল্যায়ন বা সাক্ষাৎকার এবং একটি আসন-নিশ্চিতকরণ ফি জড়িত থাকে।
              </li>
              <li>
                <strong>আগে থেকে কাগজপত্র প্রস্তুত রাখুন</strong> (নিচের চেকলিস্ট দেখুন) — বিশেষত অনলাইন সরকারি সিস্টেমের জন্য, আবেদনের সময়সীমা সংক্ষিপ্ত হওয়ায় জানালা খোলার আগেই সবকিছু স্ক্যান করে প্রস্তুত রাখা গুরুত্বপূর্ণ।
              </li>
              <li>
                <strong>নির্ধারিত সময়ের মধ্যে আবেদন করুন।</strong> সরকারি/এমপিও স্কুলের জন্য, ঘোষিত সময়ের মধ্যে অনলাইনে আবেদন করুন। বেসরকারি স্কুলের জন্য, স্কুলের নিজস্ব আবেদন (অনলাইন বা সরাসরি) জমা দিন এবং যেকোনো পরীক্ষা/সাক্ষাৎকারের তারিখের জন্য নিবন্ধন করুন।
              </li>
              <li>
                <strong>মূল্যায়নে অংশগ্রহণ করুন, যদি থাকে।</strong> বেসরকারি স্কুলগুলো প্রায়ই ছোট শিশুদের অনানুষ্ঠানিকভাবে (খেলাভিত্তিক মেলামেশা) এবং বড় শিশুদের একটি সংক্ষিপ্ত লিখিত পরীক্ষা ও অভিভাবক সাক্ষাৎকারের মাধ্যমে মূল্যায়ন করে।
              </li>
              <li>
                <strong>আসন নিশ্চিত করুন।</strong> নির্বাচিত হলে, নির্ধারিত সময়সীমার মধ্যে ভর্তি ফি (এবং প্রায়ই প্রথম মেয়াদের টিউশন) পরিশোধ করুন — সময়মতো না করলে আসনটি অপেক্ষমাণ তালিকায় হারানোর সম্ভাবনা থাকে।
              </li>
            </ol>
          ) : (
            <ol className="mt-3 list-decimal space-y-3 pl-5 text-base leading-relaxed text-foreground/75 marker:font-bold marker:text-brand">
              <li>
                <strong>Shortlist schools</strong> by area, medium, and curriculum using the{" "}
                <Link href={`/${locale}/schools`} className="underline">
                  browse page
                </Link>{" "}
                — check each school&rsquo;s detail page for its own Admission section (process,
                fees, and timing, where published).
              </li>
              <li>
                <strong>Check the age/class fit</strong> for your child against the school&rsquo;s
                entry classes (see the age table below for government-system rules; private
                schools set their own minimums for pre-primary levels).
              </li>
              <li>
                <strong>Know which system the school uses.</strong> Government and most
                MPO-listed (Bangla Medium / English Version) schools in Dhaka admit through a{" "}
                <strong>centralized online lottery</strong> run by the Directorate of Secondary
                and Higher Education (DSHE) at{" "}
                <span className="whitespace-nowrap">gsa.teletalk.com.bd</span> — there is no
                admission test, a single online application lets you rank up to five school
                choices, and seats are assigned by lottery (with quotas for siblings, government
                primary graduates, children of ministry staff, and students with special needs).
                The application window is announced by circular each year, typically opening in
                November and closing in early December, with the lottery held in December.
                Private English-medium (Cambridge/Edexcel/IB) schools and most madrasahs are{" "}
                <strong>not</strong> part of this system — each runs its own admission process
                and timeline, usually involving a form, an age-appropriate assessment or
                interview, and a seat-confirmation fee.
              </li>
              <li>
                <strong>Prepare documents in advance</strong> (see checklist below) — for the
                online government system especially, having everything scanned and ready before
                the window opens matters, since the application period is short.
              </li>
              <li>
                <strong>Apply within the window.</strong> For government/MPO schools, apply
                online during the announced period. For private schools, submit the
                school&rsquo;s own application (online or in person) and register for any
                test/interview date offered.
              </li>
              <li>
                <strong>Attend the assessment, if any.</strong> Private schools often assess
                younger children informally (play-based interaction) and older children with a
                short written test plus a parent interview.
              </li>
              <li>
                <strong>Confirm the seat.</strong> If selected, pay the admission fee (and often
                the first term&rsquo;s tuition) by the deadline given — missing it can mean
                losing the seat to the waitlist.
              </li>
            </ol>
          )}
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {isBn
              ? "প্লে গ্রুপ, নার্সারি, কেজি — এবং প্রাক-প্রাথমিক"
              : "Play Group, Nursery, KG — and Prak-Prathomik (pre-primary)"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "প্রথম শ্রেণির আগে, বাংলাদেশের স্কুলগুলো তাদের অনুসরণ করা ধারার ওপর ভিত্তি করে দুটি ভিন্ন নামকরণ পদ্ধতি ব্যবহার করে:"
              : "Before Class 1, schools in Bangladesh use two different naming systems depending on which track they follow:"}
          </p>
          <div className="mt-5 overflow-hidden overflow-x-auto rounded-2xl border-2 border-border-soft">
            <table className="w-full text-left text-base">
              <thead>
                <tr className="bg-surface-muted">
                  <th className="px-4 py-3 font-bold text-foreground">
                    {isBn ? "স্তর" : "Stage"}
                  </th>
                  <th className="px-4 py-3 font-bold text-foreground">
                    {isBn ? "সাধারণ বয়স" : "Typical age"}
                  </th>
                  <th className="px-4 py-3 font-bold text-foreground">
                    {isBn ? "ব্যবহৃত হয়" : "Used by"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {prePrimaryTable.map((row, i) => (
                  <tr
                    key={row.stage}
                    className={`border-t border-border-soft ${i % 2 === 1 ? "bg-surface-muted/40" : ""}`}
                  >
                    <td className="px-4 py-3 font-semibold text-brand">{row.stage}</td>
                    <td className="px-4 py-3 text-foreground/75">{row.age}</td>
                    <td className="px-4 py-3 text-foreground/75">{row.track}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "সরকারি/এনসিটিবি জাতীয় শিক্ষাক্রম ব্যবস্থায় (বাংলা মাধ্যম ও ইংরেজি ভার্সন স্কুল), প্রথম শ্রেণির আগের বছরকে বলা হয় প্রাক-প্রাথমিক (প্রাক-প্রাথমিক শিক্ষা) — যা কখনো কখনো শিশু শ্রেণি বা \"বেবি ক্লাস\" নামেও পরিচিত। এটি ৫ বছর বা তার বেশি বয়সী শিশুদের জন্য একটি একক বছরের স্তর, এবং সরকারি প্রাথমিক বিদ্যালয়গুলোতে ব্যাপকভাবে চালু আছে, যদিও এটি সারাদেশে অভিন্নভাবে বাধ্যতামূলক না হওয়ায় প্রাপ্যতা ও ভর্তির ধরন স্কুলভেদে ভিন্ন হতে পারে। বেসরকারি ইংরেজি মাধ্যম স্কুলগুলো এর পরিবর্তে সাধারণত নিজস্ব বহু-বছরের প্লে গ্রুপ → নার্সারি → কেজি ধারা অনুসরণ করে, যা প্রায় ৩ বছর বয়স থেকে শুরু হয়; এটি এনসিটিবি দ্বারা মানসম্মত নয় এবং স্কুলভেদে পরিবর্তিত হয় — সঠিক বয়স ও পরিভাষার জন্য সবসময় নির্দিষ্ট স্কুলের সাথে যোগাযোগ করে নিশ্চিত হয়ে নিন।"
              : "In the government/NCTB National Curriculum system (Bangla Medium and English Version schools), the year before Class 1 is called Prak-Prathomik (প্রাক-প্রাথমিক, \"pre-primary\") — sometimes also called Shishu Shreni or \"baby class.\" It's a single year for children aged 5 and above, and is widely offered in government primary schools, though since it isn't uniformly compulsory nationwide, availability and enrollment can vary. Private English-medium schools instead typically run their own multi-year Play Group → Nursery → KG progression starting around age 3, which isn't standardized by NCTB and varies school to school — always confirm exact ages and terminology with the specific school."}
          </p>
          <div className="mt-4">
            <Callout tone="info">
              {isBn
                ? "একই প্রাক-প্রাথমিক স্তরকে স্কুলভেদে কখনো \"বেবি ক্লাস,\" \"শিশু শ্রেণি,\" \"জুনিয়র I,\" বা \"প্রাক-প্রাথমিক\" বলা হতে পারে — প্রতিটি স্কুলের নিজস্ব শ্রেণি তালিকা তাদের বিস্তারিত পাতায় দেখে নিন।"
                : "The same pre-primary stage may be called \"baby class,\" \"Shishu Shreni,\" \"Junior I,\" or \"Prak-Prathomik\" depending on the school — check each school's own class list on its detail page in this directory."}
            </Callout>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {isBn ? "বয়স ও শ্রেণি: আপনার সন্তানের জন্য কোনটি উপযুক্ত?" : "Age and class: what fits your child?"}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "প্রথম শ্রেণি ও তদূর্ধ্বের জন্য, সরকার প্রতি বছর সার্কুলারের মাধ্যমে একটি সর্বনিম্ন বয়স নির্ধারণ করে, এবং প্রতিটি শ্রেণিতে তা এক বছর করে বাড়ে:"
              : "For Class 1 and above, the government sets a minimum age each year by circular, and it increases by one year per class:"}
          </p>
          <div className="mt-5 overflow-hidden overflow-x-auto rounded-2xl border-2 border-border-soft">
            <table className="w-full text-left text-base">
              <thead>
                <tr className="bg-surface-muted">
                  <th className="px-4 py-3 font-bold text-foreground">
                    {isBn ? "শ্রেণি" : "Class"}
                  </th>
                  <th className="px-4 py-3 font-bold text-foreground">
                    {isBn ? "সাধারণ সর্বনিম্ন বয়স" : "Typical minimum age"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ageTable.map((row, i) => (
                  <tr
                    key={row.grade}
                    className={`border-t border-border-soft ${i % 2 === 1 ? "bg-surface-muted/40" : ""}`}
                  >
                    <td className="px-4 py-3 font-semibold text-brand">{row.grade}</td>
                    <td className="px-4 py-3 text-foreground/75">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "এই টেবিলটি কেন্দ্রীয় লটারি সিস্টেমে ব্যবহৃত সরকারি ভর্তি নীতি প্রতিফলিত করে, এবং প্রায় প্রতি বছর সার্কুলারের মাধ্যমে সংশোধিত হয় — গত বছরের সীমার উপর নির্ভর না করে সবসময় বর্তমান বছরের সরকারি নোটিশ যাচাই করুন। প্রাক-প্রাথমিক ও এর আগের স্তরগুলোর জন্য উপরের সারণি দেখুন।"
              : "This table reflects the government admission policy used for the centralized lottery system, and is revised by circular most years — always check the current year&rsquo;s official notice rather than relying on last year&rsquo;s cutoff. For Prak-Prathomik and earlier stages, see the table above."}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {isBn ? "যেসব কাগজপত্র প্রস্তুত রাখতে হবে" : "Documents to prepare"}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "প্রয়োজনীয়তা স্কুলভেদে ভিন্ন হয়, তবে বেশিরভাগ স্কুল নিম্নলিখিতগুলোর কোনো না কোনো সমন্বয় চাইবে:"
              : "Requirements vary by school, but most will ask for some combination of:"}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/75 marker:text-brand">
            {documents.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {isBn ? "ফি সম্পর্কে বোঝা" : "Understanding the fees"}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "ঢাকায় স্কুল ফি কাঠামো সাধারণত কয়েকটি ভিন্ন চার্জে বিভক্ত হয় — যেখানে একটি স্কুল এগুলো প্রকাশ করে, আমরা তা তাদের বিস্তারিত পাতায় তালিকাভুক্ত করি:"
              : "School fee structures in Dhaka commonly break down into a few distinct charges — where a school publishes these, we list them on its detail page:"}
          </p>
          {isBn ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/75 marker:text-brand">
              <li>
                <strong>ভর্তি/নিবন্ধন ফি</strong> — আসন নিশ্চিত হওয়ার সময় একবার পরিশোধযোগ্য চার্জ।
              </li>
              <li>
                <strong>টিউশন ফি</strong> — নিয়মিত পড়াশোনার জন্য পুনরাবৃত্ত ফি (সাধারণত মাসিক)।
              </li>
              <li>
                <strong>সেশন/উন্নয়ন ফি</strong> — প্রায়ই বার্ষিকভাবে ধার্য করা হয়, যা সুযোগ-সুবিধা, রক্ষণাবেক্ষণ ও উপকরণের খরচ কভার করে।
              </li>
              <li>
                <strong>অন্যান্য ফি</strong> — পরীক্ষার ফি, পরিবহন, ইউনিফর্ম এবং অনুরূপ খরচ, যা স্কুলভেদে ব্যাপকভাবে পরিবর্তিত হয়।
              </li>
            </ul>
          ) : (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/75 marker:text-brand">
              <li>
                <strong>Admission/registration fee</strong> — a one-time charge paid when a seat
                is confirmed.
              </li>
              <li>
                <strong>Tuition fee</strong> — the recurring fee (usually monthly) for regular
                schooling.
              </li>
              <li>
                <strong>Session/development fee</strong> — often charged annually to cover
                facilities, maintenance, and materials.
              </li>
              <li>
                <strong>Other fees</strong> — exam fees, transport, uniforms, and similar costs,
                which vary widely by school.
              </li>
            </ul>
          )}
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            {isBn
              ? "সরকারি ও এমপিওভুক্ত বাংলা মাধ্যম/ইংরেজি ভার্সন স্কুলগুলো সাধারণত বেসরকারি ইংরেজি মাধ্যম স্কুলের তুলনায় অনেক কম খরচের হয়, কারণ শিক্ষকদের বেতন সরকারি ভর্তুকিপ্রাপ্ত। বাজেট করার সময়, মাসিক টিউশনের পাশাপাশি ভর্তি ও সেশন ফি বিবেচনায় রাখুন, সাথে ইউনিফর্ম ও বইয়ের মতো একবারের খরচও।"
              : "Government and MPO-listed Bangla Medium/English Version schools are typically far less expensive than private English Medium schools, since teacher salaries are government-subsidized. When budgeting, factor in admission and session fees on top of monthly tuition, plus one-off costs like uniforms and books."}
          </p>
        </section>
      </div>
    </main>
  );
}
