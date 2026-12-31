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
  /** Their page on mnu.edu.mv, where one exists. */
  profileUrl?: string;
  /** Path under /public. */
  photo?: string;
};

export const lecturers: Lecturer[] = [
  { slug: "sheeza-ali", name: "Dr. Sheeza Ali", title: "Dean, School of Medicine", department: "Pre-Clinical Studies and Medical Education", email: "sheeza.ali@mnu.edu.mv", officePhone: "334 6585", photo: "/lecturers/sheeza-ali.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-sheeza-ali/" },
  { slug: "kannan-subbaram", name: "Dr. Kannan Subbaram", title: "Assistant Professor · Acting Dean, School of Medicine", department: "Microbiology · Clinical Education", email: "kannan.subbaram@mnu.edu.mv", photo: "/lecturers/kannan-subbaram.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-kannan-subbaram/" },
  { slug: "aminath-huda", name: "Dr. Aminath Huda", title: "Senior Lecturer", department: "Pathology", email: "aminath.huda@mnu.edu.mv", photo: "/lecturers/aminath-huda.jpg", profileUrl: "https://mnu.edu.mv/personnel/dr-aminath-huda/" },
  { slug: "deepesh-budhathoki", name: "Dr. Deepesh Budhathoki", department: "Anatomy", email: "deepesh.budhathoki@mnu.edu.mv", photo: "/lecturers/deepesh-budhathoki.jpg" },
  { slug: "mashrurul-haque", name: "Dr. Mashrurul Haque", department: "Anatomy", email: "mashrurul.haque@mnu.edu.mv", photo: "/lecturers/mashrurul-haque.jpg" },
  { slug: "fahad-alam", name: "Dr. Fahad Alam", department: "Pathology", email: "fahad.alam@mnu.edu.mv", photo: "/lecturers/fahad-alam.jpg" },
  { slug: "shaistha-zubair", name: "Dr. Shaistha Zubair", department: "Public Health", email: "shaistha.zubair@mnu.edu.mv", photo: "/lecturers/shaistha-zubair.jpg" },
  { slug: "abdul-malik", name: "Dr. Abdul Malik", department: "Public Health", email: "abdul.malik@mnu.edu.mv", photo: "/lecturers/abdul-malik.jpg" },
  { slug: "parwez-ahmad", name: "Dr. Parwez Ahmad", department: "Pharmacology", email: "parwez.ahmad@mnu.edu.mv", photo: "/lecturers/parwez-ahmad.jpg" },
  { slug: "huria-parveen", name: "Dr. Huria Parveen", department: "Biochemistry", email: "huria.parveen@mnu.edu.mv", photo: "/lecturers/huria-parveen.jpg" },
  { slug: "waleed-arshad", name: "Dr. Waleed Arshad", department: "Pharmacology", email: "waleed.arshad@mnu.edu.mv", photo: "/lecturers/waleed-arshad.jpg" },
  { slug: "rijen-shrestha", name: "Dr. Rijen Shrestha", department: "Forensic Pathology", email: "rijen.shrestha@mnu.edu.mv", photo: "/lecturers/rijen-shrestha.jpg" },
  { slug: "punya-laxmi", name: "Dr. Punya Laxmi", department: "Physiology", email: "punya.laxmi@mnu.edu.mv", photo: "/lecturers/punya-laxmi.jpg" },
  { slug: "mehwish-qamar", name: "Dr. Mehwish Qamar", department: "Physiology", email: "mehwish.qamar@mnu.edu.mv", photo: "/lecturers/mehwish-qamar.jpg" },
];
