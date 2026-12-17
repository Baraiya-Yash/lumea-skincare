# LUMÉA Skincare

Phase 2 of a fictional skincare portfolio site, built with React, TypeScript, Vite, Tailwind CSS, GSAP, ScrollTrigger, Lenis and Lucide. [ASSETS.md](ASSETS.md) lists local photography, visual layers and generation prompts.

## Run in PowerShell

With Node.js 24 and npm installed, run these commands from the project folder. Use `npm.cmd ci` once on a fresh checkout.

```powershell
npm.cmd run dev
```

## Verify the Pages build

```powershell
$env:VITE_BASE_PATH = '/lumea-skincare/'
npm.cmd run build
npm.cmd run check:site
```

The build type-checks the project before bundling. The check starts a temporary Vite preview server for the production files, uses Playwright Core with a local Chrome installation and saves screenshots under `test-results/`. Set `$env:BROWSER_CHANNEL = 'msedge'` for Edge. Run `Remove-Item Env:VITE_BASE_PATH` to return to the default root path in the same shell.

## GitHub Pages

When ready, select **GitHub Actions** as the Pages source for the repository. The [workflow](.github/workflows/pages.yml) runs on a push to `main` or manual dispatch. It derives the deployment base from `actions/configure-pages`, builds with Node 24 and deploys only `dist/`. No credentials are stored in the project.

## Shopping demo

The six-product catalogue uses INR examples. The bag and wishlist persist locally. The ritual builder offers fictional suggestions. The checkout and newsletter demonstrate validation and confirmation entirely in the browser. Use fictional data. No payment, customer account, purchase or email service is connected.

The hero, horizontal gallery, ingredient exploration, texture library, morning and evening rituals, editorial, story and finale use local images. The pinned gallery falls back to native scrolling on smaller screens and under reduced motion. Product data lives in src/data and the reusable shopping components are in src/components.

Browser checks cover seven viewport widths, collection filters, gallery selection, checkout, local persistence, ritual choices and navigation. Screenshots are written to test-results and excluded from version control.
