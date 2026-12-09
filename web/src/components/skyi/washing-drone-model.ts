import {
  BufferGeometry, CanvasTexture, CatmullRomCurve3, CylinderGeometry, DoubleSide,
  Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SphereGeometry, SRGBColorSpace, TubeGeometry, Vector3,
  type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
type ShellSection = { y: number; side: number; nose: number; corner: number; shoulder: number };

function surface(color: number, roughness: number, metalness = 0) {
  return new MeshStandardMaterial({ color, roughness, metalness });
}

function paintTexture(width: number, height: number, paint: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Drone textures require a 2D canvas");
  paint(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function addMesh(parent: Group, geometry: BufferGeometry, material: Material, position: Point) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function housing(parent: Group, material: Material, size: Point, position: Point, radius: number) {
  return addMesh(parent, new RoundedBoxGeometry(...size, 2, radius), material, position);
}

function cylinder(parent: Group, material: Material, radius: number, height: number, point: Point, sides = 24, bottom = radius) {
  return addMesh(parent, new CylinderGeometry(radius, bottom, height, sides), material, point);
}

function spar(parent: Group, material: Material, radius: number, from: Point, to: Point) {
  const start = new Vector3(...from);
  const travel = new Vector3(...to).sub(start);
  const centre = start.addScaledVector(travel, .5);
  const mesh = cylinder(parent, material, radius, travel.length(), [centre.x, centre.y, centre.z]);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), travel.normalize());
  return mesh;
}

function line(parent: Group, material: Material, radius: number, points: Point[]) {
  const curve = new CatmullRomCurve3(points.map(point => new Vector3(...point)));
  return addMesh(parent, new TubeGeometry(curve, 18, radius, 8), material, [0, 0, 0]);
}

function shellRing({ y, side, nose, corner, shoulder }: ShellSection): Point[] {
  return [
    [-corner, y, nose], [corner, y, nose], [side, y, shoulder], [side, y, -shoulder],
    [corner, y, -nose], [-corner, y, -nose], [-side, y, -shoulder], [-side, y, shoulder],
  ];
}

function addShell(parent: Group, white: Material, shoulder: Material, base: Material) {
  const rings = [
    { y: -.32, side: .77, nose: .68, corner: .40, shoulder: .42 },
    { y: -.25, side: .93, nose: .85, corner: .49, shoulder: .52 },
    { y: .08, side: 1.02, nose: .95, corner: .55, shoulder: .49 },
    { y: .42, side: .79, nose: .67, corner: .46, shoulder: .39 },
    { y: .49, side: .69, nose: .60, corner: .42, shoulder: .36 },
  ].map(shellRing);
  const panelVertices = new Map<Material, number[]>();
  const triangle = (material: Material, a: Point, b: Point, c: Point) => {
    const vertices = panelVertices.get(material) ?? [];
    vertices.push(...a, ...b, ...c);
    panelVertices.set(material, vertices);
  };
  const top = rings[rings.length - 1];
  for (let side = 0; side < top.length; side++) {
    const next = (side + 1) % top.length;
    triangle(white, [0, top[0][1], 0], top[side], top[next]);
    triangle(base, [0, rings[0][0][1], 0], rings[0][next], rings[0][side]);
    for (let row = 0; row < rings.length - 1; row++) {
      const lower = rings[row];
      const upper = rings[row + 1];
      const material = row < 2 ? base : side === 0 || row === 3 ? white : shoulder;
      triangle(material, lower[side], lower[next], upper[next]);
      triangle(material, lower[side], upper[next], upper[side]);
    }
  }
  for (const [material, vertices] of panelVertices) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    geometry.computeVertexNormals();
    addMesh(parent, geometry, material, [0, 0, 0]);
  }
}

const bladeSpan = .88;

