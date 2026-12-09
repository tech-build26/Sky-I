export const wrap = (value: number, length: number) => ((value % length) + length) % length;

export function testimonialStep(index: number, direction: number, count: number) {
  return wrap(index + (direction < 0 ? 1 : -1), count);
}

export function shouldTurn(distance: number, elapsed: number, width: number) {
  return Math.abs(distance) >= Math.max(48, width * .14)
    || (Math.abs(distance) > 24 && Math.abs(distance) / Math.max(elapsed, 1) > .5);
}
