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
| ![Beranda](./docs/screenshots/01-home.png) | ![Hobi](./docs/screenshots/02-hobbies.png) |

| Tentang | Keahlian |
| --- | --- |
| ![Tentang](./docs/screenshots/03-about.png) | ![Keahlian](./docs/screenshots/04-skills.png) |

| Proyek | Pendidikan |
| --- | --- |
| ![Proyek](./docs/screenshots/05-projects.png) | ![Pendidikan](./docs/screenshots/06-education.png) |

![Kontak dan footer](./docs/screenshots/07-contact-footer.png)

## Struktur data

Semua konten utama website dikelola dari `src/data/portfolio.ts`.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
