
export const profile = {
  name: "Ahmad Nouval Alvino",
  firstName: "Ahmad Nouval",
  lastName: "Alvino",
  role: "Junior Web Developer",
  school: "SMK PGRI Wlingi",
  class: "XI RPL 1",
  major: "Rekayasa Perangkat Lunak",
  location: "Jajagan, Jugo, Kesamben, Blitar, Jawa Timur",
  locationUrl: "https://www.google.com/maps/place/Jajagan,+Jugo,+Kec.+Kesamben,+Kabupaten+Blitar,+Jawa+Timur/@-8.1619668,112.3262245,15z/data=!3m1!4b1!4m6!3m5!1s0x2e7896752ba978e3:0xe4ef412cc59fbc20!8m2!3d-8.1646828!4d112.3367573!16s%2Fg%2F11g0gc9gyg?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  birthDate: "26-11-2009",
  email: "ahmadnouvalalvino2611@gmail.com", 
  phone: "087761825645",
  github: "https://github.com/ahmadnouvalalvino2611-alvizione",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/@kalivaro67",
  copyrightYear: "2026",  

  description:
    "Saya siswa Rekayasa Perangkat Lunak yang senang mengubah ide menjadi website modern, responsif, dan bermanfaat.",
  about: [
    "    Saya Ahmad Nouval Alvino, siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK PGRI Wlingi yang memiliki minat dalam pengembangan web. Saat ini, saya sedang memperkuat dasar-dasar HTML, CSS, dan MySQL sambil aktif mendalami framework Laravel untuk membangun aplikasi web yang dinamis, rapi, dan fungsional.",
    "Perjalanan saya di dunia pemrograman berawal dari rasa penasaran tentang bagaimana sebuah situs web bekerja di balik layar. Melalui tugas sekolah dan latihan mandiri yang rutin, saya terus mengasah kemampuan mulai dari mengatur routing, merancang tampilan dengan Blade, hingga mengelola database untuk mempersiapkan diri menghadapi tantangan di dunia kerja nyata."
  ]
};

export const content = {
  hero: {
    availability: "Available for learning & collaboration",
    greeting: "Halo, saya",
    tagline: "yang suka membuat hal sederhana terasa lebih baik.",
    projectsCta: "Lihat Proyek",
    contactCta: "Hubungi Saya",
    githubCta: "Lihat GitHub",
    avatarLabel: "RPL / 01",
    developerLabel: "Developer",
    developerCaption: "Creative & Curious",
    learningLabel: "Always Learning",
    learningCaption: "Building New Things"
  },
  sections: {
    about: { label: "01 / TENTANG", title: "Tentang", highlight: "Saya", description: "Deskripsi Mengenai Perjalanan Saya dalam Jurusan Rekayasa Perangkat Lunak." },
    skills: { label: "02 / KEAHLIAN", title: "Keahlian", highlight: "Saya", description: "Teknologi yang sedang saya pelajari dan gunakan." },
    projects: { label: "03 / PROYEK TERPILIH", title: "Hal-hal yang", highlight: "pernah saya buat.", description: "Eksperimen kecil yang terus berkembang menjadi pengalaman." },
    education: { label: "04 / PENDIDIKAN", title: "Riwayat Pendidikan", highlight: "Saya" },
    contact: { label: "05 / KONTAK", title: "Hubungi Saya.", description: "Punya pertanyaan, peluang kerja sama, atau ingin berdiskusi? Silakan hubungi saya melalui email.", cta: "Kirim Email", informationTitle: "Kontak Saya", followTitle: "Sosial Media Saya", emailLabel: "Email", phoneLabel: "Telepon", locationLabel: "Lokasi" }
  },
  projects: { filterAll: "All", caseStudy: "VIEW CASE STUDY ↗", modal: "CASE STUDY" },
  aboutHeading: ""
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Hobi", href: "#hobbies" },
  { label: "Tentang", href: "#about" },
  { label: "Keahlian", href: "#skills" },
  { label: "Proyek", href: "#projects" },
  { label: "Kontak", href: "#contact" }
];

