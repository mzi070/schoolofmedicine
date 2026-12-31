export type Lecturer = {
  slug: string;
  name: string;
  email: string;
  /** Office landline only, never a personal number. */
  officePhone?: string;
  /** School-wide role, such as Dean. */
  title?: string;
  department?: string;
  teaches?: string;
  /** Path under /public. */
  photo?: string;
};

export const lecturers: Lecturer[] = [
  { slug: "sheeza-ali", name: "Dr. Sheeza Ali", title: "Dean, School of Medicine", email: "sheeza.ali@mnu.edu.mv", officePhone: "334 6585", photo: "/lecturers/sheeza-ali.jpg" },
  { slug: "kannan-subbaram", name: "Dr. Kannan Subbaram", title: "Acting Dean, School of Medicine", department: "Microbiology", email: "kannan.subbaram@mnu.edu.mv", photo: "/lecturers/kannan-subbaram.jpg" },
  { slug: "aminath-huda", name: "Dr. Aminath Huda", department: "Pathology", email: "aminath.huda@mnu.edu.mv", photo: "/lecturers/aminath-huda.jpg" },
  { slug: "deepesh-budhathoki", name: "Dr. Deepesh Budhathoki", department: "Anatomy", email: "deepesh.budhathoki@mnu.edu.mv" },
  { slug: "haque", name: "Dr. Haque", department: "Anatomy", email: "mashrurul.haque@mnu.edu.mv" },
  { slug: "fahad-alam", name: "Dr. Fahad Alam", department: "Pathology", email: "fahad.alam@mnu.edu.mv" },
  { slug: "shaistha-zubair", name: "Dr. Shaistha Zubair", department: "Public Health", email: "shaistha.zubair@mnu.edu.mv" },
  { slug: "abdul-malik", name: "Dr. Abdul Malik", department: "Public Health", email: "abdul.malik@mnu.edu.mv" },
  { slug: "parwez-ahmad", name: "Dr. Parwez Ahmad", department: "Pharmacology", email: "parwez.ahmad@mnu.edu.mv" },
  { slug: "huria-parveen", name: "Dr. Huria Parveen", department: "Biochemistry", email: "huria.parveen@mnu.edu.mv" },
  { slug: "waleed-arshad", name: "Dr. Waleed Arshad", department: "Pharmacology", email: "waleed.arshad@mnu.edu.mv" },
  { slug: "rijen-shrestha", name: "Dr. Rijen Shrestha", department: "Forensic Pathology", email: "rijen.shrestha@mnu.edu.mv" },
  { slug: "punya-laxmi", name: "Dr. Punya Laxmi", department: "Physiology", email: "punya.laxmi@mnu.edu.mv" },
  { slug: "mehwish-qamar", name: "Dr. Mehwish Qamar", email: "mehwish.qamar@mnu.edu.mv" },
];
