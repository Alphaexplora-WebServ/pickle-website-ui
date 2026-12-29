# pickle-website-ui

Court showcase and booking website. React, TypeScript, Tailwind CSS, MVVM per `../mvvm-structure.md`.

## Run
    npm install
    npm run dev          # http://localhost:5173

Without `VITE_API_URL` the site runs on sample data kept in your browser (any admin email and password work).
To use the real API, copy `.env.example` to `.env`, set `VITE_API_URL=http://localhost:4000/api`, and restart.
**Set it before deploying.** A build without it is a demo that saves no real bookings.

## Pages
`/`, `/courts`, `/book`, `/privacy`, `/admin/login`, `/admin` (bookings), `/admin/courts`, `/admin/gallery`, `/admin/settings`

Your web host must send every path to `index.html`, or refreshing `/book` shows a 404.

## Structure
    src/features/<page>/{viewModels,views}
    src/shared/{models,hooks,utils,components}

One difference from the guide: `Book.tsx` calls its ViewModel once and passes it to its two sections,
because both edit the same booking.

## Placeholders to replace
Business name, contacts, hours and payment numbers: Admin > Settings. Courts, rates and photos: Admin > Courts.
The tab icon is `public/favicon.svg`; the default page title is in `index.html`.
