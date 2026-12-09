import { Box3, DataTexture, Group, LinearFilter, MathUtils, Vector3, type Mesh, type MeshStandardMaterial, type Texture } from "three";
import { createPhantom, disposePhantom, optimizePhantom } from "./phantom/phantom-model.mjs";
import { createPhantomMotion } from "./phantom/phantom-motion";

// Geometry/materials are the owner's exact factory, without a reconstruction.
export function buildExternalDrone(badgeTexture: Texture) {
  const model = optimizePhantom(createPhantom({ badgeTexture }));
  // All four discs share a small alpha map so their tips fade into the air.
  const resolution = 48;
  const pixels = new Uint8Array(resolution * resolution * 4);
  for (let y = 0; y < resolution; y++) {
    for (let x = 0; x < resolution; x++) {
      const radius = Math.hypot(2 * (x + .5) / resolution - 1, 2 * (y + .5) / resolution - 1);
      const shade = Math.round(255 * (1 - MathUtils.smoothstep(radius, .76, .98)));
      pixels.set([shade, shade, shade, 255], (y * resolution + x) * 4);
    }
  }
  const blurFeather = new DataTexture(pixels, resolution, resolution);
  blurFeather.minFilter = blurFeather.magFilter = LinearFilter;
  blurFeather.needsUpdate = true;
  for (let i = 0; i < 4; i++) {
    const disc = model.getObjectByName(`RotorBlur_${i}`) as Mesh<never, MeshStandardMaterial>;
    disc.material.alphaMap = blurFeather;
  }
  const motion = createPhantomMotion(model);
  const aircraft = new Group();
  aircraft.name = "Phantom placement";
  const center = new Group();
  const bounds = new Box3().setFromObject(model);
  center.position.y = -bounds.getCenter(new Vector3()).y;
  center.add(motion.rig);
  aircraft.add(center);
  return {
    aircraft,
    span: bounds.getSize(new Vector3()).x,
    update: motion.update,
    dispose: () => disposePhantom(model),
  };
}
