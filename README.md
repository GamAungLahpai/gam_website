# my_web (portfolio)

A frontend-only developer portfolio built with **React + Vite** and styled with **Tailwind CSS**.

## Structure

- The app lives in `frontend/`.
- Static assets (videos, images, CV PDF) live in `frontend/public/`.

## Local development

```bash
cd frontend
npm install
npm run dev
```

## Build

```bash
cd frontend
npm run build
```

The production output is generated in `frontend/dist/`.

## Deploy

### Vercel

This repo includes a root `vercel.json` that builds the Vite app from `frontend/` and serves `frontend/dist`.

If you configure Vercel manually instead:

- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`

### GitHub Pages

This project also supports GitHub Pages. Static assets are referenced via `import.meta.env.BASE_URL` so they work on sub-path hosting.

## Content / assets

Add or replace these files in `frontend/public/` as needed:

- CV download:
	- `CV_Twe_He_Gam_Aung.pdf`
- Project videos:
	- `VisaSimulator.mp4`
	- `UrbanGo.mp4`
- NoteVault screenshots (used in the gallery):
	- `NoteVault.png`
	- `dashboard.png`
	- `notebook_management.png`
	- `notePage.png`
	- `ER_Diagram.png`
	- `Relational_Schema.png`
