# Professional portfolio

Static React site (Vite, React 18, React Router 5) showing profile, projects and contact details.

Live: https://madelinben.github.io/professional-portfolio/

```bash
cd client
npm install
npm run dev      # http://localhost:5173/professional-portfolio/
npm run build    # output in client/dist, deployed by .github/workflows/pages.yml
```

- The old Express server only served static files and was removed; GitHub Pages serves `client/dist`.
- Unknown paths fall back to `404.html` (a copy of `index.html`) so deep links work.
- The contact email lives in one place: `client/src/constants.js` (`CONTACT_EMAIL`).
- Project entries are in `client/src/assets/data/project.js`; many are placeholders. The new central showcase is `mad-ben.dev`.
