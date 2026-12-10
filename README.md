# Medora

Project Next.js (App Router) dengan TypeScript, Tailwind CSS, dan ESLint.

## Menjalankan

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka http://localhost:3000.

## Script

- `npm run dev` — development server
- `npm run build` — build production
- `npm run start` — jalankan hasil build
- `npm run lint` — cek lint

## Struktur

```
src/
  app/          # route & layout (App Router)
  components/   # komponen UI
  lib/          # helper / utilitas
  types/        # tipe TypeScript
public/         # aset statis
```
