"use client";

import { useState } from "react";
import { departments, designations, filterLecturers, lecturers } from "@/data/lecturers";
import LecturerCard from "./LecturerCard";

const field =
  "w-full rounded-full border border-n400 bg-bg px-5 py-3 text-[15px] text-ink placeholder:text-n500 focus:border-med";
const label = "mb-1.5 block text-xs font-bold uppercase tracking-[0.06em] text-n600";

export default function FacultyDirectory() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const results = filterLecturers(query, department, designation);
  const filtered = Boolean(query || department || designation);

  function clear() {
    setQuery("");
    setDepartment("");
    setDesignation("");
  }

  return (
    <>
      <div role="search" className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <label>
          <span className={label}>Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, department or email"
            className={field}
          />
        </label>
        <label>
          <span className={label}>Department</span>
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className={field}>
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Designation</span>
          <select value={designation} onChange={(e) => setDesignation(e.target.value)} className={field}>
            <option value="">All designations</option>
            {designations.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 text-[13px] text-n600">
        Designations are listed only for lecturers whose rank is published.
      </p>

      <div className="mt-6 mb-4 flex min-h-8 flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-n600">
          Showing {results.length} of {lecturers.length} lecturers
        </p>
        {filtered && (
          <button
            type="button"
            onClick={clear}
            className="rounded-full border border-n400 px-4 py-1.5 text-[13px] font-semibold text-n800 transition-colors hover:border-med hover:bg-med-200"
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-n400 p-8 text-center text-[15px] text-n600">
          No lecturer matches that. Try another word or clear the filters.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => (
            <li key={l.slug}>
              <LecturerCard lecturer={l} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
