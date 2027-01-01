export function average(numbers) {
  if (numbers.length === 0) throw new RangeError('average of an empty array');
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
