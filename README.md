# JMR Computer Services website

Static site for https://jmrcomputerservices.ca, hosted on Netlify.

- No build step. Netlify publishes the repo root (see `netlify.toml`).
- The contact form uses Netlify Forms (`data-netlify="true"` on the form in `index.html`).
- Every pull request gets a Netlify deploy preview; merging to `main` publishes the live site.
