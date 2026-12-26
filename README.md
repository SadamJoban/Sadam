# Sadam Joban digital presence

An Astro static website for Sadamhusen Joban’s digital marketing, Meta Ads, performance marketing, AI creative work, professional experience, skills, projects, contact information, resume and online profiles. It uses the supplied brand kit and a responsive navy, blue, ivory and gold visual system.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Astro prints the local development URL in the terminal. To create and preview a production build:

```sh
npm run build
npm run preview
```

`npm run build` runs Astro diagnostics and generates the static site in `dist/`. `npm run qa:static` validates the generated route count, metadata, structured data, local links and assets, and the presence of important page controls.

## Update the site

- Edit core profile, contact, education, experience, skills, tools, route descriptions, and supplied profile links in `src/data/`.
- Add or revise project notes in `src/content/projects/` and insight articles in `src/content/insights/`. Their front matter is validated by `src/content.config.ts`.
- Shared layouts and components live in `src/layouts/` and `src/components/`; global design tokens and responsive styles live in `src/styles/global.css`.
- Update profile links and platform names in `src/data/profiles.ts`.
- Review `docs/source-verification.md` before changing disputed source details. It documents conflicts and personal information omitted from the public site.
- The resume page at `/resume/` links to a clean downloadable PDF and includes a browser print control. The PDF is generated from the site profile data and project notes with `npm run resume:pdf`; install its optional generator with `python -m pip install reportlab`. The supplied PDF is retained in `Source/` for reference and is not published as-is.

## Publish with GitHub Pages

The included `.github/workflows/deploy.yml` builds and deploys on pushes to `main` and on manual runs. In the repository’s GitHub settings, enable Pages with **GitHub Actions** as the build and deployment source.

- For the user site repository `SadamJoban.github.io`, the workflow uses the root path.
- For a project repository, the workflow derives `/<repository-name>` as Astro’s base path.
- If the site uses a different domain, set the repository variable `SITE_URL` to its canonical origin (for example, `https://example.com`). Add the matching domain to GitHub Pages and provide a `public/CNAME` file with that domain before deploying.

The default canonical origin is `https://sadamjoban.github.io`. No custom domain has been assumed or configured.

## Source and verification notes

The resume, experience/works notes, skills list, brand kit and profile URLs inform the site content. The internal source verification log records factual conflicts and personal details kept out of the public site. The homepage portrait is cropped from the portrait in the supplied resume.

See [`docs/qa-report.md`](docs/qa-report.md) for the checks run and their limits.

Additional project notes: [`docs/seo-and-authority.md`](docs/seo-and-authority.md), [`docs/known-limitations.md`](docs/known-limitations.md) and [`docs/media-sources.md`](docs/media-sources.md).
