import type { HeroPhantom } from "./useHeroPhantom";

type Receiver = (phantom: HeroPhantom | null) => void;
let pending: { receive?: Receiver } | undefined;

// The home and external page can exchange ownership during a client navigation.
export function reservePhantom() {
  const handoff: { receive?: Receiver } = {};
  pending = handoff;
  return (phantom: HeroPhantom | null) => {
    if (pending === handoff) pending = undefined;
    const receive = handoff.receive;
    handoff.receive = undefined;
    receive?.(phantom);
    return Boolean(receive && phantom);
  };
}

export function expectPhantom(receive: Receiver) {
  const handoff = pending;
  if (!handoff) return;
  handoff.receive = receive;
  return () => { if (handoff.receive === receive) handoff.receive = undefined; };
}
