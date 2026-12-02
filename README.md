# Portfolio site

Plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html`: page structure, About text, contact links
- `style.css`: the black and white design
- `projects.js`: your projects (edit this to add or update them)
- `script.js`: renders the projects and loads Tableau or charts
- `assets/`: put chart images here (create the folder when you need it)
- `resume.pdf`: add your resume with this exact name, or remove the link in `index.html`

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000

## Add a Tableau dashboard
1. Publish the workbook to Tableau Public.
2. Click Share, then copy the Embed code.
3. Copy only the `src` value (looks like `https://public.tableau.com/views/...`).
4. In `projects.js`, set the project's viz to `{ type: "tableau", src: "<that link>", height: 700 }`.

## Deploy on Vercel
1. Create a GitHub repo and upload these files (the files themselves, at the top level of the repo).
2. In Vercel, click Add New, then Project, and import the repo.
3. Framework Preset: Other. Leave Build Command and Output Directory empty. Click Deploy.
4. Every push to GitHub redeploys automatically.

Or from a terminal inside this folder: `npx vercel`
