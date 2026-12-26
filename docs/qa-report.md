# Quality checks

## Latest build

- `npm run build` completed successfully in the current update.
- Astro reported 0 errors, 0 warnings and 0 hints.
- The static build generated 51 HTML pages, including the dedicated Meta Ads skill page.
- `npm run resume:pdf` regenerated the downloadable two page resume; both rendered pages were visually checked for readable content and balanced layout.

## Static checks

Run `npm run qa:static` after `npm run build` to check route count, page metadata, JSON-LD syntax, generated local references, sitemap and image assets, profile/project/resume controls and responsive styles. This check was not rerun after the latest update; the website owner plans to run the CMD commands locally.

## Browser check

The user plans to inspect the website locally at desktop and mobile viewport sizes. A prior automated browser session could not connect to its own Astro preview server over loopback, so no current visual viewport or interaction result is reported here.
