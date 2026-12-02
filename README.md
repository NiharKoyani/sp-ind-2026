# S P Industries React redesign

A React and Vite website with a home page, searchable catalogue, 11 product pages, company and quality pages, and a quote enquiry form.

## Run locally

Use Node.js 22 or newer. From the project folder, run:

```sh
npm ci
npm run dev
```

To build and check the production site:

```sh
npm run build
npm run preview
```

Publish the contents of `dist/` to a static host. Hash-based navigation supports direct product links on static hosts without route rewrites.

## Edit the site

- `src/products.js` contains product names, categories, descriptions and published specifications.
- `src/main.jsx` contains the page components, contact details and email form.
- `src/style.css` contains the layouts, colours, typography and responsive rules.
- `public/images/` contains product photos sourced from https://www.sp-ind.in/.

The quote form opens a prefilled draft in the visitor’s email app. The visitor can attach drawings and send the email from there.
