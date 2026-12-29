# Ahmad Nouval Alvino — Personal Portfolio

Portfolio pribadi berbasis React, TypeScript, Vite, dan Tailwind CSS v4 dengan gaya editorial modular.

## Fitur

- Profil, tentang saya, skill, proyek, pendidikan, dan kontak.
- Filter proyek berdasarkan teknologi + modal detail saat kartu diklik.
- Toggle light/dark mode dengan preferensi tersimpan di browser.
- Responsive untuk mobile 375px, tablet, dan desktop.

## Install & Run

```bash
npm install
npm run dev
```

## Validasi production

```bash
npm run lint
npm run build
```

## Screenshot & Demo

Demo production: [portofolio-alvino-five.vercel.app](https://portofolio-alvino-five.vercel.app/)

### Preview halaman

| Beranda | Hobi |
| --- | --- |
| ![Beranda](./docs/screenshots/01-home.webp) | ![Hobi](./docs/screenshots/02-hobbies.webp) |

| Tentang | Keahlian |
| --- | --- |
| ![Tentang](./docs/screenshots/03-about.webp) | ![Keahlian](./docs/screenshots/04-skills.webp) |

| Proyek | Pendidikan |
| --- | --- |
| ![Proyek](./docs/screenshots/05-projects.webp) | ![Pendidikan](./docs/screenshots/06-education.webp) |

![Kontak dan footer](./docs/screenshots/07-contact-footer.webp)

## Struktur data

Semua konten utama website dikelola dari `src/data/portfolio.ts`.

## Struktur Project

```text
Portofolio/
├── docs/
│   └── screenshots/          # Screenshot halaman untuk README
├── public/                   # Gambar dan aset publik website
│   ├── PotoProfil.webp
│   ├── WebBukuTamu.webp
│   ├── WebPengingatTugas.webp
│   ├── the-last-night.webp
│   └── hobby-*.webp
├── src/
│   ├── assets/               # Asset internal (saat ini tidak digunakan)
│   ├── components/           # Komponen halaman portfolio
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Hobbies.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts       # Data profil, skill, proyek, dan pendidikan
│   ├── App.tsx                 # Root layout aplikasi
│   ├── App.css                 # Style utama aplikasi
│   ├── index.css               # Style global
│   ├── refresh.css             # Style visual tambahan portfolio
│   └── main.tsx                # Entry point React
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

