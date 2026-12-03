# Nasrullah Dilshad — Portfolio (HTML, CSS & JavaScript)

A responsive static portfolio built with plain HTML5, CSS3 and Vanilla JavaScript. No React, Vite, npm install or build step required.

## Run locally
Open `index.html` in your browser, or use VS Code Live Server.

## Deploy to Vercel
1. Upload this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Framework Preset: **Other**.
4. Build Command: leave empty.
5. Output Directory: `.` (root).
6. Deploy.

## Enable the AI chatbot
The frontend calls `/api/chat`, a Vercel serverless function.
In Vercel → Project → Settings → Environment Variables, add:
- `GEMINI_API_KEY` = your private Gemini API key
- `GEMINI_MODEL` = `gemini-2.0-flash` (or a model available to your API key)

Redeploy after adding variables. Never put the API key in `script.js` or any `VITE_` variable.

## Important: personalize before publishing
- In `script.js`, replace `YOUR_EMAIL@example.com` with your real public contact email.
- In `index.html`, replace the placeholder email link if desired.
- Verify project descriptions, GitHub links, education and experience details.
- Update canonical URL and sitemap URL if your final Vercel domain differs from `nasrullah-dilshad.vercel.app`.

## Files
- `index.html` — semantic page structure and SEO metadata
- `styles.css` — responsive visual design and animations
- `script.js` — menu, reveal animations, copy-email and chatbot behavior
- `api/chat.js` — secure Gemini-backed Vercel function
- `vercel.json` — Vercel configuration
