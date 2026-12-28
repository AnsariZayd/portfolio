# Zayd Ansari | Software engineering portfolio

[View the portfolio](https://zayd-ansari-portfolio.vercel.app/) · [Explore AI Software Architect](https://github.com/AnsariZayd/AI-Architect)

The Featured projects section includes three interactive walkthroughs. The diagram under Technical skills links to the same case studies. Follow a five-agent design review, inspect a Power BI measure or trace a change through a Microsoft Fabric pipeline. All examples run in the browser using illustrative data. No model key, account or remote API is required.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

## Check the production build

```sh
npm run build
npm test
npm run preview
```

Vite builds the client bundle. The prerender script writes the React tree to `dist/index.html` for immediate display, and React hydrates it on page load. Deploy `dist/` to Vercel.

- Edit projects, work history, publications and credentials in `src/data.js`.
- Edit the layout and walkthroughs in `src/App.jsx` and the interactive illustration in `src/Diagram.jsx`.
- The landing illustration in `src/DataFlow.jsx` renders as SVG. The brief motion stops automatically and respects the reduced motion setting.
- Keep only public material in `public/`. The site uses `resume.pdf`, `architect-workflow.pdf` and a 1200 × 630 sharing image.
