import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const output = path.resolve('dist');
const base = (process.env.ASTRO_BASE_PATH || '').replace(/\/$/, '');
const htmlFiles = [];
const failures = [];

function visit(directory) {
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, item.name);
    if (item.isDirectory()) visit(fullPath);
    else if (item.name.endsWith('.html')) htmlFiles.push(fullPath);
  }
}

function assetPathFor(urlPath) {
  let relative = decodeURIComponent(urlPath).replace(/^\/+/, '');
  if (!relative || relative.endsWith('/')) relative += 'index.html';
  else if (!path.posix.extname(relative)) relative += '/index.html';
  return path.join(output, ...relative.split('/'));
}

visit(output);
if (htmlFiles.length !== 51) failures.push(`Expected 51 generated HTML routes; found ${htmlFiles.length}.`);

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const name = path.relative(output, file).replaceAll(path.sep, '/');
  for (const [label, pattern] of [
    ['title', /<title>\s*[^<]+\s*<\/title>/i],
    ['description', /<meta\s+name="description"\s+content="[^"]+"/i],
    ['canonical URL', /<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i],
    ['Open Graph title', /<meta\s+property="og:title"\s+content="[^"]+"/i],
    ['Open Graph description', /<meta\s+property="og:description"\s+content="[^"]+"/i],
    ['Open Graph image', /<meta\s+property="og:image"\s+content="https?:\/\/[^"]+"/i],
  ]) {
    if (!pattern.test(html)) failures.push(`${name}: missing ${label}.`);
  }

  for (const match of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); }
    catch { failures.push(`${name}: malformed JSON-LD.`); }
  }

  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const raw = match[1];
    if (!raw.startsWith('/') || raw.startsWith('//')) continue;
    let pathname = new URL(raw, 'https://sadamjoban.github.io').pathname;
    if (base && pathname === base) pathname = '/';
    else if (base && pathname.startsWith(`${base}/`)) pathname = pathname.slice(base.length);
    const target = assetPathFor(pathname);
    if (!existsSync(target)) failures.push(`${name}: broken local reference ${raw}.`);
  }
}

const requiredFiles = ['robots.txt', 'sitemap-index.xml', 'llms.txt', 'favicon.svg', 'images/sj-mark.png', 'images/sj-wordmark.png', 'images/sadam-joban-profile.webp', 'documents/sadam-joban-resume.pdf'];
for (const relative of requiredFiles) {
  if (!existsSync(path.join(output, relative))) failures.push(`Missing generated file: ${relative}.`);
}

const cssFiles = [];
function collectCss(directory) {
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, item.name);
    if (item.isDirectory()) collectCss(fullPath);
    else if (item.name.endsWith('.css')) cssFiles.push(fullPath);
  }
}
collectCss(output);
const css = cssFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
for (const selector of ['.tool-groups', '.category-strip', '.project-search', '.journey-index', '.campaign-feature', '.skill-group', '.skills-index-feature']) {
  if (!css.includes(selector)) failures.push(`Built styles are missing ${selector}.`);
}

const resume = readFileSync(path.join(output, 'resume', 'index.html'), 'utf8');
if (!resume.includes('data-print-resume')) failures.push('Resume page is missing the print/save-to-PDF control.');
if (!resume.includes('documents/sadam-joban-resume.pdf')) failures.push('Resume page is missing the downloadable PDF link.');
const profiles = readFileSync(path.join(output, 'digital-presence', 'profiles', 'index.html'), 'utf8');
if (!profiles.includes('data-profile-search') || !profiles.includes('data-profile-filter')) failures.push('Profile directory is missing its search or category controls.');
const projectIndex = readFileSync(path.join(output, 'projects', 'index.html'), 'utf8');
if (!projectIndex.includes('data-project-search')) failures.push('Project index is missing its search control.');

if (failures.length) {
  console.error(`Static QA failed with ${failures.length} issue(s):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Static QA passed: ${htmlFiles.length} routes, metadata and JSON-LD, local assets and route links, key controls, and responsive style selectors${base ? ` (base ${base})` : ''}.`);
}
