type Clock = { setTimeout: (callback: () => void, delay: number) => number; clearTimeout: (id: number) => void };

// One idle deadline, restarted in full after reading, interaction or suspension.
// A completed turn arms the next deadline after its new card has settled.
export function createTestimonialAutoplay(advance: () => void, clock: Clock, delay = 6500) {
  let timer: number | undefined;
  let idle = true;
  let destroyed = false;
  const clear = () => { if (timer !== undefined) clock.clearTimeout(timer); timer = undefined; };
  return {
    sync(blocked: boolean) {
      if (destroyed) return;
      if (blocked) { clear(); idle = true; return; }
      if (!idle) return;
      idle = false;
      timer = clock.setTimeout(() => { timer = undefined; idle = true; if (!destroyed) advance(); }, delay);
    },
    destroy() { destroyed = true; clear(); },
  };
}
