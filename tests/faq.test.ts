// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const load = (file: string) =>
  new DOMParser().parseFromString(readFileSync(resolve(process.cwd(), file), 'utf8'), 'text/html');
const graph = (doc: Document) =>
  JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)['@graph'] as any[];

describe('/faq/ page', () => {
  const doc = load('faq/index.html');

  it('shows exactly the questions and answers in its FAQPage structured data', () => {
    const faq = graph(doc).find(n => n['@type'] === 'FAQPage');
    const marked = faq.mainEntity.map((e: any) => [e.name, e.acceptedAnswer.text]);
    const visible = [...doc.querySelectorAll('.faq details')].map(d => [
      d.querySelector('summary h3')!.textContent!.trim(),
      d.querySelector('p')!.textContent!.trim(),
    ]);
    expect(visible).toEqual(marked);
  });

  it('has one h1, its own canonical and a link back to the app', () => {
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('link[rel=canonical]')!.getAttribute('href')).toBe('https://airn-t.vercel.app/faq/');
    expect(doc.querySelector('a.back')!.getAttribute('href')).toBe('/');
  });
});

describe('landing page', () => {
  it('no longer carries FAQ markup, and links to /faq/', () => {
    const doc = load('index.html');
    expect(graph(doc).some(n => n['@type'] === 'FAQPage')).toBe(false);
    expect(doc.querySelector('a[href="/faq/"]')).toBeTruthy();
  });
});