export const services = [
  { number: "01", title: "Website Development", description: "Membangun website yang rapi, responsif, dan mudah digunakan." },
  { number: "02", title: "Interface Design", description: "Menyusun tampilan dengan hierarki visual yang jelas dan terasa personal." },
  { number: "03", title: "Continuous Learning", description: "Terus bereksperimen dengan teknologi untuk menghasilkan solusi yang lebih baik." }
];

export const hobbies = [
  { title: "Berlari", image: "/hobby-running.jpg" },
  { title: "Bermain Game", image: "/hobby-game.jpg" },
  { title: "Bermain Sepak Bola", image: "/hobby-sepakbola.jpg" },
  { title: "Voli", image: "/hobby-voli.jpg" }
];

const devIcon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

export const skills = [
  { name: "HTML", category: "Frontend", level: "Learning", icon: devIcon("html5") },
  { name: "CSS", category: "Frontend", level: "Learning", icon: devIcon("css3") },
  { name: "JavaScript", category: "Frontend", level: "Learning", icon: devIcon("javascript") },
  { name: "TypeScript", category: "Frontend", level: "Learning", icon: devIcon("typescript") },
  { name: "React", category: "Frontend", level: "Learning", icon: devIcon("react") },
  { name: "Adonis.js", category: "Backend", level: "Learning", icon: devIcon("adonisjs") },
  { name: "PHP", category: "Backend", level: "Learning", icon: devIcon("php") },
  { name: "Laravel", category: "Backend", level: "Learning", icon: devIcon("laravel") },
  { name: "MySQL", category: "Database", level: "Learning", icon: devIcon("mysql") },
  { name: "Python", category: "Programming", level: "Learning", icon: devIcon("python") },
  { name: "Git", category: "Tools", level: "Learning", icon: devIcon("git") }
];

export const projects = [
  {
    id: 1,
    title: "Web Pengingat Tugas",
    description:
      "Aplikasi web untuk mengingat dan mengelola daftar tugas agar lebih terorganisir.",
    detail: "Dibuat untuk membantu pelajar melihat prioritas tugas dalam satu tempat dengan alur yang sederhana.",
    image: "/WebPengingatTugas.png",
    tech: ["Adonis.js", "CSS", "JavaScript","EdgeDB"],
    status: "Dalam Pengembangan",
  },
  {
    id: 2,
    title: "Web Buku Tamu",
    description:
      "Aplikasi web untuk mengelola data buku tamu.",
    detail: "Project latihan Laravel dan Blade untuk belajar mengelola input, data, serta tampilan admin sederhana.",
    image: "/WebBukuTamu.png",
    tech: ["Laravel", "Blade","PHP"],
    status: "Project Latihan",
  },
  {
    id: 3,
    title: "Game Susun Kata",
    description:
      "Game edukasi sederhana untuk melatih kemampuan menyusun huruf menjadi sebuah kata.",
    detail: "Eksperimen game edukasi yang menekankan interaksi singkat, feedback langsung, dan pengalaman bermain yang ringan.",
    image: "/GameConstruct.png",
    tech: ["Construct 3"],
    status: "Project Latihan",
  },
  {
    id: 4,
    title: "Undangan Wedding",
    description: "Undangan pernikahan digital bernuansa Jawa.",
    detail: "Saya menggunakan HTML untuk menyusun isi undangan dan CSS untuk menata tampilannya.",
    features: ["Undangan digital", "Tampilan bernuansa Jawa"],
    image: "",
    tech: ["HTML", "CSS"],
    status: "Demo tersedia",
    repo: "https://github.com/ahmadnouvalalvino2611-alvizione/Undangan-Wedding",
    demo: "https://undangan-wedding-jawa.vercel.app/",
    featured: false,
  }
];

export const education = [
  {
    school: "SD Negeri Jugo 03",
    major: "Kelas : 1-6",
    year: "2016-2022",
  },
  {
    school: "SMP Negeri 1 Kesamben",
    major: "Kelas : 7-9",
    year: "2022-2025",
  },
  {
    school: "SMK PGRI Wlingi",
    major: "Kelas XI",
    year: "2025 - Saat Ini",
    description: "Jurusan : Rekayasa Perangkat Lunak 1",
  }
];
