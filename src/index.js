import { average } from './average.js';
import { clamp } from './clamp.js';

export { average, clamp };

export function clampedAverage(numbers, min, max) {
  return clamp(average(numbers), min, max);
}
