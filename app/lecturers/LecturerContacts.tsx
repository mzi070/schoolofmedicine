import type { Lecturer } from "@/data/lecturers";

const link = "font-semibold text-n900 hover:text-med";

/** Email, office phone and university profile, for whichever of them a lecturer has. */
export default function LecturerContacts({ lecturer: l }: { lecturer: Lecturer }) {
  return (
    <ul className="grid gap-1.5 text-[13px] text-n600">
      <li>
        <a href={`mailto:${l.email}`} className={`${link} break-all`}>
          {l.email}
        </a>
      </li>
      {l.officePhone && (
        <li>
          Office:{" "}
          <a href={`tel:+960${l.officePhone.replace(/\s/g, "")}`} className={link}>
            {l.officePhone}
          </a>
        </li>
      )}
      {l.profileUrl && (
        <li>
          <a href={l.profileUrl} target="_blank" rel="noopener noreferrer" className={link}>
            University profile <span aria-hidden="true">↗</span>
            <span className="sr-only">of {l.name} (opens in a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  );
}
