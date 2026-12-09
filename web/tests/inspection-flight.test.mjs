import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

// Deterministic motion/lifecycle tests; these do not stand in for browser QA.
const source = ts.transpileModule(readFileSync(new URL("../src/components/skyi/inspection-flight.ts", import.meta.url), "utf8"), { compilerOptions: { module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020 } }).outputText;
function harness({ compact = false, viewportWidth, viewportHeight } = {}) {
  const frames = new Map(); let serial = 0, now = 0;
  class Events {
    listeners = new Map();
    addEventListener(name, fn) { if (!this.listeners.has(name)) this.listeners.set(name, new Set()); this.listeners.get(name).add(fn); }
    removeEventListener(name, fn) { this.listeners.get(name)?.delete(fn); }
    emit(name, event = {}) { this.listeners.get(name)?.forEach(fn => fn(event)); }
  }
  const win = Object.assign(new Events(), { scrollY:0 });
  class Element extends Events { matches() { return false; } }
  class Node extends Element {
    dataset = {}; style = { removeProperty(key) { delete this[key]; } };
    constructor(id, left, top, width, height) { super(); Object.assign(this, { id,left,top,width,height }); }
    getBoundingClientRect() { return { left:this.left,top:this.top-win.scrollY,width:this.width,height:this.height,bottom:this.top-win.scrollY+this.height }; }
    closest() { return { id:this.id }; }
  }
  class Details extends Node { open = false; hasAttribute() { return true; } }
  const width = viewportWidth ?? (compact ? 390 : 1440), height = viewportHeight ?? (compact ? 844 : 900);
  const root = new Node(), journey = new Node(), aircraft = new Node(), header = new Node("header",0,0,width,104);
  const docks = compact ? [new Node("opening",20,600,335,280),new Node("inside-the-asset",20,1700,335,335),new Node("inspection-spaces",180,3000,200,260),new Node("inspection-record",20,4200,335,335)] : [new Node("opening",800,180,500,420),new Node("inside-the-asset",80,1000,500,500),new Node("inspection-spaces",800,2100,500,500),new Node("inspection-record",80,3200,500,500)];
  docks.forEach((dock,index) => { dock.dataset.flightRoll = index % 2 ? "5" : "-5"; });
  const sceneParent = new Node("field",0,2700,335,600);
  // A scene undergoing its reveal is shifted 50px. Layout offsets are stable.
  const scene = Object.assign(new Node("scene",70,3050,325,295), { offsetParent:sceneParent,offsetLeft:20,offsetTop:300,offsetWidth:335,offsetHeight:304 });
  root.querySelector = selector => selector === "[data-inspection-journey]" ? journey : header;
  journey.querySelector = selector => selector === "[data-inspection-aircraft]" ? aircraft : scene;
  journey.querySelectorAll = () => docks;
  docks.forEach(dock => { dock.closest = selector => selector === "#inspection-spaces" ? dock.id === "inspection-spaces" ? dock : null : { id:dock.id }; });
  const doc = { hidden:false,activeElement:new Element() };
  const context = { exports:{},window:win,document:doc,innerWidth:width,innerHeight:height,Element,HTMLElement:Node,HTMLDetailsElement:Details,performance:{now:() => now},matchMedia:() => ({matches:true}),requestAnimationFrame:fn => {frames.set(++serial,fn);return serial;},cancelAnimationFrame:id => frames.delete(id),ResizeObserver:class {observe(){} disconnect(){}} };
  vm.runInNewContext(source,context);
  const arrivals = [];
  const flight = context.exports.createInspectionFlight(root, dock => arrivals.push(dock.id));
  const flush = () => { let ticks = 0; while(frames.size && ticks++ < 500) {now+=16.67;const jobs=[...frames.values()];frames.clear();jobs.forEach(fn => fn(now));} assert.equal(frames.size,0,"motion must settle without a permanent RAF loop");return ticks; };
  const position = () => { const match=aircraft.style.transform.match(/translate3d\(([-\d.]+)px,([-\d.]+)px/); return {x:Number(match[1])+250,y:Number(match[2])+250*730/881}; };
  const scroll = y => {win.scrollY=y;win.emit("scroll");flush();};
  return {root,journey,aircraft,docks,flight,win,doc,frames,flush,scroll,position,arrivals,Details,Node};
}

test("entry centres in the actual hero dock instead of starting toward the aircraft section", () => {
  const h=harness();h.flush();
  assert.ok(Math.abs(h.position().x-1050)<.1);
  assert.ok(Math.abs(h.position().y-390)<.1,"scroll zero retains the hero centre above the reading line");
  h.flight.destroy();
});
test("setting entrances wait for aircraft proximity and trigger once", () => {
  const h=harness();assert.deepEqual(h.arrivals,[]);h.flush();
  assert.deepEqual(h.arrivals,["opening"]);
  h.scroll(300);assert.deepEqual(h.arrivals,["opening"],"next globe stays concealed while aircraft is far away");
  h.scroll(755);assert.deepEqual(h.arrivals,["opening","inside-the-asset"]);
  h.scroll(0);h.scroll(755);assert.equal(h.arrivals.length,2,"reverse scroll does not replay entrances");
  h.flight.destroy();
});
test("orbit presence follows arrival, departure and reverse scroll on every visit", () => {
  const h=harness();h.flush();
  assert.equal(h.docks[0].dataset.inspectionProximity,"near");assert.equal(h.docks[0].dataset.inspectionOrbitMotion,"running");
  assert.equal(h.docks[1].dataset.inspectionProximity,"away");assert.equal(h.docks[1].dataset.inspectionOrbitMotion,"paused");
  h.scroll(755);
  assert.equal(h.docks[0].dataset.inspectionProximity,"away");assert.equal(h.docks[0].dataset.inspectionOrbitMotion,"paused");
  assert.equal(h.docks[1].dataset.inspectionProximity,"near");assert.equal(h.docks[1].dataset.inspectionOrbitMotion,"running");
  h.scroll(1600);assert.equal(h.docks[1].dataset.inspectionProximity,"away");
  h.scroll(755);assert.equal(h.docks[1].dataset.inspectionProximity,"near");
  h.flight.sync(true);assert.ok(h.docks.every(d=>d.dataset.inspectionOrbitMotion==="paused"));
  h.flight.sync(false);h.flush();assert.equal(h.docks[1].dataset.inspectionOrbitMotion,"running");
  h.flight.destroy();assert.ok(h.docks.every(d=>d.dataset.inspectionProximity===undefined&&d.dataset.inspectionOrbitMotion===undefined));
});

test("scroll is reversible, changes sides and settles", () => {
  const h=harness();h.flush();const initial=h.position();
  h.scroll(755);assert.ok(h.position().x < initial.x-500);assert.equal(h.root.dataset.inspectionFlightDock,"inside-the-asset");
  h.scroll(0);assert.ok(Math.abs(h.position().x-initial.x)<.1);assert.equal(h.root.dataset.inspectionFlightState,"settled");
  h.flight.destroy();
});
test("focus finishes arrival immediately; pointer response is bounded and clears", () => {
  const h=harness();h.root.emit("focusin");assert.ok(h.flush()<=2,"early keyboard focus finishes arrival immediately");const initial=h.position();
  h.root.emit("pointermove",{pointerType:"mouse",clientX:20000,clientY:20000});h.flush();
  assert.ok(h.position().x-initial.x<=10.1);assert.ok(h.position().y-initial.y<=6.1);
  h.root.emit("pointerleave");h.flush();assert.ok(Math.abs(h.position().x-initial.x)<.1);h.flight.destroy();
});
test("menu/hidden interruption cancels frames and resumes at the real scroll", () => {
  const h=harness();h.flush();h.flight.sync(true);h.doc.hidden=true;
  h.win.scrollY=755;h.win.emit("scroll");assert.equal(h.frames.size,0);assert.equal(h.root.dataset.inspectionFlightState,"paused");assert.equal(h.root.dataset.inspectionHover,"paused");
  h.doc.hidden=false;h.flight.sync(false);h.flush();assert.equal(h.root.dataset.inspectionFlightDock,"inside-the-asset");h.flight.destroy();
});
test("hover follows flight visibility and automatic lifecycle suspension", () => {
  const h=harness();h.flush();assert.equal(h.root.dataset.inspectionHover,"running");
  h.flight.sync(true);assert.equal(h.root.dataset.inspectionHover,"paused");
  h.flight.sync(false);h.flush();assert.equal(h.root.dataset.inspectionHover,"running");
  h.scroll(9000);assert.equal(h.root.dataset.inspectionHover,"paused");
  h.flight.destroy();assert.equal(h.root.dataset.inspectionHover,undefined);
});
test("compact flight uses scene layout rather than its animated box", () => {
  const h=harness({compact:true});h.flush();h.scroll(2700+300+304*.45-844*.55);
  assert.equal(h.root.dataset.inspectionFlightDock,"inspection-spaces");
  assert.ok(Math.abs(h.position().x-(20+335*.58))<.1);
  h.scroll(900);assert.equal(h.aircraft.style.visibility,"visible");assert.equal(h.root.dataset.inspectionFlightPhase,"travelling");h.flight.destroy();
});
test("mobile travel remains visible in the text gap and follows a reserved side lane", () => {
  const h=harness({compact:true});h.flush();const start=h.position();
  h.scroll(900);const travelling=h.position();
  assert.equal(h.aircraft.style.visibility,"visible");assert.ok(travelling.x>start.x+100);
  assert.ok(travelling.y>104&&travelling.y<844-104);assert.equal(h.root.dataset.inspectionHover,"running");
  const scale=Number(h.aircraft.style.transform.match(/scale\(([\d.]+)\)/)[1]);
  assert.ok(scale*500<=76,"travelling aircraft shrinks clear of phone copy");
  h.scroll(1100);assert.ok(Math.abs(h.position().y-travelling.y)>20,"scroll visibly advances flight along the side lane");
  h.scroll(1700+335*.5-844*.55);assert.ok(Math.abs(h.position().x-187.5)<.1,"aircraft expands into the actual next dock");
  h.scroll(900);assert.ok(Math.abs(h.position().x-travelling.x)<.1,"reverse scroll uses the same continuous route");
  h.flight.destroy();
});
test("desktop travel is visible and progressive through every gap, including short windows", () => {
  for(const viewportHeight of [900,500]) {
    const h=harness({viewportHeight});h.flush();const samples=[];
    for(let y=80;y<=1250-viewportHeight*.55;y+=40) {h.scroll(y);samples.push(h.position());assert.equal(h.aircraft.style.visibility,"visible");}
    assert.ok(samples[0].x-samples.at(-1).x>500,"flight visibly crosses the page while scrolling");
    assert.ok(samples.every((p,i)=>i===0||Math.abs(p.x-samples[i-1].x)<130),"small scrolls never teleport between docks");
    h.flight.destroy();
  }
});
test("layout remeasurement does not reset an aircraft already travelling", () => {
  const h=harness({compact:true});h.flush();h.scroll(850);const before=h.position();
  h.win.emit("resize");h.flush();assert.ok(Math.abs(h.position().x-before.x)<.1);
  assert.equal(h.aircraft.style.visibility,"visible");h.flight.destroy();
});
test("destroy restores static imagery and removes listeners/RAF", () => {
  const h=harness();h.flush();h.flight.destroy();
  assert.equal(h.root.dataset.inspectionEnhanced,undefined);assert.equal(h.aircraft.style.transform,undefined);assert.equal(h.frames.size,0);
  assert.ok([...h.root.listeners.values(),...h.win.listeners.values()].every(set => set.size===0));
});
