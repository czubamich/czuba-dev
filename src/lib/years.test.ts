import { expect, it } from 'vitest';
import { yearsOfExperience } from './years';

it('counts whole calendar years, never less than one', () => {
  const now = new Date(2026, 11, 28);
  expect(yearsOfExperience(2022, now)).toBe(4);
  expect(yearsOfExperience(2026, now)).toBe(1);
  expect(yearsOfExperience(2030, now)).toBe(1);
});
