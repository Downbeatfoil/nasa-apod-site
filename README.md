# Astro Tab

A custom new-tab style page that fetches NASA's Astronomy Picture of the Day (APOD) and shows today's title, image (or video), and explanation. Includes a date picker to browse past pictures.

Built for the Stardance "Give Your Website a Pulse" mission.

## Stack

Plain HTML + CSS + JS, bundled with Vite. No framework.

## Features

- Fetches live data from `https://api.nasa.gov/planetary/apod`
- Handles both image and video/YouTube media types
- Date picker to look up any past APOD
- Loading state and error handling
- Custom space-themed UI with CSS pseudo-elements, `clip-path` zigzag decorations, and Google Fonts (Orbitron + Space Mono)

## Running locally

```bash
npm install
npm run dev
```

Create a `.env` file (see `.env.example`) with:

```
VITE_NASA_API_KEY=your_actual_key_here
```

Get a free key at [api.nasa.gov](https://api.nasa.gov). The app falls back to NASA's public `DEMO_KEY` if none is set (rate-limited).

## Deployment

Deployed automatically to GitHub Pages via GitHub Actions on every push to `main` (see `.github/workflows/deploy.yml`). The API key is stored as a repository secret (`VITE_NASA_API_KEY`) and injected at build time — it's never committed to the repo.
