# S P Industries — React website

## Run locally

Use Node.js 20 or later. Open this folder in your terminal and run:

```bash
npm ci
npm run dev
```

The development server's URL appears in the terminal.

## Build and deploy to cPanel

```bash
npm run build
npm run preview
```

After checking the preview, upload the contents of the generated dist directory to your site's document root (generally public_html). Include the images and assets subdirectories along with index.html.

The project uses hash-based navigation and relative asset paths. Keep the generated folders together.

## Product images

All 52 product photographs and the homepage hero image are in public/images. The catalogue records in src/products.js contain each image URL and its photo gallery. The React components in src/main.jsx use these records.

## Motion animations
The project uses the Motion for React package (motion/react) for the hero, page changes, catalogue layout and hover effects, and gallery transitions.

## New door hardware products
Eight new tower bolt models have provisional descriptive names. Edit the name property of each record in src/products.js to update its display name. Keep the id and filenames stable to preserve existing links.

The dist folder is a ready-to-upload production build.
