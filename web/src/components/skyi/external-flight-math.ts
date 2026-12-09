export const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
export const damp = (current: number, target: number, rate: number, seconds: number) => current + (target - current) * (1 - Math.exp(-rate * seconds));
export const smooth = (value: number) => { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); };

// Continuous low-frequency field: no section coordinates or per-frame randomness.
export function wander(time: number) {
  return { x:Math.sin(time * .23 + .8) * .62 + Math.sin(time * .371 + 3) * .38, y:Math.sin(time * .29 + 2) * .65 + Math.sin(time * .163) * .35 };
}

export function gimbalTarget(pointerX: number, pointerY: number, x: number, y: number, width: number, height: number) {
  return { yaw:clamp((pointerX - x) / (width * .45), -1, 1) * 12, pitch:-clamp((pointerY - y) / (height * .4), -1, 1) * 8 };
}
