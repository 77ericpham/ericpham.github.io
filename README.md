# Pham Xuan Tri — personal website

Static one-page portfolio (HTML/CSS/JS, no build step), blue theme with light/dark mode.

## Edit content
All text lives in `js/data.js`. Replace every `[bracketed]` placeholder with your LinkedIn details
(headline, about, experience, skills, projects, education, certifications, links).
Add a photo as `assets/avatar.jpg` and point `avatar` in `js/data.js` to it.

## Run locally
```bash
cd /workspace/tripx/projects/me
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy
Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages): upload the folder as-is.
