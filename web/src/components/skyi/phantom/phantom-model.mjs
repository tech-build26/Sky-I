import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Original, reference-built geometry. Units are decimetres: motor diagonal = 3.5.
// Local forward is +Z. Named pivots are retained in the exported GLB.
export function createPhantom({ badgeTexture = null } = {}) {
  const drone = new THREE.Group();
  drone.name = 'Phantom_4';
  const pearl = new THREE.MeshPhysicalMaterial({ name: 'Pearl white polycarbonate', color: '#eef0ef', roughness: .23, metalness: .04, clearcoat: .65, clearcoatRoughness: .18 });
  const white = pearl.clone(); white.roughness = .34;
  const aluminium = new THREE.MeshStandardMaterial({ name: 'Brushed aluminium', color: '#acb3b7', metalness: .88, roughness: .26 });
  const black = new THREE.MeshStandardMaterial({ name: 'Black polymer', color: '#111417', roughness: .4 });
  const rubber = new THREE.MeshStandardMaterial({ name: 'Rubber feet', color: '#292c2d', roughness: .82 });
  const glass = new THREE.MeshPhysicalMaterial({ name: 'Optical glass', color: '#14202a', metalness: .55, roughness: .08, clearcoat: 1, iridescence: .8, iridescenceIOR: 1.38 });
  const seam = new THREE.MeshStandardMaterial({ color: '#9c9f9e', roughness: .55 });
  function mesh(geo, mat, pos=[0,0,0], parent=drone, name='') {
    const object = new THREE.Mesh(geo,mat); object.position.set(...pos); object.name=name;
    object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
  }
  function box(size,pos,mat=pearl,parent=drone,r=.025,name='') { return mesh(new RoundedBoxGeometry(...size,3,r),mat,pos,parent,name); }
  function cylinder(radius,height,pos,mat=aluminium,parent=drone,r2=radius,name='') { return mesh(new THREE.CylinderGeometry(radius,r2,height,64,1),mat,pos,parent,name); }
  function sphere(radius,pos,mat,parent=drone,scale=[1,1,1]) { const s=mesh(new THREE.SphereGeometry(radius,32,24),mat,pos,parent); s.scale.set(...scale);return s; }
  function tube(points,radius,mat=pearl,parent=drone) {
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    return mesh(new THREE.TubeGeometry(curve,64,radius,12,false),mat,[0,0,0],parent);
  }
  function screw(pos,parent=drone) {
    cylinder(.025,.009,pos,aluminium,parent);
    box([.031,.004,.006],[pos[0],pos[1]+.006,pos[2]],black,parent,.001);
  }

  // A single continuous lofted X-shaped clamshell, rather than intersecting arms.
  const quadrant=[[0,1.02],[.40,1.02],[.77,1.13],[1.11,1.40],[1.30,1.45],[1.46,1.31],[1.42,1.13],[1.08,.82],[.80,.43],[.76,0]];
  const outline=[...quadrant,...quadrant.slice(0,-1).reverse().map(([x,z])=>[x,-z]),...quadrant.slice(1).map(([x,z])=>[-x,-z]),...quadrant.slice(0,-1).reverse().map(([x,z])=>[-x,z])];
  outline.pop(); // closed Catmull-Rom already joins the last point to the first
  const contour=new THREE.CatmullRomCurve3(outline.map(([x,z])=>new THREE.Vector3(x,0,z)),true,'catmullrom',.35);
  const ringCount=64, segments=256;
  function shell(upper) {
    // A real shared pole closes the crown. Cosine-spaced radial rings resolve
    // the turned-over perimeter without a collapsed ring of sliver triangles.
    const positions=[0,upper ? .488 : -.247,0],uvs=[.5,.5],indices=[];
    for(let j=1;j<=ringCount;j++) {
      const r=Math.sin(j/ringCount*Math.PI/2);
      for(let i=0;i<=segments;i++) {
        const p=contour.getPoint(i/segments);const x=p.x*r,z=p.z*r;
        const round=Math.sqrt(Math.max(0,1-r*r));
        const dome=Math.exp(-((x/.72)**2+(z/.94)**2)*1.5);
        const y=upper ? .028+.14*round+.32*dome*round : .018-.18*round-.085*dome*round;
        positions.push(x,y,z);uvs.push(x/3+.5,z/3+.5);
        if(j===1&&i<segments){const a=1+i;if(upper)indices.push(0,a,a+1);else indices.push(0,a+1,a);}
        if(j<ringCount&&i<segments) {
          const a=1+(j-1)*(segments+1)+i,b=a+segments+1;
          if(upper)indices.push(a,b,a+1,b,b+1,a+1);else indices.push(a,a+1,b,b,a+1,b+1);
        }
      }
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();
    const normals=geometry.attributes.normal;
    normals.setXYZ(0,0,upper?1:-1,0);
    // UV closure duplicates vertices; weld their normals so specular highlights
    // cross the front meridian without a visible lighting seam.
    for(let j=0;j<ringCount;j++){
      const a=1+j*(segments+1),b=a+segments;
      const n=new THREE.Vector3().fromBufferAttribute(normals,a).add(new THREE.Vector3().fromBufferAttribute(normals,b)).normalize();
      normals.setXYZ(a,n.x,n.y,n.z);normals.setXYZ(b,n.x,n.y,n.z);
    }
    return mesh(geometry,upper?pearl:white,[0,0,0],drone,upper?'Upper continuous shell':'Lower continuous shell');
  }
  shell(true);shell(false);
  const seamPoints=contour.getPoints(240).map(p=>[p.x,.023,p.z]);tube(seamPoints,.006,seam);

  // Battery latch, rear interface and charge indicators.
  box([.78,.29,.075],[0,.035,-.91],white,drone,.065,'Rear battery');
  box([.47,.13,.024],[0,.03,-.957],rubber,drone,.035,'Battery release');
  const power=cylinder(.066,.012,[0,.09,-.976],black);power.rotation.x=Math.PI/2;
  const powerRing=mesh(new THREE.TorusGeometry(.041,.004,8,48),new THREE.MeshStandardMaterial({color:'#6bc49c',emissive:'#1f6a43',emissiveIntensity:.3}),[0,.09,-.984]);
  for(let i=0;i<4;i++)box([.053,.011,.009],[(i-1.5)*.079,-.008,-.965],new THREE.MeshStandardMaterial({color:'#8cbf94',emissive:'#408955',emissiveIntensity:.3}),drone,.004);
  box([.14,.043,.009],[.47,-.07,-.82],black,drone,.007,'USB port');
  box([.19,.018,.009],[-.47,-.07,-.82],black,drone,.003,'MicroSD slot');

  // Original Phantom 4 forward stereo sensors: no Pro side / rear sensors.
  for(const side of [-1,1]) {
    const sensor=cylinder(.080,.029,[side*.40,-.095,.925],white);sensor.rotation.x=Math.PI/2;
    const bezel=cylinder(.057,.032,[side*.40,-.095,.946],black);bezel.rotation.x=Math.PI/2;
    const optic=cylinder(.044,.034,[side*.40,-.095,.958],glass);optic.rotation.x=Math.PI/2;
    const core=cylinder(.023,.035,[side*.40,-.095,.964],black);core.rotation.x=Math.PI/2;
    sphere(.009,[side*.40-.014,-.077,.986],glass,drone,[1,1,.22]);
  }
  // Intake slots, cooling ribs and fasteners under each arm.
  for(const sx of [-1,1])for(const sz of [-1,1]) {
    for(let i=0;i<6;i++) {
      const slot=box([.015,.014,.11],[sx*(.71+i*.038),-.10,sz*(.60+i*.033)],black,drone,.005);
      slot.rotation.y=sx*sz*.65;
    }
    screw([sx*.65,-.145,sz*.60]);screw([sx*1.28,-.052,sz*1.28]);
  }

  // Tall, swept landing struts and continuous skids.
  for(const side of [-1,1]) {
    const x=side*.64;
    for(const end of [-1,1]) {
      const leg=tube([[x,-.12,end*.67],[side*.70,-.34,end*.67],[side*.79,-.75,end*.70],[side*.82,-1.14,end*.74]],.065,white);
      leg.name='Landing strut';
      box([.10,.021,.16],[side*.82,-1.212,end*.70],rubber,drone,.009,'Landing pad');
      // Embedded antenna details on the inner face of each leg.
      box([.009,.31,.020],[side*.744,-.71,end*.70],seam,drone,.003,'Antenna strip');
    }
    tube([[side*.82,-1.14,-.83],[side*.83,-1.17,-.72],[side*.83,-1.17,.74],[side*.82,-1.14,.84]],.052,white).name='Landing skid';
  }
  // Integrated belly fairing intersects the shell, so the suspension cannot
  // appear to hang beneath a gap. Both plates overlap their rubber isolators.
  box([.65,.14,.53],[0,-.215,.14],white,drone,.065,'Integrated belly gimbal fairing');
  const upperPlate=box([.60,.025,.47],[0,-.2725,.14],white,drone,.035,'Gimbal upper suspension plate');
  for(const x of [-.22,.22])for(const z of [-.01,.29]){
    cylinder(.036,.045,[x,-.301,z],rubber,drone,.041,'Gimbal vibration isolator');
    cylinder(.042,.006,[x,-.281,z],aluminium);
    cylinder(.042,.006,[x,-.321,z],aluminium);
  }
  box([.55,.030,.42],[0,-.333,.14],white,drone,.04,'Gimbal lower suspension plate');
  for(const x of [-.21,.21]) {
    const sonic=cylinder(.085,.02,[x,-.266,-.49],aluminium); 
    cylinder(.064,.022,[x,-.278,-.49],black);
    for(let i=-2;i<=2;i++)box([.095,.003,.005],[x,-.291,-.49+i*.018],aluminium,drone,.001);
    sonic.name='Downward ultrasonic sensor';
  }
  const bottomEye=cylinder(.047,.018,[0,-.276,-.40],glass);bottomEye.name='Downward vision camera';

  // Every pivot lies on the actual motor axis. Fixed housings belong to the
  // preceding stage; rotating flanges belong to the following stage. The
  // slight axial overlap is intentional: it models an inserted bearing shaft.
  const marker=(name,parent,pos=[0,0,0],axis=[0,1,0])=>{
    const o=new THREE.Object3D();o.name=name;o.position.set(...pos);o.userData.axis=axis;parent.add(o);return o;
  };
  marker('Mount_Body_Anchor',upperPlate,[0,.0125,0]);
  const yawHousing=cylinder(.122,.080,[0,-.380,.18],white,drone,.124,'Yaw fixed motor housing');
  cylinder(.125,.008,[0,-.414,.18],aluminium,drone,.125,'Yaw bearing seam');
  marker('Mount_Yaw_Stator',yawHousing);
  const yaw=new THREE.Group();yaw.name='Gimbal_Yaw';yaw.position.set(0,-.416,.18);drone.add(yaw);
  const yawFlange=cylinder(.120,.038,[0,-.010,0],white,yaw,.120,'Yaw rotating motor flange');
  marker('Mount_Yaw_Rotor',yawFlange);
  // A single vertical support runs from the yaw flange into the roll housing.
  box([.090,.205,.075],[0,-.1225,-.0675],aluminium,yaw,.019,'Continuous yaw-to-roll arm');
  const rollHousing=cylinder(.079,.110,[0,-.200,-.095],aluminium,yaw,.079,'Roll fixed motor housing');
  rollHousing.rotation.x=Math.PI/2;
  marker('Mount_Roll_Stator',rollHousing);
  const roll=new THREE.Group();roll.name='Gimbal_Roll';roll.position.set(0,-.200,-.095);yaw.add(roll);
  const rollFlange=cylinder(.073,.040,[0,0,.050],white,roll,.073,'Roll rotating motor flange');rollFlange.rotation.x=Math.PI/2;
  marker('Mount_Roll_Rotor',rollFlange);
  // Continuous L cradle: the top crosspiece intersects the moving roll disk;
  // its left cheek intersects the fixed pitch motor at the camera's true axis.
  box([.30,.060,.130],[-.11,0,.095],aluminium,roll,.018,'Roll cradle crosspiece');
  box([.055,.205,.130],[-.23,-.0925,.190],aluminium,roll,.017,'Roll cradle pitch cheek');
  const pitchHousing=cylinder(.093,.085,[-.245,-.190,.240],aluminium,roll,.093,'Pitch fixed motor housing');pitchHousing.rotation.z=-Math.PI/2;
  marker('Mount_Pitch_Stator',pitchHousing);
  const pitch=new THREE.Group();pitch.name='Gimbal_Pitch';pitch.position.set(0,-.190,.240);roll.add(pitch);
  const camera=box([.40,.33,.27],[0,0,0],white,pitch,.060,'4K camera housing');
  const sideMotor=cylinder(.088,.030,[-.1975,0,0],white,pitch,.088,'Pitch rotating camera flange');sideMotor.rotation.z=-Math.PI/2;
  marker('Mount_Pitch_Rotor',sideMotor);
  const rightMotor=cylinder(.085,.035,[.211,0,0],aluminium,pitch,.085,'Camera right end cap');rightMotor.rotation.z=-Math.PI/2;
  const surround=cylinder(.153,.032,[0,-.008,.139],white,pitch);surround.rotation.x=Math.PI/2;
  const rim=cylinder(.133,.033,[0,-.008,.160],aluminium,pitch);rim.rotation.x=Math.PI/2;
  const lensBarrel=cylinder(.119,.044,[0,-.008,.184],black,pitch);lensBarrel.rotation.x=Math.PI/2;
  for(const [r,z] of [[.105,.209],[.082,.211],[.059,.214]]) {
    mesh(new THREE.TorusGeometry(r,.003,8,80),aluminium,[0,-.008,z],pitch);
  }
  const lens=cylinder(.074,.008,[0,-.008,.216],glass,pitch);lens.rotation.x=Math.PI/2;
  const pupil=cylinder(.038,.009,[0,-.008,.222],black,pitch);pupil.rotation.x=Math.PI/2;
  sphere(.019,[-.026,.024,.229],glass,pitch,[1,.65,.14]);
  // Short slack loops stay with their respective stages instead of spanning
  // unrelated moving pivots as an apparently rigid, disconnected cable.
  tube([[.053,-.050,-.058],[.061,-.11,-.10],[.055,-.18,-.105],[.035,-.22,-.09]],.008,black,yaw).name='Yaw-stage flex cable';
  tube([[-.06,-.02,.05],[-.18,-.015,.075],[-.266,-.10,.17],[-.267,-.17,.21]],.007,black,roll).name='Roll-stage flex cable';

  // Aerodynamic swept/twisted, two-bladed 9450S props; opposing rotation pairs.
  function blade(hand) {
    const positions=[],indices=[];const steps=40,across=10;
    for(let j=0;j<=steps;j++) {
      const t=j/steps,r=.10+t*1.07;
      const chord=(.065+.15*Math.sin(Math.PI*t)**.65)*(1-.5*t);
      const sweep=hand*(.035+Math.pow(t,1.8)*.12);
      const twist=(1-t)*.32+.06;
      for(let i=0;i<=across;i++) {
        const u=i/across;
        const z=(u-.5)*chord;
        positions.push(r, .022*Math.sin(u*Math.PI)*Math.sin(Math.PI*t)+z*Math.sin(twist), sweep+z*Math.cos(twist));
        if(j<steps&&i<across) {const a=j*(across+1)+i,b=a+across+1;indices.push(a,a+1,b,b,a+1,b+1);}
      }
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();return g;
  }
  const propMaterial=pearl.clone();propMaterial.name='Propeller polymer';propMaterial.side=THREE.DoubleSide;propMaterial.roughness=.38;
  const red=new THREE.MeshStandardMaterial({name:'Front red navigation LED',color:'#6e1713',emissive:'#ff2b15',emissiveIntensity:0});
  const green=new THREE.MeshStandardMaterial({name:'Rear green status LED',color:'#123d25',emissive:'#19ff6a',emissiveIntensity:0});
  for(const [i,[sx,sz]] of [[-1,1],[1,1],[1,-1],[-1,-1]].entries()) {
    const x=sx*1.237436867,z=sz*1.237436867;
    cylinder(.217,.10,[x,.075,z],white);
    cylinder(.164,.035,[x,.145,z],black);
    cylinder(.162,.24,[x,.27,z],aluminium,drone,.164,'Motor bell');
    for(const y of [.16,.185,.37])cylinder(.164,.009,[x,y,z],black);
    for(let k=0;k<12;k++) {
      const a=k/12*Math.PI*2;
      const vent=box([.032,.025,.015],[x+Math.sin(a)*.147,.387,z+Math.cos(a)*.147],black,drone,.005);vent.rotation.y=a;
    }
    cylinder(.09,.045,[x,.407,z],aluminium);
    const rotor=new THREE.Group();rotor.name=`Rotor_${i}`;rotor.position.set(x,.44,z);rotor.rotation.y=i*1.13;rotor.userData.direction=sx*sz;drone.add(rotor);
    for(let k=0;k<2;k++){const b=mesh(blade(sx*sz),propMaterial,[0,0,0],rotor);b.rotation.y=k*Math.PI;b.name='Twisted propeller blade';}
    cylinder(.087,.035,[0,.014,0],sx===sz?black:aluminium,rotor);
    sphere(.083,[0,.036,0],pearl,rotor,[1,.62,1]);
    const blurMat=new THREE.MeshStandardMaterial({color:'#e7e8e6',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,roughness:.6});
    const blur=mesh(new THREE.RingGeometry(.17,1.17,96),blurMat,[x,.446,z],drone,`RotorBlur_${i}`);blur.rotation.x=-Math.PI/2;blur.castShadow=false;
    const led=mesh(new THREE.SphereGeometry(.14,32,16),sz>0?red:green,[x,-.061,z],drone,`LED_${i}`);led.scale.set(1.22,.20,.80);
  }

  // Fine rear panel seams and top badge, geometry stays fully self-contained.
  tube([[-.40,.25,-.63],[-.35,.35,-.48],[0,.40,-.46],[.35,.35,-.48],[.40,.25,-.63]],.004,seam);
  const badgeMaterial = new THREE.MeshStandardMaterial({ map: badgeTexture, transparent: true, metalness: .5, roughness: .3, depthWrite: false });
  const badge=mesh(new THREE.PlaneGeometry(.28,.11),badgeMaterial,[0,.490,.035],drone,'Top badge backing');
  badge.rotation.x=-Math.PI/2;badge.visible=Boolean(badgeTexture);
  // Fixed initial camera pose from the reference viewer; no input handling.
  pitch.rotation.x=THREE.MathUtils.degToRad(8);
  drone.userData={units:'decimetres',motorDiagonalMm:350,model:'DJI Phantom 4 (original)',source:'Original reference-built reconstruction; not factory CAD'};
  return drone;
}

// Each factory call owns its resources. Sets prevent duplicate disposal of
// materials shared by the shell, propellers and navigation lenses.
export function disposePhantom(drone) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  drone.traverse(object => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
    }
  });
  geometries.forEach(geometry => geometry.dispose());
  materials.forEach(material => material.dispose());
  textures.forEach(texture => texture.dispose());
  drone.clear();
}

