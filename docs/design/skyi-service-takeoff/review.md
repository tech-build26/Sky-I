# Service takeoff

S03-H20. The Home hero displays the supplied 3D Phantom in the External inspections choice. Its rotors spin up on activation and the same live renderer moves through the takeoff layer into the external service page. Internal inspections uses the supplied Elios image with a short fan blur inside the cage. All three choices have a landing position measured from the corresponding service hero.

The departure starts with a slight lift. Distance from the aircraft determines when each item moves. Each element travels away from the selected drone, with a sideways drift that varies by element. Four letters in “need” break into separate trajectories. Dust starts under the aircraft and spreads out across the stage. The outgoing sequence takes about 1.95 seconds and the destination rises into view over about 1.04 seconds after it is ready.

The outward sweep is an interpretation of [NASA’s rotor outwash research](https://rotorcraft.arc.nasa.gov/Research/Programs/brownout.html). Measuring the selected aircraft at both ends follows the shared element principle documented by [GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/). Native element animations handle the departure and arrival.

Phone layouts use nine dust flecks instead of 22, with shorter drift distances and an aircraft sized canvas. The Home Phantom only renders its settled pose when it becomes visible or changes size. Reduced motion and script-disabled links open their destinations directly. Back and Escape clean up the overlay. An interrupted or delayed navigation has a bounded cleanup path.

The follow-up aligns the Home Phantom body and camera straight ahead. The desktop turn now eases in as the destination appears. The supplied front image covers the static path. The wider canvas leaves space for the spinning blades through the turn, and the rotor discs share a small alpha map that feathers their edges. Screen-space translation sends the rotated left-side label off the left edge.

Lint, TypeScript, isolated production build and all 45 existing tests passed. The follow-up browser checks confirmed a front-facing hero, the left label moving from x=25 to x=-110 during departure, and a completed live renderer handoff at 1440 and 390 px. See `hero-front.png` and `front-rotor-wash.png`. The initial review also covered Internal departure and keyboard arrival, the washing route, Escape and Back.

Next review: http://localhost:3000/home/
