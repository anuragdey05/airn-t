// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AboutAir, FAQ } from '../src/components/AboutAir';

afterEach(cleanup);

function faqJsonLd(): { q: string; a: string }[] {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1];
  const graph = JSON.parse(json)['@graph'] as any[];
  const faq = graph.find(n => n['@type'] === 'FAQPage');
  return faq.mainEntity.map((e: any) => ({ q: e.name, a: e.acceptedAnswer.text }));
}

describe('welcome-screen search content', () => {
  it('keeps the visible FAQ identical to the FAQPage structured data', () => {
    expect(FAQ).toEqual(faqJsonLd());
  });

  it('renders headings, the AQI table and every question', () => {
    render(<AboutAir />);
    expect(screen.getByRole('heading', { level: 2, name: 'How many cigarettes is your air?' })).toBeTruthy();
    expect(screen.getByRole('table')).toBeTruthy();
    for (const { q, a } of FAQ) {
      expect(screen.getByRole('heading', { level: 3, name: q })).toBeTruthy();
      expect(screen.getByText(a)).toBeTruthy();
    }
  });
});
