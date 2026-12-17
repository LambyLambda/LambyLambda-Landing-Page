# LAM by Lambda — public website

Separate project (own repo). It only talks to the Academy backend through two public endpoints:
`GET /api/v1/public/courses` (course cards and the form's course list), `GET /api/v1/public/courses/:id/curriculum` (the course popup: levels, sessions, objectives from the latest published curriculum) and `POST /api/v1/public/applications` (the apply form).
Applications appear in the Academy system under Admissions, exactly like the old `/apply` page.

## Run locally
```
npm install
cp .env.example .env      # defaults work with the local backend on port 5000
npm run dev               # http://localhost:5174
```
Backend `.env` must allow this origin: `PUBLIC_FORM_ORIGINS=http://localhost:5174` (only needed when `VITE_API_BASE` points to another host; the dev proxy needs nothing).

## Deploy (cPanel, static)
1. Create `.env` with `VITE_API_BASE=https://academyaip.youthverses.com/api/v1` (your backend address) and your contact details.
2. `npm run build`, then upload the contents of `dist/` to the website's `public_html` (or sub-domain folder).
3. On the backend (Setup Node.js App → environment variables) set `PUBLIC_FORM_ORIGINS=https://your-website-domain` (comma-separated for several) and **Restart**.
4. If the backend has `PUBLIC_FORM_API_KEY`, put the same value in `VITE_PUBLIC_FORM_API_KEY` before building.

## Edit
- Text (Arabic + English): `src/i18n.js`. Sample marketing copy there (why LAM, FAQ) is a placeholder: change it to your real wording.
- Colors: variables at the top of `src/styles.css` (`--blue #1e4fd0`, `--yellow #ffb800`, `--coral #ff6b6b`).
- Mascot: `src/components/Owl.jsx` (SVG, moods `wave` / `happy`). Logo mark: `src/assets/`.
- Contact links in the footer come from `VITE_WHATSAPP`, `VITE_PHONE`, `VITE_EMAIL`, `VITE_FACEBOOK`, `VITE_INSTAGRAM`.
- Courses shown are the ACTIVE courses of the Academy system; their name, description, ages and delivery mode come from there.

**Backend update needed:** the course popup uses the new `/public/courses/:id/curriculum` endpoint, so upload the latest `server/src/modules/applications/public.routes.js` to the backend and restart it. Outcomes in the popup are the session objectives written on the course's curriculum page; nothing is shown until a curriculum version is published.

## Photos and reviews
- Class photos: copy images to `public/classes/` and list them in `GALLERY` in `src/content.js`. Until then the section shows owl illustrations.
- Reviews: add real, permitted parent feedback to `REVIEWS` in `src/content.js`. The section stays hidden while the list is empty.
- The "gains", "how we teach", "platform" and "why LAM" wording is a first draft in `src/i18n.js`: please review it.
