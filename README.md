# Noor Academy School ERP + LMS

স্কুলের সব কাজ, এক জায়গায়। Bengali-first school ERP with LMS.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://noor-academy-erp-demo.vercel.app)
[![CI](https://github.com/abdullahalhadi325-svg/noor-academy-erp/actions/workflows/ci.yml/badge.svg)](https://github.com/abdullahalhadi325-svg/noor-academy-erp/actions/workflows/ci.yml)

**Live demo:** https://noor-academy-erp-demo.vercel.app

> **Concept Project.** This is a portfolio concept demo built by Abdullah Al Hadi.
> All names, numbers and records are sample data stored in your browser
> (localStorage). No real client, revenue or payment is involved.

## Features

- Admin / Teacher / Parent roles (parent bound to one student)
- Public admission form; approval creates student + fee invoice
- Attendance with large Present / Late / Absent controls
- Fees with partial collection, due list and printable receipt
- Marks entry with automatic grade/GPA, merit list and result card
- Class routine and notice board
- LMS lessons, quizzes with instant score and progress
- Bangla / English toggle, guided tour and Reset Demo

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 4
- Framer Motion
- Mobile-first UI (bottom navigation, bottom sheets), fully usable on desktop

## Run locally

```bash
npm ci
npm run dev
```

## Test & build

```bash
npm test
npm run build
```

## Project structure

```
src/          app source (views, components, lib/calc + lib/data)
tests/        calculation tests (node tests/calc.test.mjs)
docs/         design system notes
public/       static assets
```

## Roadmap

Production version would add a real backend (Supabase/Postgres), authentication,
multi-user sync and payment integration. The current demo keeps data per-browser
behind a data-layer abstraction so that swap stays clean.

## Author

**Abdullah Al Hadi** — founder, developer, marketer.
Portfolio: https://abdullahalhadi.vercel.app

Concept demo by Abdullah Al Hadi. All rights reserved.
