# Three Trails — Career Pathway Portfolio

A single-page site comparing three career paths from a physics major at Mt. San Jacinto College (MSJC): **Firefighting**, **Civil Engineering**, and **Business**. It maps the coursework, credentials, and licensing each path requires, plus expected income at entry, median, and experienced levels.

## Files

- `index.html` — all page content
- `styles.css` — all styling
- `script.js` — small scroll-reveal effect (optional, page works fine without it)

## Publish it on GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `career-pathways`).
2. Upload these three files (`index.html`, `styles.css`, `script.js`) to the repo — either via the GitHub web UI ("Add file" → "Upload files") or with git:
   ```
   git init
   git add .
   git commit -m "Add career pathway portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
5. GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Updating the numbers later

Salary figures and program requirements are sourced from MSJC's catalog and the U.S. Bureau of Labor Statistics as of mid-2026 (see the footer of the page for the full source list). Community college requirements and BLS wage data both update periodically — worth a re-check with an MSJC counselor and at bls.gov/ooh before making final decisions, and worth updating this page every year or two.
