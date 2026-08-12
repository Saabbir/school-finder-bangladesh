export const metadata = {
  title: "Guides — School Finder Bangladesh",
};

const BACKGROUND_GUIDES = [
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

const AGE_TABLE = [
  { grade: "Class 1", age: "6+ years by 1 January of the admission year" },
  { grade: "Class 2", age: "7+ years by 1 January of the admission year" },
  { grade: "Class 3", age: "8+ years by 1 January of the admission year" },
  { grade: "Class 4", age: "9+ years by 1 January of the admission year" },
  { grade: "Class 5", age: "10+ years by 1 January of the admission year" },
  { grade: "Class 6", age: "11+ years, and must have passed Class 5 (or equivalent)" },
];

const DOCUMENTS = [
  "Child's birth certificate / online birth registration number",
  "Child's vaccination (EPI) card",
  "Passport-size photographs of the child, and sometimes of both parents/guardians",
  "Parents' or guardians' NID copies",
  "Proof of address (utility bill or similar) — especially for catchment-area-based government admission",
  "Transfer certificate and recent report card / academic transcript, if the child is moving from another school",
];

export default function GuidesPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Education Guides</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        Background on school terminology, plus a practical walkthrough of how admission works in
        Dhaka.
      </p>

      <div className="mt-8 space-y-8">
        {BACKGROUND_GUIDES.map((guide) => (
          <section key={guide.title}>
            <h2 className="text-lg font-semibold">{guide.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
              {guide.body}
            </p>
          </section>
        ))}

        <section>
          <h2 className="text-lg font-semibold">How admission works: a step-by-step guide</h2>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
            The process differs depending on the type of school, but broadly follows the same
            shape for most parents in Dhaka:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-black/70 dark:text-white/70">
            <li>
              <strong>Shortlist schools</strong> by area, medium, and curriculum using the{" "}
              <a href="/schools" className="underline">
                browse page
              </a>{" "}
              — check each school&rsquo;s detail page for its own Admission section (process,
              fees, and timing, where published).
            </li>
            <li>
              <strong>Check the age/class fit</strong> for your child against the school&rsquo;s
              entry classes (see the age table below for government-system rules; private schools
              set their own minimums for pre-primary levels).
            </li>
            <li>
              <strong>Know which system the school uses.</strong> Government and most MPO-listed
              (Bangla Medium / English Version) schools in Dhaka admit through a{" "}
              <strong>centralized online lottery</strong> run by the Directorate of Secondary and
              Higher Education (DSHE) at{" "}
              <span className="whitespace-nowrap">gsa.teletalk.com.bd</span> — there is no
              admission test, a single online application lets you rank up to five school choices,
              and seats are assigned by lottery (with quotas for siblings, government primary
              graduates, children of ministry staff, and students with special needs). The
              application window is announced by circular each year, typically opening in
              November and closing in early December, with the lottery held in December.
              Private English-medium (Cambridge/Edexcel/IB) schools and most madrasahs are{" "}
              <strong>not</strong> part of this system — each runs its own admission process and
              timeline, usually involving a form, an age-appropriate assessment or interview, and
              a seat-confirmation fee.
            </li>
            <li>
              <strong>Prepare documents in advance</strong> (see checklist below) — for the
              online government system especially, having everything scanned and ready before the
              window opens matters, since the application period is short.
            </li>
            <li>
              <strong>Apply within the window.</strong> For government/MPO schools, apply online
              during the announced period. For private schools, submit the school&rsquo;s own
              application (online or in person) and register for any test/interview date offered.
            </li>
            <li>
              <strong>Attend the assessment, if any.</strong> Private schools often assess younger
              children informally (play-based interaction) and older children with a short written
              test plus a parent interview.
            </li>
            <li>
              <strong>Confirm the seat.</strong> If selected, pay the admission fee (and often the
              first term&rsquo;s tuition) by the deadline given — missing it can mean losing the
              seat to the waitlist.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Age and class: what fits your child?</h2>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
            For Class 1 and above, the government sets a minimum age each year by circular, and it
            increases by one year per class:
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10">
                  <th className="py-1.5 pr-4 font-medium text-black/60 dark:text-white/60">
                    Class
                  </th>
                  <th className="py-1.5 font-medium text-black/60 dark:text-white/60">
                    Typical minimum age
                  </th>
                </tr>
              </thead>
              <tbody>
                {AGE_TABLE.map((row) => (
                  <tr key={row.grade} className="border-b border-black/5 dark:border-white/5">
                    <td className="py-1.5 pr-4">{row.grade}</td>
                    <td className="py-1.5 text-black/70 dark:text-white/70">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70">
            This table reflects the government admission policy used for the centralized lottery
            system, and is revised by circular most years — always check the current year&rsquo;s
            official notice rather than relying on last year&rsquo;s cutoff. For pre-primary levels
            (Play Group, Nursery, KG/Reception), there is no single fixed national rule — private
            schools set their own minimum ages, commonly somewhere in the 3-to-5-year range, so
            confirm directly with each school (many list their class range on their detail page in
            this directory).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Documents to prepare</h2>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
            Requirements vary by school, but most will ask for some combination of:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-black/70 dark:text-white/70">
            {DOCUMENTS.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Understanding the fees</h2>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
            School fee structures in Dhaka commonly break down into a few distinct charges — where
            a school publishes these, we list them on its detail page:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-black/70 dark:text-white/70">
            <li>
              <strong>Admission/registration fee</strong> — a one-time charge paid when a seat is
              confirmed.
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
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70">
            Government and MPO-listed Bangla Medium/English Version schools are typically far less
            expensive than private English Medium schools, since teacher salaries are
            government-subsidized. When budgeting, factor in admission and session fees on top of
            monthly tuition, plus one-off costs like uniforms and books.
          </p>
        </section>
      </div>
    </main>
  );
}
