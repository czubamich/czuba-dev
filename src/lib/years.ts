export function yearsOfExperience(startYear: number, now = new Date()): number {
  return Math.max(1, now.getFullYear() - startYear);
}
