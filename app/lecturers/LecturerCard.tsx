import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import { Tag } from "@/components/ui";
import type { Lecturer } from "@/data/lecturers";
import LecturerContacts from "./LecturerContacts";

export default function LecturerCard({
  lecturer: l,
  featured = false,
}: {
  lecturer: Lecturer;
  /** Wider layout with a larger, preloaded portrait, for academic leadership. */
  featured?: boolean;
}) {
  const subtitle = [l.role, l.designation].filter(Boolean).join(" · ");

  return (
    <article
      className={`flex h-full flex-col items-center gap-4 rounded-2xl border border-divider bg-surface p-6 text-center shadow-sm transition hover:border-n500 hover:shadow-md motion-safe:hover:-translate-y-0.5 ${
        featured ? "sm:flex-row sm:items-start sm:text-left" : ""
      }`}
    >
      <ImageSlot
        src={l.photo}
        alt={`Portrait of ${l.name}`}
        placeholder="No photo yet"
        className={`shrink-0 ${featured ? "h-36 w-36" : "h-28 w-28"}`}
        sizes={featured ? "144px" : "112px"}
        priority={featured}
      />
      <div className="flex w-full min-w-0 flex-1 flex-col">
        <h3 className="text-[18px] font-bold leading-snug text-n900">
          <Link href={`/lecturers/${l.slug}`} className="text-n900 hover:text-med">
            {l.name}
          </Link>
        </h3>
        {subtitle && <p className="mt-1 text-sm text-n600">{subtitle}</p>}
        {l.departments && (
          <ul
            aria-label="Departments"
            className={`mt-3 flex flex-wrap justify-center gap-1.5 ${featured ? "sm:justify-start" : ""}`}
          >
            {l.departments.map((d) => (
              <li key={d}>
                <Tag tone="outline">{d}</Tag>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 border-t border-divider pt-4">
          <LecturerContacts lecturer={l} />
        </div>
      </div>
    </article>
  );
}
