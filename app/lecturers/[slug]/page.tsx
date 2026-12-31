import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import { PageTitle, Tag } from "@/components/ui";
import { lecturerBySlug, lecturers } from "@/data/lecturers";
import LecturerContacts from "../LecturerContacts";

export const dynamicParams = false;

export function generateStaticParams() {
  return lecturers.map((l) => ({ slug: l.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const l = lecturerBySlug(slug);
  if (!l) return { title: "Lecturer not found" };
  const about = [l.role, l.designation, ...(l.departments ?? [])].filter(Boolean).join(", ");
  const description = `${l.name}${about ? ` — ${about}` : ""}. MNU School of Medicine.`;
  return {
    title: l.name,
    description,
    alternates: { canonical: `/lecturers/${l.slug}` },
    openGraph: { title: l.name, description, type: "profile", images: l.photo ? [l.photo] : undefined },
  };
}

export default async function LecturerPage({ params }: Params) {
  const { slug } = await params;
  const l = lecturerBySlug(slug);
  if (!l) notFound();

  const facts = [
    { label: "School role", value: l.role },
    { label: "Designation", value: l.designation },
    { label: "Teaches", value: l.teaches },
  ].filter((f) => f.value);

  return (
    <main className="mx-auto max-w-[760px] px-6 py-12">
      <Link href="/lecturers" className="font-semibold text-med-700 no-underline hover:underline">
        ← All lecturers
      </Link>

      <article className="mt-6 flex flex-col items-center gap-8 rounded-3xl border border-divider bg-surface p-6 text-center shadow-sm sm:flex-row sm:items-start sm:p-10 sm:text-left">
        <ImageSlot
          src={l.photo}
          alt={`Portrait of ${l.name}`}
          placeholder="No photo yet"
          className="h-44 w-44 shrink-0"
          sizes="176px"
          priority
        />
        <div className="min-w-0 flex-1">
          <div className="-mt-4">
            <PageTitle>{l.name}</PageTitle>
          </div>
          {l.departments && (
            <ul aria-label="Departments" className="flex flex-wrap justify-center gap-1.5 sm:justify-start">
              {l.departments.map((d) => (
                <li key={d}>
                  <Tag tone="outline">{d}</Tag>
                </li>
              ))}
            </ul>
          )}
          {facts.length > 0 && (
            <dl className="mt-6 grid gap-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs uppercase tracking-[0.06em] text-n600">{f.label}</dt>
                  <dd className="mt-0.5 font-bold text-n900">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-6 border-t border-divider pt-6">
            <LecturerContacts lecturer={l} />
          </div>
        </div>
      </article>
    </main>
  );
}
