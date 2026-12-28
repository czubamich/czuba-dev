import type { SiteConfig } from '../config';

const TITLE = '.NET Developer';
const URL = 'https://czuba.dev';

const escape = (value: string) => value.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n');

export function buildVCard({ name, email, phone }: SiteConfig): string {
  const words = name.trim().split(/\s+/);
  const familyName = words.pop() ?? '';
  const number = phone?.replace(/[^\d+]/g, '');

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(familyName)};${escape(words.join(' '))};;;`,
    `FN:${escape(name.trim())}`,
    `TITLE:${TITLE}`,
    ...(number ? [`TEL;TYPE=CELL:${number}`] : []),
    `EMAIL:${escape(email)}`,
    `URL:${URL}`,
    'END:VCARD',
    '',
  ].join('\r\n');
}

export function vCardFileName(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return `${slug || 'contact'}.vcf`;
}