// As in the original viewer, merge static surfaces sharing a material. Keep
// propellers, LED lenses, badge and all pivot groups individually available.
export function optimizePhantom(drone) {
  const groups = [];
  drone.traverse(object => { if (object.isGroup) groups.push(object); });
  for (const group of groups) {
    const batches = new Map();
    for (const object of [...group.children]) {
      if (!object.isMesh || object.children.length || Array.isArray(object.material)
        || /^(LED_|RotorBlur_|Top badge|Twisted propeller blade)/.test(object.name)) continue;
      const key = object.material.uuid + Object.keys(object.geometry.attributes).sort().join()
        + (object.geometry.index ? 'indexed' : 'plain');
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(object);
    }
    for (const meshes of batches.values()) {
      if (meshes.length < 2) continue;
      const copies = meshes.map(mesh => {
        mesh.updateMatrix();
        return mesh.geometry.clone().applyMatrix4(mesh.matrix);
      });
      const geometry = mergeGeometries(copies);
      copies.forEach(copy => copy.dispose());
      if (!geometry) continue;
      const combined = new THREE.Mesh(geometry, meshes[0].material);
      combined.name = 'Phantom static surface batch';
      combined.castShadow = true; combined.receiveShadow = true;
      for (const mesh of meshes) { group.remove(mesh); mesh.geometry.dispose(); }
      group.add(combined);
    }
  }
  return drone;
}
