import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');

describe('Booking and search basics', () => {
  it('"Book here" opens the booking page', () => {
    expect(read('src/scene/scene.js')).toMatch(/model: 'tooth' }\); window\.open\('https:\/\/venue\.ink\/@charmfluent'/);
  });

  it('home links to the prices page in plain HTML', () => {
    expect(read('pages/home.html')).toContain('<a href="/pages/prices.html"');
  });

  it('public pages name www.charmfluent.com as the main address', () => {
    for (const page of ['index.html', 'pages/home.html', 'pages/prices.html', 'pages/about.html', 'pages/camera.html']) {
      expect(read(page), page).toContain('rel="canonical" href="https://www.charmfluent.com/');
    }
  });

  it('the sitemap lists only pages that exist', () => {
    const paths = [...read('public/sitemap.xml').matchAll(/<loc>https:\/\/www\.charmfluent\.com\/(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(0);
    for (const p of paths) expect(existsSync(path.join(ROOT, p || 'index.html')), p).toBe(true);
  });
});
