import { Group, MathUtils, type BufferGeometry, type Mesh, type MeshStandardMaterial } from "three";

/** The supplied PhantomDrone.tsx useFrame motion, driven by our existing clock. */
export function createPhantomMotion(model: Group) {
  const rig = new Group();
  rig.name = "Phantom display motion";
  rig.add(model);
  const yaw = model.getObjectByName("Gimbal_Yaw");
  const roll = model.getObjectByName("Gimbal_Roll");
  const pitch = model.getObjectByName("Gimbal_Pitch");
  type Surface = Mesh<BufferGeometry, MeshStandardMaterial>;
  const rotors = Array.from({ length: 4 }, (_, i) => model.getObjectByName(`Rotor_${i}`));
  const blurs = Array.from({ length: 4 }, (_, i) => model.getObjectByName(`RotorBlur_${i}`) as Surface);
  const leds = Array.from({ length: 4 }, (_, i) => model.getObjectByName(`LED_${i}`) as Surface);
  const propeller = model.getObjectByProperty("name", "Twisted propeller blade") as Surface;
  let clock = 0, rpm = 0;

  return {
    rig,
    update(delta: number, gimbalPitchDegrees = 8, gimbalYawDegrees = 0, hovering = true) {
      const dt = Math.min(Math.max(delta, 0), 0.05);
      clock += dt;
      const smooth = (current: number, target: number, rate: number) =>
        MathUtils.lerp(current, target, 1 - Math.exp(-rate * dt));
      rpm = smooth(rpm, hovering ? 5400 : 0, 4);
      if (!hovering && rpm < 0.01) rpm = 0;
      const power = rpm / 5400;
      const time = clock;
      rig.position.y = smooth(rig.position.y,
        hovering ? Math.sin(time * 1.7) * 0.011 + Math.sin(time * 3.2) * 0.004 : 0, 7);
      rig.rotation.x = smooth(rig.rotation.x, hovering ? Math.sin(time * 1.4) * 0.003 : 0, 7);
      rig.rotation.z = smooth(rig.rotation.z, hovering ? Math.cos(time * 1.2) * 0.003 : 0, 7);
      rotors.forEach((rotor, i) => {
        if (rotor) rotor.rotation.y = (rotor.rotation.y + rpm / 60 * Math.PI * 2 * dt * rotor.userData.direction) % (Math.PI * 2);
        blurs[i].material.opacity = Math.min(0.085, power * 0.075);
        leds[i].material.emissiveIntensity = power * (i < 2 || Math.sin(time * 5) > -0.35 ? 3 : 0.36);
      });
      propeller.material.transparent = true;
      propeller.material.opacity = 1 - Math.min(0.67, power * 0.67);
      if (yaw) yaw.rotation.y = smooth(yaw.rotation.y,
        MathUtils.clamp(MathUtils.degToRad(gimbalYawDegrees), -0.38, 0.38), 5);
      if (pitch) pitch.rotation.x = smooth(pitch.rotation.x,
        MathUtils.clamp(MathUtils.degToRad(gimbalPitchDegrees), -Math.PI / 6, Math.PI / 2) - rig.rotation.x, 5);
      if (roll) roll.rotation.z = smooth(roll.rotation.z, -rig.rotation.z, 7);
    },
  };
}
