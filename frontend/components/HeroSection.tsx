"use client";

import Link from "next/link";
import { useState } from "react";
import { Bricolage_Grotesque, Caveat } from "next/font/google";

/* ---------------------------------------------------------------
   Fonts
   - Bricolage Grotesque: headline + UI (characterful, very legible)
   - Caveat: handwriting, used ONLY for "student ink" on the paper
---------------------------------------------------------------- */
const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const hand = Caveat({ subsets: ["latin"], display: "swap" });

/* ---------------------------------------------------------------
   Sample content shown on the exam-paper preview.
   NOTE: illustrative only. Swap in real questions from your PYQ set.
---------------------------------------------------------------- */
const samplePapers = [
  {
    subject: "Physics",
    year: 2025,
    chapter: "Ray Optics",
    before: "Patle lens ke liye ",
    hit: "lens maker’s formula",
    after: " ki vyutpatti kijiye.",
    marks: 3,
    answer: "1/f = (n-1)(1/R1 - 1/R2)",
  },
  {
    subject: "Chemistry",
    year: 2024,
    chapter: "Electrochemistry",
    before: "",
    hit: "Nernst equation",
    after: " likhiye aur Daniell cell ka EMF gyaat kijiye.",
    marks: 3,
    answer: "E = E0 - (0.0591/n) log Q",
  },
  {
    subject: "Mathematics",
    year: 2023,
    chapter: "Applications of Derivatives",
    before: "f(x) = x³ − 6x² + 9x + 15 ke ",
    hit: "maxima aur minima",
    after: " gyaat kijiye.",
    marks: 4,
    answer: "x = 1 max, x = 3 min",
  },
] as const;

const stats = [
  { value: "13+", label: "Years of PYQs" },
  { value: "100%", label: "Free notes" },
  { value: "10–12", label: "RBSE classes" },
];

/* Shared class strings (complete strings so Tailwind's scanner picks them up) */
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2447F5]";

const stickerBtn =
  "inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#0F1B3D] px-6 py-4 text-base font-bold shadow-[4px_4px_0_#0F1B3D] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0F1B3D] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#0F1B3D] sm:w-auto";

/* ---------------------------------------------------------------
   Icons
---------------------------------------------------------------- */
function BookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20" />
    </svg>
  );
}

function PaperIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Exam-paper preview: the one memorable element of the hero.
   State lives here, so switching subjects only re-renders this
   small component instead of the whole home page.
