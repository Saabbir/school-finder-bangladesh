export const metadata = {
  title: "Guides — School Finder Bangladesh",
};

const GUIDES = [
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

export default function GuidesPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Education Guides</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        General background to help you navigate school terminology in Bangladesh.
      </p>

      <div className="mt-8 space-y-8">
        {GUIDES.map((guide) => (
          <section key={guide.title}>
            <h2 className="text-lg font-semibold">{guide.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
              {guide.body}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