// Closed airfoil sections taper and twist along the length of the blade.
function propellerBlade(direction: number) {
  const stations = [
    [.065, 0, .082, .30], [.20, .006, .157, .29], [.40, .036, .193, .23],
    [.63, .070, .162, .16], [.80, .086, .095, .095], [bladeSpan, .081, .013, .055],
  ];
  const profile = [[-.50, 0], [-.28, .086], [.14, .105], [.50, 0], [.16, -.052], [-.30, -.046]];
  const positions: number[] = [];
  const indices: number[] = [];
  for (const [span, sweep, chord, twist] of stations) {
    for (const [along, camber] of profile) {
      positions.push(span, chord * (camber + along * Math.sin(twist)), direction * (sweep + chord * along * Math.cos(twist)));
    }
  }
  const triangle = (a: number, b: number, c: number) => {
    if (direction > 0) indices.push(a, b, c);
    else indices.push(a, c, b);
  };
  const count = profile.length;
  const tip = (stations.length - 1) * count;
  for (let start = 0; start < tip; start += count) {
    for (let point = 0; point < count; point++) {
      const a = start + point;
      const b = start + (point + 1) % count;
      triangle(a, b, b + count);
      triangle(a, b + count, a + count);
    }
  }
  for (let point = 1; point < count - 1; point++) {
    triangle(0, point + 1, point);
    triangle(tip, tip + point, tip + point + 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Merge fixed fittings by material, leaving the nozzle and rotors independent.
function batchAirframe(airframe: Group) {
  const groups = new Map<Material, Mesh[]>();
  for (const child of airframe.children) {
    if (!(child instanceof Mesh) || Array.isArray(child.material) || child.material.transparent || !child.geometry.hasAttribute("uv")) continue;
    const parts = groups.get(child.material) ?? [];
    parts.push(child);
    groups.set(child.material, parts);
  }
  for (const [material, parts] of groups) {
    if (parts.length < 2) continue;
    const pieces = parts.map(part => {
      part.updateMatrix();
      const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone();
      return geometry.applyMatrix4(part.matrix);
    });
    const merged = mergeGeometries(pieces);
    pieces.forEach(piece => piece.dispose());
    if (!merged) continue;
    parts.forEach(part => { airframe.remove(part); part.geometry.dispose(); });
    addMesh(airframe, merged, material, [0, 0, 0]);
  }
}

// The reconstructed aircraft uses +Y up and +Z forward.
export function buildWashingDrone() {
  const rig = new Group();
  const airframe = new Group();
  rig.add(airframe);
  airframe.position.y = .35;
  const white = surface(0xe3e7e7, .34, .14);
  const shoulders = surface(0x555e64, .34, .36);
  const chassis = surface(0x282c30, .38, .3);
  const black = surface(0x171c21, .36, .42);
  const rubber = surface(0x16191b, .83);
  const steel = surface(0x9ca6ac, .29, .78);
  const brass = surface(0xb58b49, .31, .68);
  const tank = surface(0xd2d9da, .62, .03);
  const lens = surface(0xb9c5c9, .18, .55);
  const red = new MeshStandardMaterial({ color: 0x920f16, emissive: 0xe31a20, emissiveIntensity: .37, roughness: .33 });
  const carbon = surface(0x909da5, .37, .38);
  carbon.map = paintTexture(32, 32, context => {
    for (let row = 0; row < 8; row++) {
      for (let column = 0; column < 8; column++) {
        context.fillStyle = (column + row * 3) % 4 < 2 ? "#4d5559" : "#31373b";
        context.fillRect(column * 4, row * 4, 4, 4);
      }
    }
  });
  carbon.map.wrapS = carbon.map.wrapT = RepeatWrapping;
  carbon.map.repeat.set(6, 9);
  const badge = paintTexture(512, 256, context => {
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.fillStyle = "#151619";
    context.font = "bold 80px Arial, sans-serif";
    context.fillText("SkyTech", 256, 90);
    context.font = "italic bold 76px Arial, sans-serif";
    context.textAlign = "right";
    context.fillText("SC", 252, 172);
    context.textAlign = "left";
    context.fillStyle = "#cd1b24";
    context.fillText("35", 254, 172);
  });
  const blur = paintTexture(128, 128, context => {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#aeb9c100");
    gradient.addColorStop(.21, "#aeb9c100");
    gradient.addColorStop(.47, "#aeb9c14c");
    gradient.addColorStop(.81, "#b7c3cd91");
    gradient.addColorStop(.91, "#aeb9c14c");
    gradient.addColorStop(1, "#aeb9c100");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  });

  addShell(airframe, white, shoulders, chassis);
  const logo = addMesh(airframe, new PlaneGeometry(.72, .36), new MeshBasicMaterial({ map: badge, transparent: true, depthWrite: false }), [0, .245, .822]);
  logo.rotation.x = -Math.atan2(.28, .34);

  cylinder(airframe, steel, .29, .044, [0, .509, .035]);
  cylinder(airframe, black, .26, .12, [0, .572, .035]);
  cylinder(airframe, chassis, .238, .027, [0, .641, .035]);
  line(airframe, rubber, .032, [[-.26, .49, -.39], [-.20, .684, -.43], [.20, .684, -.43], [.26, .49, -.39]]);
  housing(airframe, black, [.62, .30, .08], [0, -.035, -.89], .035);
  for (let vent = -3; vent <= 3; vent++) {
    housing(airframe, shoulders, [.018, .19, .025], [vent * .072, -.032, -.94], .007);
  }

  const rotors: { pivot: Group; direction: number }[] = [];
  const blade = new MeshStandardMaterial({ color: 0x272d32, metalness: .22, roughness: .39, transparent: true, depthWrite: false });
  const bladeMark = new MeshStandardMaterial({ color: 0xe2e5e5, roughness: .5, transparent: true, depthWrite: false });
  const rotorBlur = new MeshBasicMaterial({ map: blur, transparent: true, depthWrite: false, side: DoubleSide, opacity: 0 });

  for (const x of [-1, 1]) {
    cylinder(airframe, black, .038, .29, [x * .48, .578, -.25]);
    addMesh(airframe, new SphereGeometry(.036, 12, 8), rubber, [x * .48, .724, -.25]);
    const vent = housing(airframe, chassis, [.032, .013, .18], [x * .41, .494, .35], .006);
    vent.rotation.y = x * .24;

    line(airframe, red, .017, [[x * .60, .027, .882], [x * .79, .054, .72], [x * .988, .086, .497]]);
    const lamp = new Group();
    lamp.position.set(x * .69, -.135, .793);
    lamp.rotation.y = x * .68;
    airframe.add(lamp);
    cylinder(lamp, black, .104, .048, [0, 0, 0]).rotation.x = Math.PI / 2;
    cylinder(lamp, steel, .074, .025, [0, 0, .031]).rotation.x = Math.PI / 2;
    cylinder(lamp, lens, .054, .012, [0, 0, .051], 12).rotation.x = Math.PI / 2;

    for (const z of [-1, 1]) {
      const motor: Point = [x * (z > 0 ? 1.92 : 1.74), .22, z * 1.29];
      const joint: Point = [x * .80, -.009, z * .53];
      const armTip: Point = [motor[0], .18, motor[2]];
      const hinge = housing(airframe, black, [.37, .34, .37], joint, .065);
      hinge.rotation.y = -x * z * .46;
      cylinder(airframe, chassis, .119, .075, [joint[0], .184, joint[2]]);
      cylinder(airframe, steel, .035, .022, [joint[0], .229, joint[2]], 6);
      spar(airframe, carbon, .128, joint, armTip);
      for (const at of [.18, .86]) {
        const collarStart: Point = [joint[0] + (armTip[0] - joint[0]) * at, joint[1] + (armTip[1] - joint[1]) * at, joint[2] + (armTip[2] - joint[2]) * at];
        const collarEnd: Point = [collarStart[0] + x * .10, collarStart[1] + .016, collarStart[2] + z * .07];
        spar(airframe, black, .149, collarStart, collarEnd);
      }
      housing(airframe, black, [.44, .29, .44], [motor[0], .102, motor[2]], .084);
      cylinder(airframe, steel, .205, .030, [motor[0], .258, motor[2]]);
      cylinder(airframe, black, .193, .159, [motor[0], .350, motor[2]], 32);
      for (const y of [.315, .351, .387]) cylinder(airframe, chassis, .197, .014, [motor[0], y, motor[2]], 32);
      cylinder(airframe, red, .096, .019, [motor[0], .449, motor[2]]);
      for (const dx of [-.14, .14]) {
        for (const dz of [-.14, .14]) cylinder(airframe, steel, .021, .025, [motor[0] + dx, .247, motor[2] + dz], 8);
      }

      const direction = x * z;
      const pivot = new Group();
      pivot.position.set(motor[0], .489, motor[2]);
      pivot.rotation.y = z * .18 + x * .34;
      airframe.add(pivot);
      rotors.push({ pivot, direction });
      cylinder(pivot, shoulders, .105, .052, [0, .001, 0]);
      cylinder(pivot, black, .050, .030, [0, .045, 0], 6);
      const shape = propellerBlade(direction);
      for (const side of [-1, 1]) {
        addMesh(pivot, shape, blade, [0, 0, 0]).rotation.y = side < 0 ? Math.PI : 0;
        const mark = housing(pivot, bladeMark, [.030, .009, .053], [side * .805, .012, side * direction * .086], .004);
        mark.rotation.z = side * .04;
      }
      const disk = addMesh(pivot, new PlaneGeometry(bladeSpan * 2, bladeSpan * 2), rotorBlur, [0, -.008, 0]);
      disk.rotation.x = -Math.PI / 2;

      const legTop: Point = [x * .67, -.24, z * .57];
      const legEnd: Point = [x * 1.05, -1.34, z * .65];
      spar(airframe, carbon, .052, legTop, legEnd);
      spar(airframe, black, .067, legTop, [x * .76, -.50, z * .59]);
      spar(airframe, black, .066, [x * .99, -1.17, z * .64], legEnd);
      spar(airframe, shoulders, .022, [x * .52, -.35, z * .59], [x * .82, -.68, z * .60]);
      housing(airframe, rubber, [.16, .105, .245], [x * 1.05, -1.366, z * .76], .046);
      cylinder(airframe, steel, .026, .015, [x * 1.05, -1.304, z * .69], 8);
    }

    spar(airframe, carbon, .057, [x * 1.05, -1.353, -.78], [x * 1.05, -1.353, .78]);
    housing(airframe, tank, [.49, .57, .77], [x * .274, -.588, -.12], .104);
    housing(airframe, black, [.062, .68, .81], [x * .37, -.601, -.13], .025);
    line(airframe, rubber, .030, [[x * .52, -.30, .49], [x * .48, -.53, .57], [x * .43, -.86, .52], [x * .27, -1.04, .65]]);
    line(airframe, black, .035, [[x * .51, -.33, .51], [x * .43, -.43, .67], [x * .22, -.49, .72], [x * .07, -.47, .72]]);
    cylinder(airframe, brass, .044, .08, [x * .43, -.81, .53], 8);
  }

  spar(airframe, carbon, .041, [-.94, -1.03, .68], [.94, -1.03, .68]);
  housing(airframe, black, [.30, .21, .19], [0, -1.02, .70], .041);
  cylinder(airframe, black, .082, .147, [0, -.42, .71]);
  cylinder(airframe, brass, .064, .072, [0, -.52, .71], 8);
  cylinder(airframe, rubber, .059, .41, [0, -.75, .71]);
  cylinder(airframe, brass, .067, .076, [0, -.93, .71], 8);
  for (const x of [-.108, .108]) cylinder(airframe, steel, .024, .014, [x, -1.03, .805], 8).rotation.x = Math.PI / 2;

  const nozzle = new Group();
  nozzle.position.set(0, -1.055, .795);
  airframe.add(nozzle);
  cylinder(nozzle, black, .057, .126, [0, 0, .051]).rotation.x = Math.PI / 2;
  cylinder(nozzle, brass, .054, .081, [0, 0, .143], 8).rotation.x = Math.PI / 2;
  cylinder(nozzle, brass, .024, .09, [0, 0, .212], 12, .037).rotation.x = Math.PI / 2;
  cylinder(nozzle, black, .015, .013, [0, 0, .259], 16).rotation.x = Math.PI / 2;

  batchAirframe(airframe);

  return {
    rig,
    animate(delta: number, spin: number, nozzlePitch: number) {
      const angle = 2 * Math.PI * 11.4 * spin * delta;
      for (const { pivot, direction } of rotors) pivot.rotation.y = (pivot.rotation.y + angle * direction) % (2 * Math.PI);
      rotorBlur.opacity = .31 * spin;
      blade.opacity = 1 - .65 * spin;
      bladeMark.opacity = 1 - .83 * spin;
      nozzle.rotation.x = nozzlePitch;
    },
    dispose() {
      const geometries = new Set<BufferGeometry>();
      const materials = new Set<Material>();
      rig.traverse(object => {
        if (object instanceof Mesh) {
          geometries.add(object.geometry);
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
        }
      });
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      carbon.map?.dispose();
      badge.dispose();
      blur.dispose();
      rig.clear();
    },
  };
}
