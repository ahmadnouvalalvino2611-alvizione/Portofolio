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
| ![Beranda](./docs/screenshots/01-home.png) | ![Hobi](./docs/screenshots/02-hobbies.png) |

| Tentang | Keahlian |
| --- | --- |
| ![Tentang](./docs/screenshots/03-about.png) | ![Keahlian](./docs/screenshots/04-skills.png) |

| Proyek | Pendidikan |
| --- | --- |
| ![Proyek](./docs/screenshots/05-projects.png) | ![Pendidikan](./docs/screenshots/06-education.png) |

![Kontak dan footer](./docs/screenshots/07-contact-footer.png)

## Struktur Projek

## Struktur Project

```text
Portofolio/
├── docs/
│   └── screenshots/     
├── public/                   
│   ├── PotoProfil.png
│   ├── WebBukuTamu.png
│   ├── WebPengingatTugas.png
│   ├── GameConstruct.png
│   └── hobby-*.jpg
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