---------------------------------------------------------------- */
function PaperPreview() {
  const [active, setActive] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const p = samplePapers[active];

  return (
    <div className="mx-auto w-full max-w-[370px] sm:max-w-[420px]">
      <div className="hero-paper relative">
        {/* sheets underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-[5deg] rounded-2xl border-2 border-[#0F1B3D] bg-[#BFD0FF]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -translate-x-1.5 translate-y-2 -rotate-[4deg] rounded-2xl border-2 border-[#0F1B3D] bg-white"
        />

        {/* top sheet */}
        <article
          key={active}
          className={`relative rounded-2xl border-2 border-[#0F1B3D] bg-white p-5 sm:p-6 ${
            swapped ? "hero-swap" : ""
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                RBSE Class 12 board paper
              </p>
              <h3 className="mt-0.5 text-3xl font-extrabold tracking-tight text-[#0F1B3D]">
                {p.subject}
              </h3>
            </div>
            <span className="rounded-lg bg-[#0F1B3D] px-3 py-1.5 text-base font-bold text-white">
              {p.year}
            </span>
          </div>

          {/* ruled question block */}
          <div className="hero-ruled mt-4 min-h-[112px] text-[15px] font-medium text-[#0F1B3D]">
            <span className="mr-1.5 font-extrabold text-[#2447F5]">Q.3</span>
            {p.before}
            <mark className="box-decoration-clone rounded-sm bg-[#FFE45C] px-0.5 text-inherit">
              {p.hit}
            </mark>
            {p.after}
            <span className="ml-1.5 whitespace-nowrap text-xs font-bold text-slate-500">
              [{p.marks} marks]
            </span>
          </div>

          {/* handwritten answer + red-pen marks */}
          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500">Ans.</p>
              <p
                className={`${hand.className} text-[24px] font-bold leading-none text-[#2447F5]`}
              >
                {p.answer}
              </p>
            </div>
            <span
              className={`${hand.className} shrink-0 -rotate-6 text-3xl font-bold leading-none text-[#E5484D]`}
            >
              {p.marks}/{p.marks}
            </span>
          </div>

          <div className="mt-4 flex items-center border-t-2 border-dashed border-slate-200 pt-3 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <BookIcon className="h-3.5 w-3.5" />
              {p.chapter}
            </span>
          </div>

          <span className="absolute -bottom-4 -right-3 -rotate-[8deg] rounded-lg border-2 border-[#E5484D] bg-white px-3 py-1 text-sm font-extrabold text-[#E5484D]">
            Solved
          </span>
        </article>
      </div>

      {/* subject switcher */}
      <div
        role="group"
        aria-label="Preview a sample paper"
        className="mt-9 flex flex-wrap justify-center gap-2"
      >
        {samplePapers.map((s, i) => (
          <button
            key={s.subject}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setSwapped(true);
            }}
            className={`rounded-full border-2 border-[#0F1B3D] px-4 py-2.5 text-sm font-bold transition-colors ${focusRing} ${
              i === active
                ? "bg-[#0F1B3D] text-white"
                : "bg-white text-[#0F1B3D] hover:bg-[#FFE45C]"
            }`}
          >
            {s.subject}
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs font-medium text-slate-500">
        Sample preview. Real papers are inside.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
export default function HeroSection() {
  return (
    <section
      className={`${display.className} relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#E9EFFF] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 md:min-h-0 lg:pb-24 lg:pt-20`}
    >
      <style>{`
        .hero-grid {
          background-image:
            linear-gradient(to right, rgba(36,71,245,0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(36,71,245,0.10) 1px, transparent 1px);
          background-size: 28px 28px;
          -webkit-mask-image: linear-gradient(to bottom, #000 75%, transparent);
          mask-image: linear-gradient(to bottom, #000 75%, transparent);
        }
        .hero-ruled {
          line-height: 28px;
          background-image: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 27px,
            rgba(36,71,245,0.16) 27px,
            rgba(36,71,245,0.16) 28px
          );
        }
        .hero-draw {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: hero-draw 0.8s 0.35s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        .hero-paper { animation: hero-drop 0.6s 0.15s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        .hero-swap  { animation: hero-swap 0.35s ease-out both; }
        @keyframes hero-draw { to { stroke-dashoffset: 0; } }
        @keyframes hero-drop {
          from { opacity: 0; transform: translateY(16px) rotate(-3deg); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes hero-swap {
          from { opacity: 0; transform: translateY(8px) rotate(-1.5deg); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-draw { animation: none; stroke-dashoffset: 0; }
          .hero-paper, .hero-swap { animation: none; }
        }
      `}</style>

      {/* graph-paper background, notebook margin line, soft colour washes */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3 -z-10 w-px bg-[#E5484D]/45 sm:left-6 lg:left-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#2447F5]/20 blur-3xl lg:h-[28rem] lg:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-8 -z-10 h-60 w-60 rounded-full bg-[#FFE45C]/40 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10">
        {/* copy + CTAs */}
        <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F1B3D] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0F1B3D] shadow-[2px_2px_0_#0F1B3D] sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            UnivGeeks, students ka platform
          </div>

          <h1 className="mt-6 text-[3.25rem] font-extrabold leading-[1.02] tracking-tight text-[#0F1B3D] sm:text-7xl lg:text-[5rem]">
            Ab Padhega
            <span className="relative block w-fit">
              Rajasthan
              <svg
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-3 left-0 w-full"
              >
                <path
                  className="hero-draw"
                  pathLength={1}
                  d="M2 8C30 2 50 2 75 7S125 12 150 6 200 1 225 6 275 11 298 4"
                  stroke="#2447F5"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base font-medium leading-relaxed text-[#33405F] sm:text-lg">
            Resources kisi ki majboori nahi, kisi ki padhai ki wajah banne
            chahiye.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/notes"
              className={`${stickerBtn} ${focusRing} bg-[#2447F5] text-white`}
            >
              <BookIcon />
              <span>Explore Notes</span>
            </Link>

            <Link
              href="/pyqs"
              className={`${stickerBtn} ${focusRing} bg-white text-[#0F1B3D]`}
            >
              <PaperIcon />
              <span>13+ Years PYQs</span>
            </Link>
          </div>
        </div>

        {/* exam-paper preview */}
        <div className="hidden md:block lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
          <PaperPreview />
        </div>

        {/* stats strip */}
        <dl className="grid grid-cols-3 divide-x-2 divide-[#0F1B3D] rounded-2xl border-2 border-[#0F1B3D] bg-white shadow-[4px_4px_0_#0F1B3D] lg:col-span-7 lg:row-start-2 lg:self-start">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse px-3 py-3.5 sm:px-5 sm:py-4"
            >
              <dt className="text-[11px] font-semibold text-slate-500 sm:text-sm">
                {s.label}
              </dt>
              <dd className="text-2xl font-extrabold tracking-tight text-[#0F1B3D] sm:text-3xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}