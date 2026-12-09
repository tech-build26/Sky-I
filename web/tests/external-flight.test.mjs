import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const compile = file => ts.transpileModule(readFileSync(new URL(`../src/components/skyi/${file}.ts`,import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const math = {exports:{}};
vm.runInNewContext(compile("external-flight-math"),{exports:math.exports,Math});
const {damp,wander,gimbalTarget} = math.exports;

test("damping is consistent across refresh rates and remains bounded",()=>{
  const sample = fps => { let x=0; for(let i=0;i<fps;i++) x=damp(x,100,4,1/fps); return x; };
  assert.ok(Math.abs(sample(30)-sample(144))<1e-10);
  assert.ok(sample(60)>0 && sample(60)<100);
});
test("wander stays bounded and continuous without waypoint changes",()=>{
  for(let time=0;time<600;time+=.1){
    const p=wander(time),next=wander(time+.016);
    assert.ok(Math.abs(p.x)<=1 && Math.abs(p.y)<=1);
    assert.ok(Math.abs(next.x-p.x)<.01 && Math.abs(next.y-p.y)<.01);
  }
});
test("all eight camera directions have correct independent signs and bounded limits",()=>{
  for(const x of [-1,0,1]) for(const y of [-1,0,1]) {
    const result=gimbalTarget(700+x*2000,450+y*2000,700,450,1440,900);
    assert.equal(Math.sign(result.yaw)||0,x);
    assert.equal(Math.sign(result.pitch)||0,-y||0);
    assert.ok(Math.abs(result.yaw)<=12 && Math.abs(result.pitch)<=8);
  }
});

function harness({width=1440,height=900,failDraw=false,surface='none',surfaceX=800,copyX=400,homeSide='left',deferCreation=false,failCreation=false}={}) {
  class Events {
    listeners=new Map();
    addEventListener(name,fn){if(!this.listeners.has(name))this.listeners.set(name,new Set());this.listeners.get(name).add(fn);}
    removeEventListener(name,fn){this.listeners.get(name)?.delete(fn);}
    emit(name,event={}){this.listeners.get(name)?.forEach(fn=>fn(event));}
    count(){return [...this.listeners.values()].reduce((sum,set)=>sum+set.size,0);}
  }
  class Node extends Events {
    dataset={};attrs={};hidden=true;
    style={setProperty(name,value){this[name]=value;},removeProperty(name){delete this[name];}};
    setAttribute(name,value){this.attrs[name]=value;}
  }
  const frames=new Map(),poses=[];let id=0,now=0,destroyed=0,resolve,reject;
  const load=new Promise((yes,no)=>{resolve=yes;reject=no;});
  let finishCreation;
  const creation=new Promise(yes=>{finishCreation=yes;});
  const flush=()=>new Promise(yes=>setImmediate(yes));
  const win=Object.assign(new Events(),{scrollY:0});
  const root=new Node(),aircraft=new Node(),canvas=new Node(),slot=new Node(),main=new Node(),opening=new Node(),button=new Node();
  const homeWidth=width<768?width-40:420;
  slot.getBoundingClientRect=()=>({left:homeSide==='right'?width-homeWidth-40:40,top:280-win.scrollY,width:homeWidth,height:homeWidth*850/1464});
  main.getBoundingClientRect=()=>({bottom:7500-win.scrollY});
  opening.getBoundingClientRect=()=>({bottom:800-win.scrollY});
  main.querySelectorAll=()=>[0,1,2,3,4,5].map(index=>({
    querySelectorAll:selector=>selector==='[data-external-look]' ? index===1 && surface==='visible' ? [
      {getBoundingClientRect:()=>({width:0,height:0,left:1400,top:0})},
      {getBoundingClientRect:()=>({width:500,height:240,left:copyX-250,top:1700-win.scrollY})},
    ]:[] : index===1 && surface!=='none' ? [
      {getBoundingClientRect:()=>({width:0,height:0,left:0,top:0})},
      {getBoundingClientRect:()=>surface==='visible'?{width:500,height:260,left:surfaceX,top:1600-win.scrollY}:{width:0,height:0,left:0,top:0}},
    ]:[],
    getBoundingClientRect:()=>({left:index===0&&homeSide==='right'?60:index%2?60:520,right:index===0&&homeSide==='right'?700:index%2?900:1380,top:index*1200+150-win.scrollY,bottom:index*1200+1050-win.scrollY}),
  }));
  root.querySelector=selector=>({'[data-external-aircraft]':aircraft,'[data-external-slot]':slot,main,'#opening':opening,'[data-external-pause]':button,header:{getBoundingClientRect:()=>({height:104})}}[selector]);
  aircraft.querySelector=()=>canvas;
  const exports={};
  vm.runInNewContext(compile("external-flight"),{exports,require:name=>name==="./phantom-handoff"?{expectPhantom:()=>undefined}:math.exports,Math,performance:{now:()=>now},window:win,innerWidth:width,innerHeight:height,document:{activeElement:null},matchMedia:()=>({matches:true}),ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:fn=>{frames.set(++id,fn);return id;},cancelAnimationFrame:key=>frames.delete(key)});
  const controller=exports.createExternalFlight(root,()=>load);
  const step=(count=1)=>{for(let i=0;i<count;i++){now+=1000/60;const work=[...frames.values()];frames.clear();work.forEach(fn=>fn(now));}};
  const renderer={resize(){},draw(pose){if(failDraw)throw Error('GPU failure');poses.push({...pose});},dispose(){destroyed++;}};
  return {root,win,button,canvas,frames,controller,step,poses,last:()=>poses.at(-1),destroyed:()=>destroyed,
    load:async()=>{resolve({createExternalRenderer:()=>failCreation?Promise.reject(Error('texture failure')):deferCreation?creation:renderer});await load;await flush();},
    finishCreation:async()=>{finishCreation(renderer);await flush();},
    fail:async()=>{reject(Error('chunk failure'));await flush();}};
}

test("one clock freezes props/lights on pause, suspends and releases GPU/listeners",async()=>{
  const h=harness();await h.load();assert.equal(h.frames.size,1);h.step(60);assert.equal(h.root.dataset.externalFlight,'flying');
  const time=h.last().time;h.step(10);assert.ok(h.last().time>time);
  h.button.emit('click');h.step();const stopped=h.last().time;h.step(30);
  assert.equal(h.last().time,stopped);assert.equal(h.frames.size,0);
  h.win.scrollY=1600;h.win.emit('scroll');h.step(3);assert.equal(h.last().time,stopped);
  h.button.emit('click');h.step(10);assert.ok(h.last().time>stopped);
  h.controller.sync(true);assert.equal(h.frames.size,0);h.step(60);assert.equal(h.root.dataset.externalFlight,'suspended');
  h.controller.sync(false);h.step(10);assert.equal(h.root.dataset.externalFlight,'flying');
  h.controller.destroy();assert.equal(h.frames.size,0);assert.equal(h.win.count()+h.root.count()+h.button.count()+h.canvas.count(),0);assert.equal(h.destroyed(),1);assert.equal(h.root.dataset.externalEnhanced,undefined);
});
test("flight traverses both sides; real gimbal yaw/pitch retain independent signs",async()=>{
  const h=harness();await h.load();h.step(60);
  h.win.scrollY=1200;h.win.emit('scroll');h.step(180);const right=h.last().x;
  h.win.scrollY=2400;h.win.emit('scroll');h.step(180);const left=h.last().x;
  assert.ok(right>1000 && left<400,`${left} -> ${right}`);
  h.root.emit('pointermove',{pointerType:'mouse',clientX:1440,clientY:0});h.step(60);
  assert.ok(h.last().yaw>.5 && h.last().cameraPitch<-.3);
  const rightYaw=h.last().bodyYaw,rightPitch=h.last().pitch;
  h.root.emit('pointermove',{pointerType:'mouse',clientX:-1440,clientY:1600});h.step(60);
  assert.ok(h.last().yaw<-.5 && h.last().cameraPitch>.3);
  assert.ok(rightYaw-h.last().bodyYaw>.5,'whole aircraft responds visibly to horizontal pointer input');
  assert.ok(h.last().pitch-rightPitch>.2,'whole aircraft responds to vertical pointer input');
  h.win.scrollY=8000;h.win.emit('scroll');h.step(5);assert.equal(h.frames.size,0);assert.equal(h.root.dataset.externalFlight,'offscreen');
  h.win.scrollY=0;h.win.emit('scroll');h.step(10);assert.equal(h.root.dataset.externalFlight,'flying');h.controller.destroy();
});

test("default gaze faces the text through right/left crossings and reverse scroll",async()=>{
  const h=harness({homeSide:'right'});await h.load();h.step(180);
  assert.ok(h.last().bodyYaw<-.5,'right-side opening faces left toward the heading');
  for(const [scroll,direction] of [[1200,-1],[2400,1],[3600,-1],[4800,1],[2400,1],[1200,-1],[0,-1]]){
    h.win.scrollY=scroll;h.win.emit('scroll');h.step(240);
    assert.equal(Math.sign(h.last().bodyYaw),direction,`text-facing body at scroll ${scroll}`);
    assert.equal(Math.sign(h.last().yaw),direction,'camera also biases toward the reading column');
  }
  h.controller.destroy();
});

test("mouse can reverse the default gaze, then idle/leave/focus restores the text-facing pose",async()=>{
  const h=harness({homeSide:'right'});await h.load();h.step(180);
  h.root.emit('pointermove',{pointerType:'mouse',clientX:1440,clientY:100});h.step(35);
  assert.ok(h.last().bodyYaw>.2 && h.last().yaw>0,'mouse on right overrides left-facing idle');
  h.step(180);assert.ok(h.last().bodyYaw<-.5 && h.last().yaw<0,'stationary mouse relinquishes control');
  for(const event of ['pointerleave','focusin']){
    h.root.emit('pointermove',{pointerType:'mouse',clientX:1440,clientY:100});h.step(30);
    assert.ok(h.last().bodyYaw>0);h.root.emit(event);h.step(90);assert.ok(h.last().bodyYaw<-.5);
  }
  h.controller.destroy();
});

test("full-width asset/planning scenes face their actual copy and ignore closed copy targets",async()=>{
  for(const [surfaceX,copyX,direction] of [[800,400,-1],[100,1050,1]]){
    const h=harness({surface:'visible',surfaceX,copyX});await h.load();h.win.scrollY=1200;h.win.emit('scroll');h.step(240);
    assert.equal(Math.sign(h.last().bodyYaw),direction);assert.equal(Math.sign(h.last().yaw),direction);h.controller.destroy();
  }
});
test("chunk failure, first-draw failure and context loss restore the original",async()=>{
  const chunk=harness();await chunk.fail();chunk.step();assert.equal(chunk.root.dataset.externalEnhanced,undefined);assert.equal(chunk.button.hidden,true);chunk.controller.destroy();
  const gpu=harness({failDraw:true});await gpu.load();gpu.step();assert.equal(gpu.root.dataset.externalEnhanced,undefined);assert.equal(gpu.button.hidden,true);gpu.controller.destroy();
  const lost=harness();await lost.load();lost.step();lost.canvas.emit('webglcontextlost');assert.equal(lost.root.dataset.externalEnhanced,undefined);assert.equal(lost.frames.size,0);assert.equal(lost.destroyed(),1);lost.controller.destroy();
});
test("late renderer import after unmount cannot allocate a GPU scene",async()=>{
  const h=harness();h.controller.destroy();await h.load();assert.equal(h.poses.length,0);assert.equal(h.root.dataset.externalEnhanced,undefined);assert.equal(h.frames.size,0);
});

test("pending badge/model initialization after unmount releases its scene; failed texture retains fallback",async()=>{
  const h=harness({deferCreation:true});await h.load();assert.equal(h.root.dataset.externalEnhanced,undefined);
  h.controller.destroy();await h.finishCreation();assert.equal(h.destroyed(),1);assert.equal(h.poses.length,0);assert.equal(h.frames.size,0);
  const failed=harness({failCreation:true});await failed.load();assert.equal(failed.root.dataset.externalEnhanced,undefined);assert.equal(failed.button.hidden,true);failed.controller.destroy();
});

test("a pending scene cannot reappear after context loss, and a menu waits for a successful first draw",async()=>{
  const lost=harness({deferCreation:true});await lost.load();lost.canvas.emit('webglcontextlost');await lost.finishCreation();
  assert.equal(lost.root.dataset.externalEnhanced,undefined);assert.equal(lost.destroyed(),1);assert.equal(lost.frames.size,0);lost.controller.destroy();
  const hidden=harness();hidden.controller.sync(true);await hidden.load();assert.equal(hidden.root.dataset.externalEnhanced,undefined);assert.equal(hidden.poses.length,0);
  hidden.controller.sync(false);hidden.step(3);assert.equal(hidden.root.dataset.externalEnhanced,'true');hidden.controller.destroy();
});
test("desktop flight uses the open scene, ignores closed scenes and preserves phone flight",async()=>{
  const h=harness({surface:'visible'});await h.load();h.win.scrollY=1200;h.win.emit('scroll');h.step(180);
  assert.ok(h.last().x>900 && h.last().x<1150);assert.ok(h.last().size>400);
  assert.ok(h.last().y>480 && h.last().y<580,'aircraft follows imagery below the section heading');h.controller.destroy();
  const closed=harness({surface:'hidden'});await closed.load();closed.win.scrollY=1200;closed.win.emit('scroll');closed.step(180);
  assert.ok(closed.last().size>300,'closing all assets does not shrink the aircraft to a gutter');closed.controller.destroy();
  const plain=harness({width:430,height:932}),scene=harness({width:430,height:932,surface:'visible'});
  await plain.load();await scene.load();
  for(const phone of [plain,scene]){phone.win.scrollY=1200;phone.win.emit('scroll');phone.step(180);}
  assert.deepEqual(scene.last(),plain.last(),'desktop scene integration does not change mobile animation');plain.controller.destroy();scene.controller.destroy();
});
test("a footer shorter than the viewport still fully clears the flight and stops its clock",async()=>{
  const h=harness();await h.load();h.step(60);
  // 7500px main + 500px footer - 900px viewport: actual reachable bottom.
  h.win.scrollY=7100;h.win.emit('scroll');h.step(10);
  assert.equal(h.last().opacity,0);assert.equal(h.root.dataset.externalFlight,'offscreen');assert.equal(h.frames.size,0);
  h.controller.destroy();
});
test("phone cruise clears header; short landscape exits after hero",async()=>{
  for(const width of [320,430]){
    const h=harness({width,height:740});await h.load();h.step(60);h.win.scrollY=650;h.win.emit('scroll');h.step(120);
    assert.ok(h.last().y-h.last().size*.3>=104);assert.equal(h.root.style['--external-band'],'1');h.controller.destroy();
  }
  const h=harness({width:844,height:390});await h.load();h.step(60);h.win.scrollY=900;h.win.emit('scroll');h.step(10);
  assert.equal(h.root.style['--external-band'],'0');assert.equal(h.frames.size,0);h.controller.destroy();
});
