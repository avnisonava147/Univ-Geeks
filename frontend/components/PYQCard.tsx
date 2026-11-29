
import Link from "next/link";

type PYQCardProps = {
  subject: string;
  className?: string;
  classLevel?: "class-10" | "class-12";
  years: number[];
  thumbnail: string;
};

export default function PYQCard({
  subject,
  className = "Class 12",
  classLevel = "class-12",
  years,
  thumbnail,
}: PYQCardProps) {
  const latestYear = Math.max(...years);
  const oldestYear = Math.min(...years);

  const subjectSlug = subject.toLowerCase().replace(/\s+/g, "-");
  const subjectHref = `/pyqs/${classLevel}/${subjectSlug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Thumbnail */}
      <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-slate-100">
        <img
          src={thumbnail}
          alt={`${className} ${subject} PYQ`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-fill"
        />

        {/* Class Badge */}
        <div className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-md">
          {className}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {className} {subject}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            RBSE | Previous Year Question Papers
          </p>
        </div>

        {/* Years Info */}
        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl bg-blue-50 px-3 py-3 sm:px-4 sm:py-4">
          <div>
            <p className="text-xs font-bold text-slate-900 sm:text-sm">
              {years.length} Years of PYQs
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {oldestYear} - {latestYear}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">Latest</p>

            <p className="text-lg font-bold text-blue-600">
              {latestYear}
            </p>
          </div>
        </div>

        {/* Button */}
        <Link
          href={subjectHref}
          className="mt-4 block w-full rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white transition-colors duration-300 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
        >
          View Papers →
        </Link>

      </div>
    </article>
  );
}
