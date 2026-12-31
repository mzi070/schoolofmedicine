export type Lecturer = {
  slug: string;
  name: string;
  email: string;
  /** Office landline only, never a personal number. */
  officePhone?: string;
  /** School-wide leadership post. Anyone with one appears under Academic leadership. */
  role?: string;
  /** Academic rank, only where the university or the school has given it. */
  designation?: string;
  departments?: string[];
  teaches?: string;
  /** Their page on mnu.edu.mv, where one exists. */
  profileUrl?: string;
  /** Path under /public. */
  photo?: string;
};

export const lecturers: Lecturer[] = [
  { slug: "sheeza-ali", name: "Dr. Sheeza Ali", role: "Dean, School of Medicine", departments: ["Pre-Clinical Studies and Medical Education"], email: "sheeza.ali@mnu.edu.mv", officePhone: "334 6585", photo: "/lecturers/sheeza-ali.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-sheeza-ali/" },
  { slug: "kannan-subbaram", name: "Dr. Kannan Subbaram", role: "Acting Dean, School of Medicine", designation: "Assistant Professor", departments: ["Microbiology", "Clinical Education"], email: "kannan.subbaram@mnu.edu.mv", photo: "/lecturers/kannan-subbaram.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-kannan-subbaram/" },
  { slug: "aminath-huda", name: "Dr. Aminath Huda", designation: "Senior Lecturer", departments: ["Pathology"], email: "aminath.huda@mnu.edu.mv", photo: "/lecturers/aminath-huda.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-aminath-huda/" },
  { slug: "deepesh-budhathoki", name: "Dr. Deepesh Budhathoki", departments: ["Anatomy"], email: "deepesh.budhathoki@mnu.edu.mv", photo: "/lecturers/deepesh-budhathoki.jpg" },
  { slug: "mashrurul-haque", name: "Dr. Mashrurul Haque", departments: ["Anatomy"], email: "mashrurul.haque@mnu.edu.mv", photo: "/lecturers/mashrurul-haque.jpg" },
  { slug: "fahad-alam", name: "Dr. Fahad Alam", departments: ["Pathology"], email: "fahad.alam@mnu.edu.mv", photo: "/lecturers/fahad-alam.jpg" },
  { slug: "shaistha-zubair", name: "Dr. Shaistha Zubair", departments: ["Public Health"], email: "shaistha.zubair@mnu.edu.mv", photo: "/lecturers/shaistha-zubair.jpg" },
  { slug: "abdul-malik", name: "Dr. Abdul Malik", departments: ["Public Health"], email: "abdul.malik@mnu.edu.mv", photo: "/lecturers/abdul-malik.jpg" },
  { slug: "parwez-ahmad", name: "Dr. Parwez Ahmad", departments: ["Pharmacology"], email: "parwez.ahmad@mnu.edu.mv", photo: "/lecturers/parwez-ahmad.jpg" },
  { slug: "huria-parveen", name: "Dr. Huria Parveen", departments: ["Biochemistry"], email: "huria.parveen@mnu.edu.mv", photo: "/lecturers/huria-parveen.jpg" },
  { slug: "waleed-arshad", name: "Dr. Waleed Arshad", departments: ["Pharmacology"], email: "waleed.arshad@mnu.edu.mv", photo: "/lecturers/waleed-arshad.jpg" },
  { slug: "rijen-shrestha", name: "Dr. Rijen Shrestha", departments: ["Forensic Pathology"], email: "rijen.shrestha@mnu.edu.mv", photo: "/lecturers/rijen-shrestha.jpg" },
  { slug: "punya-laxmi", name: "Dr. Punya Laxmi", departments: ["Physiology"], email: "punya.laxmi@mnu.edu.mv", photo: "/lecturers/punya-laxmi.jpg" },
  { slug: "mehwish-qamar", name: "Dr. Mehwish Qamar", departments: ["Physiology"], email: "mehwish.qamar@mnu.edu.mv", photo: "/lecturers/mehwish-qamar.jpg" },
];

export const leadership = lecturers.filter((l) => l.role);

export const departments = [...new Set(lecturers.flatMap((l) => l.departments ?? []))].sort();

export const designations = [...new Set(lecturers.flatMap((l) => l.designation ?? []))].sort();

export function lecturerBySlug(slug: string) {
  return lecturers.find((l) => l.slug === slug);
}

/** Every word of the query must appear somewhere in the record. Empty filters match everyone. */
export function filterLecturers(query: string, department: string, designation: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return lecturers.filter((l) => {
    const text = [l.name, l.email, l.role, l.designation, ...(l.departments ?? []), l.teaches]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return (
      (!department || l.departments?.includes(department)) &&
      (!designation || l.designation === designation) &&
      words.every((w) => text.includes(w))
    );
  });
}
