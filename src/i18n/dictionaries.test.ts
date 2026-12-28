import { expect, it } from 'vitest';
import en from './en.json';
import pl from './pl.json';

const PLURAL_FORMS = new Set(['one', 'few', 'many', 'other']);

function keys(node: object, prefix = ''): string[] {
  const entries = Object.entries(node);
  if (entries.every(([key]) => PLURAL_FORMS.has(key))) return [prefix];
  return entries.flatMap(([key, value]) =>
    typeof value === 'object' ? keys(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  );
}

it('has the same keys in Polish and English', () => {
  expect(keys(en).sort()).toEqual(keys(pl).sort());
});
