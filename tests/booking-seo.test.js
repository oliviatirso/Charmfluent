import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');

describe('Booking and search basics', () => {
  it('every Book button leads to the booking page', () => {
    const buttons = read('pages/tooth-gemz.html').match(/<a [^>]*tg-card-book[^>]*>/g);
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) expect(button).toContain('href="https://venue.ink/@charmfluent"');
  });

  it('home links to the tooth gem page in plain HTML', () => {
    expect(read('pages/home.html')).toContain('<a href="/pages/tooth-gemz.html"');
  });

  it('public pages name www.charmfluent.com as the main address', () => {
    for (const page of ['index.html', 'pages/home.html', 'pages/tooth-gemz.html', 'pages/prices.html', 'pages/about.html', 'pages/camera.html']) {
      expect(read(page), page).toContain('rel="canonical" href="https://www.charmfluent.com/');
    }
  });

  it('robots.txt allows the tooth gem page', () => {
    expect(read('public/robots.txt')).not.toContain('tooth-gemz');
  });
});
