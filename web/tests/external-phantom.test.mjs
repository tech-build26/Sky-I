import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import { Group, Texture, Vector3 } from 'three';
import { createPhantom, disposePhantom, optimizePhantom } from '../src/components/skyi/phantom/phantom-model.mjs';

const sourceRoot=new URL('../../phantom/',import.meta.url);
const componentRoot=new URL('../src/components/skyi/',import.meta.url);
function compiled(file,replacements={}){
  let source=ts.transpileModule(readFileSync(new URL(file,componentRoot),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText;
  for(const [from,to] of Object.entries({three:import.meta.resolve('three'),...replacements}))source=source.replaceAll(`"${from}"`,`"${to}"`);
  return `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
}
const {createPhantomMotion}=await import(compiled('phantom/phantom-motion.ts'));
const {buildExternalDrone}=await import(compiled('external-drone-model.ts',{
  './phantom/phantom-model.mjs':new URL('phantom/phantom-model.mjs',componentRoot).href,
  './phantom/phantom-motion':compiled('phantom/phantom-motion.ts'),
}));

// Execute the owner's actual useFrame callback with minimal host hook bindings.
// This compares the integrated animation to the supplied code rather than a
// second handwritten copy of its timing/targets.
function originalMotion(model){
  const refs=[];let refIndex=0,stateIndex=0,frame;
  const hooks={
    useRef:initial=>{const i=refIndex++;return refs[i]??= {current:initial===null?new Group():initial};},
    useState:()=>[stateIndex++===0?model:null,()=>{}],
    useMemo:fn=>fn(),useEffect:()=>{},
  };
  const exports={};
  const source=ts.transpileModule(readFileSync(new URL('src/PhantomDrone.tsx',sourceRoot),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  vm.runInNewContext(source,{exports,require:name=>{
    if(name==='react')return hooks;
    if(name==='react/jsx-runtime')return {jsx:()=>null,jsxs:()=>null};
    if(name==='@react-three/fiber')return {useFrame:fn=>{frame=fn;},useThree:()=>({gl:{},invalidate:()=>{}})};
    if(name==='three')return {MathUtils:threeMath};
    return {createPhantom,disposePhantom,optimizePhantom};
  }});
  return {rig:()=>refs[0].current,update:(dt,pitch=8,yaw=0,hovering=true)=>{
    refIndex=0;stateIndex=0;
    exports.default({motion:hovering?'hover':'rest',gimbalPitchDegrees:pitch,gimbalYawDegrees:yaw});
    frame(null,dt);
  }};
}
const {MathUtils:threeMath}=await import('three');

test('integrated geometry, declaration, badge and static reference retain supplied bytes',()=>{
  for(const [source,destination] of [
    ['src/phantom-model.mjs','src/components/skyi/phantom/phantom-model.mjs'],
    ['src/phantom-model.d.mts','src/components/skyi/phantom/phantom-model.d.mts'],
    ['public/drone-assets/phantom/textures/phantom-badge.png','public/drone-assets/phantom/textures/phantom-badge.png'],
    ['reference/phantom-perspective.png','public/drone-assets/phantom/reference/phantom-perspective.png'],
  ])assert.deepEqual(readFileSync(new URL(source,sourceRoot)),readFileSync(new URL(`../${destination}`,import.meta.url)));
});

test('hover, spin-up/down, opposing props, blur, LED cadence and stabilized gimbal match supplied animation',()=>{
  const a=optimizePhantom(createPhantom()),b=optimizePhantom(createPhantom());
  const integrated=createPhantomMotion(a),original=originalMotion(b);
  const snapshot=(model,rig)=>{
    const values=[...rig.position.toArray(),rig.rotation.x,rig.rotation.z];
    for(const name of ['Gimbal_Yaw','Gimbal_Roll','Gimbal_Pitch','Rotor_0','Rotor_1','Rotor_2','Rotor_3'])values.push(...model.getObjectByName(name).rotation.toArray().slice(0,3));
    for(let i=0;i<4;i++)values.push(model.getObjectByName(`RotorBlur_${i}`).material.opacity,model.getObjectByName(`LED_${i}`).material.emissiveIntensity);
    values.push(model.getObjectByName('Twisted propeller blade').material.opacity);
    return values;
  };
  for(const [dt,pitch,yaw,hover] of [[1/60,8,0,true],[1/30,100,80,true],[1/144,-80,-90,true],[.4,20,15,true],[1/60,8,0,false]]){
    for(let i=0;i<180;i++){
      integrated.update(dt,pitch,yaw,hover);original.update(dt,pitch,yaw,hover);
      assert.deepEqual(snapshot(a,integrated.rig),snapshot(b,original.rig()));
    }
  }
  const frozen=snapshot(a,integrated.rig);integrated.update(0,80,80);assert.deepEqual(snapshot(a,integrated.rig),frozen,'paused clock cannot move any animation part');
  disposePhantom(a);disposePhantom(b);
});

test('real model keeps original dimensions/pivots and disposes all owned GPU resources once',()=>{
  const badge=new Texture(),external=buildExternalDrone(badge);
  const model=external.aircraft.getObjectByName('Phantom_4');
  assert.equal(model.userData.motorDiagonalMm,350);
  const rotor0=model.getObjectByName('Rotor_0'),rotor2=model.getObjectByName('Rotor_2');
  assert.ok(Math.abs(rotor0.position.distanceTo(rotor2.position)-3.5)<1e-8);
  model.updateMatrixWorld(true);const before=rotor0.getWorldPosition(new Vector3());
  const camera=model.getObjectByName('4K camera housing');
  const cameraBefore=camera.getWorldDirection(new Vector3());
  for(let i=0;i<120;i++)external.update(1/60,40,20);
  model.updateMatrixWorld(true);
  assert.ok(camera.getWorldDirection(new Vector3()).angleTo(cameraBefore)>.4,'camera turns around its actual motor pivots');
  // Tiny supplied hover moves the rig; gimbal changes do not move the motor pivots.
  assert.ok(rotor0.getWorldPosition(new Vector3()).distanceTo(before)<.04);
  const resources=new Set([badge]);
  model.traverse(object=>{if(object.isMesh){resources.add(object.geometry);for(const m of Array.isArray(object.material)?object.material:[object.material])resources.add(m);}});
  const counts=new Map();for(const resource of resources)resource.addEventListener('dispose',()=>counts.set(resource,(counts.get(resource)||0)+1));
  external.dispose();assert.equal(counts.size,resources.size);for(const count of counts.values())assert.equal(count,1);
  assert.equal(model.children.length,0);
});
