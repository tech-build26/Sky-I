'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree, type ThreeElements } from '@react-three/fiber';
import { MathUtils, TextureLoader, type BufferGeometry, type Group, type Mesh, type MeshStandardMaterial } from 'three';
import { createPhantom, disposePhantom, optimizePhantom } from './phantom-model.mjs';

export type PhantomDroneProps = Pick<
  ThreeElements['group'],
  'position' | 'rotation' | 'scale' | 'visible'
> & {
  /** Include your Next.js basePath here if the application uses one. */
  badgeUrl?: string;
  /** Rest matches the screenshot; hover enables the original display motion. */
  motion?: 'rest' | 'hover';
  /** Positive pitch points the camera down. Changes ease into place. */
  gimbalPitchDegrees?: number;
  gimbalYawDegrees?: number;
};

/** Drone geometry only. Mount inside the inspection section's existing Canvas. */
export default function PhantomDrone({
  badgeUrl = '/drone-assets/phantom/textures/phantom-badge.png',
  motion = 'rest',
  gimbalPitchDegrees = 8,
  gimbalYawDegrees = 0,
  ...placement
}: PhantomDroneProps) {
  const { gl, invalidate } = useThree();
  const [model, setModel] = useState<Group | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const rig = useRef<Group>(null);
  const clock = useRef(0);
  const rpm = useRef(0);
  const parts = useMemo(() => model ? {
    yaw: model.getObjectByName('Gimbal_Yaw'),
    roll: model.getObjectByName('Gimbal_Roll'),
    pitch: model.getObjectByName('Gimbal_Pitch'),
    rotors: Array.from({ length: 4 }, (_, i) => model.getObjectByName(`Rotor_${i}`)),
    blurs: Array.from({ length: 4 }, (_, i) => model.getObjectByName(`RotorBlur_${i}`) as Mesh<BufferGeometry, MeshStandardMaterial>),
    leds: Array.from({ length: 4 }, (_, i) => model.getObjectByName(`LED_${i}`) as Mesh<BufferGeometry, MeshStandardMaterial>),
    propeller: model.getObjectByProperty('name', 'Twisted propeller blade') as Mesh<BufferGeometry, MeshStandardMaterial>,
  } : null, [model]);

  useFrame((_, delta) => {
    if (!parts || !rig.current) return;
    const dt = Math.min(delta, 0.05);
    clock.current += dt;
    const hovering = motion === 'hover';
    const smooth = (current: number, target: number, rate: number) =>
      MathUtils.lerp(current, target, 1 - Math.exp(-rate * dt));
    rpm.current = smooth(rpm.current, hovering ? 5400 : 0, 4);
    if (!hovering && rpm.current < 0.01) rpm.current = 0;
    const power = rpm.current / 5400;
    const time = clock.current;
    rig.current.position.y = smooth(rig.current.position.y,
      hovering ? Math.sin(time * 1.7) * 0.011 + Math.sin(time * 3.2) * 0.004 : 0, 7);
    rig.current.rotation.x = smooth(rig.current.rotation.x, hovering ? Math.sin(time * 1.4) * 0.003 : 0, 7);
    rig.current.rotation.z = smooth(rig.current.rotation.z, hovering ? Math.cos(time * 1.2) * 0.003 : 0, 7);
    parts.rotors.forEach((rotor, i) => {
      if (rotor) rotor.rotation.y = (rotor.rotation.y + rpm.current / 60 * Math.PI * 2 * dt * rotor.userData.direction) % (Math.PI * 2);
      parts.blurs[i].material.opacity = Math.min(0.085, power * 0.075);
      parts.leds[i].material.emissiveIntensity = power * (i < 2 || Math.sin(time * 5) > -0.35 ? 3 : 0.36);
    });
    parts.propeller.material.transparent = true;
    parts.propeller.material.opacity = 1 - Math.min(0.67, power * 0.67);
    if (parts.yaw) parts.yaw.rotation.y = smooth(parts.yaw.rotation.y,
      MathUtils.clamp(MathUtils.degToRad(gimbalYawDegrees), -0.38, 0.38), 5);
    if (parts.pitch) parts.pitch.rotation.x = smooth(parts.pitch.rotation.x,
      MathUtils.clamp(MathUtils.degToRad(gimbalPitchDegrees), -Math.PI / 6, Math.PI / 2) - rig.current.rotation.x, 5);
    if (parts.roll) parts.roll.rotation.z = smooth(parts.roll.rotation.z, -rig.current.rotation.z, 7);
    // Keep demand-driven host canvases moving, including during gimbal easing.
    invalidate();
  });

  useEffect(() => {
    let active = true;
    setError(null);
    const texture = new TextureLoader().load(
      badgeUrl,
      (loaded) => {
        if (active) invalidate();
        else loaded.dispose();
      },
      undefined,
      () => {
        if (active) setError(new Error(`Unable to load Phantom badge: ${badgeUrl}`));
      },
    );
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    // Preserve the original viewer's CanvasTexture colour interpretation.
    const drone = optimizePhantom(createPhantom({ badgeTexture: texture }));
    setModel(drone);
    invalidate();

    return () => {
      active = false;
      disposePhantom(drone);
    };
  }, [badgeUrl, gl, invalidate]);

  if (error) throw error;
  return (
    <group name="Phantom placement" {...placement} dispose={null}>
      <group ref={rig} name="Phantom display motion">
        {model && <primitive object={model} dispose={null} />}
      </group>
    </group>
  );
}
