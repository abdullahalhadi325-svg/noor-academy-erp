<div align="center">

<img src="docs/banner.png" alt="Noor Academy ERP + LMS" width="100%">

# Noor Academy ERP + LMS

**Bengali-first school and madrasa system** · স্কুলের সব কাজ, এক সিস্টেমে

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open-2ea44f?style=for-the-badge)](https://noor-academy-erp-demo.vercel.app)
[![CI](https://github.com/abdullahalhadi325-svg/noor-academy-erp/actions/workflows/ci.yml/badge.svg)](https://github.com/abdullahalhadi325-svg/noor-academy-erp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/abdullahalhadi325-svg/noor-academy-erp?style=for-the-badge)](https://github.com/abdullahalhadi325-svg/noor-academy-erp/releases)
![React](https://img.shields.io/badge/React-Vite-61dafb?style=for-the-badge&logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Concept](https://img.shields.io/badge/Concept_Project-Sample_Data-f59e0b?style=for-the-badge)

</div>

> **Honest label:** this is a concept project by Abdullah Al Hadi with sample data stored in your browser. It is not a live client system, and that honesty is part of the offer.

## Screenshots

<div align="center"><img src="docs/screenshots/mobile-landing.webp" width="260" alt="mobile-landing"> | <img src="docs/screenshots/mobile-result.webp" width="260" alt="mobile-result"> | <img src="docs/screenshots/desktop-dashboard.webp" width="260" alt="desktop-dashboard"></div>

## Why this exists

Admission, attendance, fees and results usually live in separate registers. Noor Academy joins them, with a parent view and LMS, in Bengali first.

## Features

| | |
|---|---|
| ✅ | Admission form; approval creates student, roll and fee invoice |
| ✅ | Attendance with large Present / Late / Absent controls |
| ✅ | Fees, partial collection, due list and printable receipt |
| ✅ | Marks with automatic BD grade and GPA, merit list, result card |
| ✅ | Routine, notices and LMS lessons with scored quizzes |
| ✅ | Admin, Teacher and Parent roles with real permissions |

## Try the guided tour

1. Submit an admission
2. Approve it as Admin
3. Collect part of the fee
4. Enter marks and publish results
5. Open the parent result and LMS quiz

Open the [live demo](https://noor-academy-erp-demo.vercel.app) — no password, pick a role and start. Use **Reset Demo** any time to restore sample data.

## Tech stack

React · Vite · Tailwind CSS · Framer Motion · localStorage data layer · GitHub Actions CI and release builds · Vercel hosting

## Architecture

```mermaid
flowchart LR
  UI[Mobile-first UI] --> Store[Shared store]
  Store --> Calc[Calculation helpers]
  Store --> LS[(localStorage)]
  Calc --> Reports[Dashboard and reports]
  Store -. production .-> API[Supabase / REST API]
```

## API and data

Helpers cover BD grade/GPA calculation, fee due and partial collection, attendance summaries, merit ordering and quiz scoring. Seed data: 24 students, 8 teachers, 6 subjects, 3 LMS courses, persisted via localStorage data layer.

There are **no fake HTTP endpoints** in this demo. Production path: replace the data layer with Supabase tables and row-level security, real authentication, and server-side validation, keeping the same calculation helpers. See [API and Data](wiki/API-and-Data.md) in the wiki pages prepared with this repo.

## Getting started

```bash
git clone https://github.com/abdullahalhadi325-svg/noor-academy-erp.git
cd noor-academy-erp
npm ci
npm run dev
```

## Testing

```bash
npm test   # 9 calculation test groups
npm run build
```

CI runs tests and build on every push; releases attach a built `dist` zip.

## Project structure

```text
src/          UI, views and components
src/lib/      data layer, seed data, calculation helpers
tests/        calculation tests
docs/         design system, banner, screenshots
.github/      CI and release workflows
```

## Roadmap

- [ ] Supabase backend with authentication and row-level security
- [ ] Multi-device sync and audit log
- [ ] Production deployment guide

## Author

**Abdullah Al Hadi** — founder, developer and marketer from Bangladesh.
[Portfolio](https://abdullahalhadi.vercel.app) · [GitHub](https://github.com/abdullahalhadi325-svg)

## Licence

No licence file: copyright retained by Abdullah Al Hadi. Ask before reuse.

<div align="center"><sub>Designed & Developed by Abdullah Al Hadi</sub></div>
