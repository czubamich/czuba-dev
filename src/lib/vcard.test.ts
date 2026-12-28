import { describe, expect, it } from 'vitest';
import type { SiteConfig } from '../config';
import { buildVCard, vCardFileName } from './vcard';

const config: SiteConfig = {
  name: 'Michael Czuba',
  careerStartYear: 2022,
  email: 'contact@czuba.dev',
  linkedin: 'michael-czuba-dev',
  photoUrl: '',
  accentHue: 265,
  defaultLanguage: 'pl',
  phone: '+48 500 269 190',
};

describe('buildVCard', () => {
  it('builds a complete card with CRLF line endings', () => {
    expect(buildVCard(config)).toBe(
      [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Czuba;Michael;;;',
        'FN:Michael Czuba',
        'TITLE:.NET Developer',
        'TEL;TYPE=CELL:+48500269190',
        'EMAIL:contact@czuba.dev',
        'URL:https://czuba.dev',
        'END:VCARD',
        '',
      ].join('\r\n'),
    );
  });

  it.each([undefined, '', '  '])('leaves the phone out when it is %j', (phone) => {
    expect(buildVCard({ ...config, phone })).not.toContain('TEL');
  });

  it('escapes separators and keeps Polish letters', () => {
    const card = buildVCard({ ...config, name: 'Łukasz Żółć, mgr; inż.' });
    expect(card).toContain('FN:Łukasz Żółć\\, mgr\\; inż.\r\n');
    expect(card).toContain('N:inż.;Łukasz Żółć\\, mgr\\;;;;\r\n');
  });

  it('handles a single-word name', () => {
    expect(buildVCard({ ...config, name: 'Michael' })).toContain('N:Michael;;;;\r\n');
  });
});

describe('vCardFileName', () => {
  it('turns the name into a plain ASCII file name', () => {
    expect(vCardFileName('Michael Czuba')).toBe('michael-czuba.vcf');
    expect(vCardFileName('Łukasz Żółć')).toBe('lukasz-zolc.vcf');
  });
});
