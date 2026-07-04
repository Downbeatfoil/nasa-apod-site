# Devlog

## Day 1

Followed the Stardance "Give Your Website a Pulse" guide to scaffold a Vite vanilla JS project, wire up the NASA APOD API, and build the fetch/render logic (loading state, image/video handling, error handling).

Styled the page with a dark space theme: CSS pseudo-elements (`body::before`/`::after`) with `clip-path: polygon()` to create zigzag side decorations, Google Fonts (Orbitron for headings, Space Mono for body text), and a responsive layout that hides the decorations below 600px.

Added a date picker as an extra feature beyond the base guide so users can browse past APOD entries, not just today's.

Set up `vite.config.js` with the correct `base` path, added a GitHub Actions workflow to build and deploy to GitHub Pages on push to `main`, and stored the NASA API key as a GitHub Actions secret so it never touches the repo. Used NASA's public `DEMO_KEY` as a fallback for local development so the project works out of the box.
