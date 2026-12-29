# Ahmad Nouval Alvino — Personal Portfolio

Portfolio pribadi berbasis React, TypeScript, Vite, dan Tailwind CSS v4 dengan gaya editorial modular.

## Fitur

- Profil, tentang saya, skill, proyek, pendidikan, dan kontak.
- Filter proyek berdasarkan teknologi + modal detail saat kartu diklik.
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

## Struktur Projek

## Struktur Project

```text
Portofolio/
├── docs/
│   └── screenshots/     
├── public/                   
│   ├── PotoProfil.webp
│   ├── ManajemenDataSiswa.webp
│   ├── WebPengingatTugas.webp
│   ├── the-last-night.webp
│   └── hobby-*.webp
├── src/
│   ├── assets/             
│   ├── components/        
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
│   │   └── portfolio.ts    
│   ├── App.tsx               
│   ├── App.css             
│   ├── index.css           
│   ├── refresh.css       
│   └── main.tsx              
