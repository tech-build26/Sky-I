import { Scene, PerspectiveCamera, WebGLRenderer, ACESFilmicToneMapping, SRGBColorSpace, HemisphereLight, DirectionalLight, PMREMGenerator, PCFShadowMap, TextureLoader } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildExternalDrone } from "./external-drone-model";

export type DronePose={x:number;y:number;size:number;roll:number;bodyYaw:number;pitch:number;yaw:number;cameraPitch:number;time:number;opacity:number;hovering?:boolean};
export async function createExternalRenderer(canvas:HTMLCanvasElement){
  const badge=await new TextureLoader().loadAsync("/drone-assets/phantom/textures/phantom-badge.png");
  // Preserve the supplied viewer's texture colour interpretation.
  let renderer:WebGLRenderer;
  try { renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"}); }
  catch(error){badge.dispose();throw error;}
  renderer.setClearColor(0x111b20,0);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFShadowMap;
  const scene=new Scene();const camera=new PerspectiveCamera(35,1,.1,60);camera.position.set(0,0,9);
  const studio=new RoomEnvironment();const pmrem=new PMREMGenerator(renderer);const environment=pmrem.fromScene(studio,.04,.1,100,{size:128});scene.environment=environment.texture;scene.environmentIntensity=.6;studio.dispose();pmrem.dispose();
  scene.add(new HemisphereLight(0xecf7ff,0x23343c,1));
  for(const [x,y,z,power,color] of [[3,6,5,2.3,0xffffff],[-5,2,4,.7,0xd5eaff],[2,3,-5,1.8,0x8cc5e8]]){const light=new DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light);if(x===3){light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.1,far:30});light.shadow.normalBias=.015;light.shadow.bias=-.0002;}}
  badge.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const model=buildExternalDrone(badge);scene.add(model.aircraft);let width=1,height=1,disposed=false,previousTime=0;
  function dispose(){
    if(disposed)return;disposed=true;
    model.dispose();scene.traverse(object=>{if(object instanceof DirectionalLight)object.shadow.dispose();});
    environment.dispose();renderer.dispose();renderer.forceContextLoss();
  }
  // Let the GPU compile the aircraft materials while the still remains visible.
  try { await renderer.compileAsync(scene,camera); }
  catch(error){dispose();throw error;}
  return {
    resize(w:number,h:number){width=w;height=h;renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();},
    draw(pose:DronePose){
      if(disposed)return;
      const viewHeight=2*Math.tan(35*Math.PI/360)*9;const viewWidth=viewHeight*width/height;
      // Shift the perspective principal point with the subject. A distant edge
      // must not stretch the near propellers or distort the product silhouette.
      camera.setViewOffset(width,height,width*.5-pose.x,height*.5-pose.y,width,height);
      model.aircraft.scale.setScalar(pose.size/width*viewWidth/model.span);
      model.aircraft.rotation.set(pose.pitch,pose.bodyYaw,pose.roll);
      model.update(pose.time-previousTime,8+pose.cameraPitch*180/Math.PI,pose.yaw*180/Math.PI,pose.hovering);
      previousTime=pose.time;
      canvas.style.opacity=String(pose.opacity);renderer.render(scene,camera);
    },
    dispose,
  };
}
