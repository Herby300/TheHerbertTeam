#!/usr/bin/env node
/**
 * Internal link check over the built site (run `npm run build` first).
 *
 * Reports, for every page in dist/:
 *  - broken: internal href/src that does not resolve to a built file
 *  - noslash: internal page link without a trailing slash (files with an
 *    extension, anchors, tel:, mailto: and query-only links are exempt)
 * Redirect sources in vercel.json count as valid targets.
 * Exits 1 when anything is found.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const HOSTS = new Set(['www.theherbertteam.com', 'theherbertteam.com']);

const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const redirectSources = new Set((vercel.redirects ?? []).map((r) => r.source));

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function pagePath(file) {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  return rel.replace(/index\.html$/, '');
}

function resolves(pathname) {
  if (redirectSources.has(pathname)) return true;
  const clean = decodeURIComponent(pathname);
  const target = join(DIST, clean);
  if (/\.[a-z0-9]+$/i.test(clean)) return existsSync(target);
  return existsSync(join(target, 'index.html'));
}

const broken = [];
const noslash = [];
const pages = walk(DIST).filter((f) => f.endsWith('.html'));

for (const file of pages) {
  const from = pagePath(file);
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(href|src)=["']([^"']+)["']/g)) {
    const [, attr, raw] = m;
    if (/^(#|tel:|mailto:|sms:|javascript:|data:)/i.test(raw)) continue;
    let url;
    try {
      url = new URL(raw, `https://www.theherbertteam.com${from}`);
    } catch {
      continue;
    }
    if (!HOSTS.has(url.hostname)) continue;
    const { pathname } = url;
    if (!resolves(pathname)) broken.push(`${from} -> ${raw}`);
    else if (attr === 'href' && !/\.[a-z0-9]+$/i.test(pathname) && !pathname.endsWith('/') && !redirectSources.has(pathname)) {
      noslash.push(`${from} -> ${raw}`);
    }
  }
}

const uniq = (a) => [...new Set(a)];
console.log(`Checked ${pages.length} pages.`);
console.log(`Broken internal links: ${uniq(broken).length}`);
uniq(broken).forEach((l) => console.log('  ' + l));
console.log(`Internal links without a trailing slash: ${uniq(noslash).length}`);
uniq(noslash).forEach((l) => console.log('  ' + l));
process.exit(broken.length || noslash.length ? 1 : 0);
