# Pham Xuan Tri — personal website

Static one-page portfolio (HTML/CSS/JS, no build step), blue theme with light/dark mode.

## Edit content
All homepage text lives in `js/data.js` (headline, about, experience, publications, projects, education, links).

## Write a Learning post
1. Create `learning/posts/<slug>.md` in Markdown (code blocks, tables, quotes and checklists all work).
   Don't repeat the title at the top; it comes from step 2.
2. Add an entry to `learning/posts.js` with the same `slug`, plus `title`, `date` (YYYY-MM-DD), `summary`, `tags`, `readingTime`.
3. Commit and push. The newest 3 posts also appear on the homepage.

Images for a post can go in `learning/images/` and be referenced as `![alt](images/photo.jpg)`.

## Run locally
```bash
cd /workspace/tripx/projects/me
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy
GitHub Pages serves the `main` branch as-is; pushing is deploying.
PDFs are git-ignored on purpose so the CV is never published.
