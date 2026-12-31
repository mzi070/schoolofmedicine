import type { Metadata } from "next";
import { departments, leadership, lecturers } from "@/data/lecturers";
import FacultyDirectory from "./FacultyDirectory";
import LecturerCard from "./LecturerCard";

export const metadata: Metadata = {
  title: "Who teaches you",
  description:
    "Lecturers at the MNU School of Medicine — names, departments and how to reach them.",
};

const heading = "mb-6 font-heading text-[clamp(1.5rem,3.4vw,1.9rem)] text-n900";

export default function LecturersPage() {
  const stats = [
    { value: lecturers.length, label: "Faculty listed" },
    { value: departments.length, label: "Departments" },
  ];

  return (
    <main className="mx-auto max-w-[1120px] px-6 py-12">
      <header className="rounded-3xl bg-brand px-6 py-10 text-n100 sm:px-10 sm:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.1em]">Faculty directory</p>
        <h1 className="mt-3 font-heading text-[clamp(1.95rem,5.6vw,2.875rem)] leading-[1.08] text-pretty">
          Who teaches you
        </h1>
        <p className="mt-4 max-w-[38em] text-[16px] leading-relaxed sm:text-[17px]">
          The doctors behind the MD programme. Find them by name or department, then email them — they
          answer, and asking early is normal.
        </p>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t border-n100/30 pt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm">{s.label}</dt>
              <dd className="font-heading text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section aria-labelledby="leadership" className="mt-14">
        <h2 id="leadership" className={heading}>
          Academic leadership
        </h2>
        <ul className="grid gap-4 lg:grid-cols-2">
          {leadership.map((l) => (
            <li key={l.slug}>
              <LecturerCard lecturer={l} featured />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="directory" className="mt-14">
        <h2 id="directory" className={heading}>
          All faculty
        </h2>
        <FacultyDirectory />
      </section>
    </main>
  );
}
