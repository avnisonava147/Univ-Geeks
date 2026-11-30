
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChapterList from "../../../../components/ChapterList";
import SubjectHero from "../../../../components/SubjectHero";

type PageProps = {
  params: Promise<{
    subject: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(subjectData).map((subject) => ({ subject }));
}

export const subjectData: Record<
  string,
  {
    name: string;
    thumbnail: string;
    theme: string;
    chapters: string[];
  }
> = {
  chemistry: {
    name: "Chemistry",
    thumbnail: "/chemistry-thumbnail.png",
    theme: "chemistry",
    chapters: [
      "Solutions",
      "Electrochemistry",
      "Chemical Kinetics",
      "d and f Block Elements",
      "Coordination Compounds",
      "Haloalkanes and Haloarenes",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Amines",
      "Biomolecules",
    ],
  },

  physics: {
    name: "Physics",
    thumbnail: "/physics-thumbnail.png",
    theme: "physics",
    chapters: [
      "Electric Charges and Fields",
      "Electrostatic Potential and Capacitance",
      "Current Electricity",
      "Moving Charges and Magnetism",
      "Magnetism and Matter",
      "Electromagnetic Induction",
      "Alternating Current",
      "Electromagnetic Waves",
      "Ray Optics and Optical Instruments",
      "Wave Optics",
      "Dual Nature of Radiation and Matter",
      "Atoms",
      "Nuclei",
      "Semiconductor Electronics",
    ],
  },

  mathematics: {
    name: "Mathematics",
    thumbnail: "/mathematics-thumbnail.png",
    theme: "mathematics",
    chapters: [
      "Relations and Functions",
      "Inverse Trigonometric Functions",
      "Matrices",
      "Determinants",
      "Continuity and Differentiability",
      "Application of Derivatives",
      "Integrals",
      "Application of Integrals",
      "Differential Equations",
      "Vector Algebra",
      "Three Dimensional Geometry",
      "Linear Programming",
      "Probability",
    ],
  },

  biology: {
    name: "Biology",
    thumbnail: "/biology-thumbnail.png",
    theme: "biology",
    chapters: [
      "Sexual Reproduction in Flowering Plants",
      "Human Reproduction",
      "Reproductive Health",
      "Principles of Inheritance and Variation",
      "Molecular Basis of Inheritance",
      "Evolution",
      "Human Health and Disease",
      "Microbes in Human Welfare",
      "Biotechnology: Principles and Processes",
      "Biotechnology and its Applications",
      "Organisms and Populations",
      "Ecosystem",
      "Biodiversity and Conservation",
    ],
  },

  hindi: {
    name: "Hindi",
    thumbnail: "/hindi-thumbnail.png",
    theme: "hindi",
    chapters: [
      "अपठित गद्यांश",
      "आरोह – काव्य खंड",
      "आरोह – गद्य खंड",
      "वितान",
      "अभिव्यक्ति और माध्यम",
    ],
  },

  english: {
    name: "English",
    thumbnail: "/english-thumbnail.png",
    theme: "english",
    chapters: [
      "Reading Comprehension",
      "Flamingo – Prose",
      "Flamingo – Poetry",
      "Vistas – Supplementary Reader",
      "Writing Skills",
    ],
  },
};

export default async function SubjectPage({
  params,
}: PageProps) {
  const { subject } = await params;

  const decoded = decodeURIComponent(subject).toLowerCase().trim();
  const normalizedSlug = decoded.replace(/\s+/g, "-");

  const data =
    subjectData[normalizedSlug] ||
    subjectData[decoded] ||
    subjectData[subject.toLowerCase()] ||
    (normalizedSlug === "maths" || normalizedSlug === "math"
      ? subjectData["mathematics"]
      : undefined);

  if (!data) {
    return (
      <main className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />

        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="text-4xl">🔍</span>

            <h1 className="mt-4 text-2xl font-bold text-[#092653]">
              Subject Not Found
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              The subject &ldquo;{subject}&rdquo; is not available for Class 12.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {Object.keys(subjectData).map((slug) => (
                <Link
                  key={slug}
                  href={`/pyqs/class-12/${slug}`}
                  className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                >
                  {subjectData[slug].name}
                </Link>
              ))}
            </div>

            <Link
              href="/pyqs/class-12"
              className="mt-6 inline-block text-sm font-semibold text-blue-600 underline"
            >
              ← Back to Class 12 PYQs
            </Link>
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  const subjectName = data.name;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* SUBJECT HERO */}
      <SubjectHero
        subject={subjectName}
        chaptersCount={data.chapters.length}
        classLevel="class-12"
      />

      {/* MAIN CONTENT */}
      <section
        id="chapters"
        className="mx-auto max-w-[1400px] px-4 pt-8 pb-14 sm:px-8 sm:pt-10 lg:px-10"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_350px]">

          {/* LEFT COLUMN */}
          <div className="min-w-0 space-y-4 sm:space-y-5">

            {/* BOOK CARD */}
            <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
              <div className="grid gap-4 p-4 sm:gap-6 sm:p-6 md:grid-cols-[170px_1fr]">

                {/* Thumbnail */}
                <div className="flex items-center justify-center rounded-xl bg-slate-100 p-2 sm:p-3">
                  <img
                    src={data.thumbnail}
                    alt={`${subjectName} PYQ`}
                    className="h-32 w-auto rounded-lg object-contain sm:h-60 sm:w-full"
                  />
                </div>

                {/* Details */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-4">
                    <div>
                      <h2 className="text-xl font-extrabold leading-tight text-[#092653] sm:text-3xl">
                        RBSE Class 12 {subjectName}

                        <span className="block text-base font-bold text-blue-600 sm:text-2xl">
                          Chapterwise PYQs (2020 – 2026)
                        </span>
                      </h2>
                    </div>

                    <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white sm:px-5 sm:py-2 sm:text-sm">
                      Latest Year
                    </span>
                  </div>

                  <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
                    Get chapter-wise previous year question papers
                    for RBSE Class 12 {subjectName}. Covers 6+ Years
                    with solutions-ready PDFs.
                  </p>

                  {/* Metadata */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3 xl:grid-cols-4">
                    <InfoBox
                      icon="🗓️"
                      title="6+ Years"
                      subtitle="2020 – 2026"
                    />

                    <InfoBox
                      icon="📚"
                      title={`${data.chapters.length} Chapters`}
                      subtitle="Complete Coverage"
                    />

                    <InfoBox
                      icon="📖"
                      title="Hindi + English"
                      subtitle="Bilingual PDFs"
                    />

                    <InfoBox
                      icon="⬇️"
                      title="Instant Download"
                      subtitle="Access Anytime"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                    <Link
                      href={`/pyqs/class-12/${normalizedSlug}/2025`}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-700 active:scale-98 sm:px-5 sm:py-3.5 sm:text-base"
                    >
                      📚 Papers
                    </Link>

                    <Link
                      href={`/pyqs/class-12/${normalizedSlug}/2025`}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-slate-800 transition hover:bg-blue-50 active:scale-98 sm:px-5 sm:py-3.5 sm:text-base"
                    >
                      👁️ Sample
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* CHAPTER SECTION */}
            <ChapterList
              subject={subjectName}
              chapters={data.chapters}
              classLevel="class-12"
            />
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-5">

            {/* Help */}
            <SidebarCard title="🎧 Need Help?">
              <p className="text-sm leading-6 text-slate-500">
                Have questions? Our support team is here to help
                you with your PYQ purchase and downloads.
              </p>

              <Link
                href="/contact"
                className="mt-4 block rounded-xl border border-blue-500 px-4 py-3 text-center font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                Contact Support
              </Link>
            </SidebarCard>

            {/* Related Subjects */}
            <SidebarCard title="📚 Related Subjects">
              <div className="divide-y divide-slate-100">
                <RelatedSubject
                  name="Physics"
                  href="/pyqs/class-12/physics"
                  icon="⚛️"
                />
                <RelatedSubject
                  name="Chemistry"
                  href="/pyqs/class-12/chemistry"
                  icon="🧪"
                />
                <RelatedSubject
                  name="Mathematics"
                  href="/pyqs/class-12/mathematics"
                  icon="📐"
                />
                <RelatedSubject
                  name="Biology"
                  href="/pyqs/class-12/biology"
                  icon="🧬"
                />
                <RelatedSubject
                  name="Hindi"
                  href="/pyqs/class-12/hindi"
                  icon="📚"
                />
                <RelatedSubject
                  name="English"
                  href="/pyqs/class-12/english"
                  icon="📖"
                />
              </div>
            </SidebarCard>

          </aside>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

/* ============================================================
   COMPONENTS
============================================================ */

function InfoBox({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-2.5 sm:p-4">
      <div className="text-base sm:text-lg">
        {icon}
      </div>

      <p className="mt-1 truncate text-xs font-bold text-slate-900 sm:mt-2 sm:text-sm">
        {title}
      </p>

      <p className="mt-0.5 truncate text-[10px] text-slate-500 sm:mt-1 sm:text-xs">
        {subtitle}
      </p>
    </div>
  );
}

function SidebarCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-extrabold text-[#092653]">
        {title}
      </h2>

      <div className="mt-5">
        {children}
      </div>
    </div>
  );
}


function RelatedSubject({
  name,
  href,
  icon,
}: {
  name: string;
  href: string;
  icon: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between py-3 transition hover:text-blue-600"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
          {icon}
        </span>
        <span className="text-sm font-medium">{name}</span>
      </span>
      <span>›</span>
    </Link>
  );
}
