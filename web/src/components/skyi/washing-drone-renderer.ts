import {
  ACESFilmicToneMapping, DirectionalLight, HemisphereLight, MathUtils, PerspectiveCamera,
  PMREMGenerator, Scene, SRGBColorSpace, WebGLRenderer, type WebGLRenderTarget,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildWashingDrone } from "./washing-drone-model";

export type WashingDronePose = {
  pitch: number;
  yaw: number;
  roll: number;
  spin: number;
  nozzle: number;
};

export async function createWashingDroneRenderer(canvas: HTMLCanvasElement, signal: AbortSignal) {
  signal.throwIfAborted();
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const cameraDistance = 12;
  const camera = new PerspectiveCamera(25, 1, .1, 30);
  camera.position.z = cameraDistance;
  let model: ReturnType<typeof buildWashingDrone> | undefined;
  let environment: WebGLRenderTarget | undefined;
  let disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    signal.removeEventListener("abort", dispose);
    model?.dispose();
    environment?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  signal.addEventListener("abort", dispose, { once: true });

  try {
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.13;

    const studio = new RoomEnvironment();
    const generator = new PMREMGenerator(renderer);
    try {
      environment = generator.fromScene(studio, .06, .1, 40, { size: 128 });
      scene.environment = environment.texture;
      scene.environmentIntensity = .76;
    } finally {
      studio.dispose();
      generator.dispose();
    }

    scene.add(new HemisphereLight(0xe8f4ff, 0x5b5862, 1.17));
    const key = new DirectionalLight(0xfff4e7, 2.55);
    key.position.set(-3.5, 5, 6);
    const edge = new DirectionalLight(0xa8d6f2, 2.2);
    edge.position.set(4, 3.4, -4);
    const fill = new DirectionalLight(0xc4dfef, .74);
    fill.position.set(3.5, -.85, 6);
    scene.add(key, edge, fill);

    const drone = buildWashingDrone();
    model = drone;
    scene.add(drone.rig);
    await renderer.compileAsync(scene, camera);
    signal.throwIfAborted();

    return {
      resize(width: number, height: number) {
        camera.aspect = width / height;
        const viewHeight = Math.max(4.15, 7.05 / camera.aspect);
        camera.fov = MathUtils.radToDeg(2 * Math.atan(viewHeight / (2 * cameraDistance)));
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 480 ? 1.4 : 1.65));
        renderer.setSize(width, height, false);
      },
      draw(pose: WashingDronePose, delta: number) {
        drone.rig.rotation.set(pose.pitch, pose.yaw, pose.roll, "YXZ");
        drone.animate(delta, pose.spin, pose.nozzle);
        renderer.render(scene, camera);
      },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
