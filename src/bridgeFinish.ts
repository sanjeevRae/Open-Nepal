import * as T from "three";
import { road } from "./material";
import { skybridges } from "./crossings";

// A bilingual wayfinding panel covers the distorted ad in the scan.
// Project onto the five outward-facing spans, never across the stairs.
let ratnaPanel: T.CanvasTexture | undefined;
function panel() {
  if (ratnaPanel) return ratnaPanel;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#163749";
  c.fillRect(0, 0, 1024, 256);
  c.fillStyle = "#f3bb52";
  c.fillRect(0, 18, 1024, 5);
  c.fillRect(0, 232, 1024, 5);
  c.textBaseline = "middle";
  c.textAlign = "center";
  c.font = '700 84px "Noto Sans Devanagari"';
  c.fillText("रत्नपार्क", 310, 147);
  c.fillStyle = "#fff6de";
  c.font = "800 74px Barlow";
  c.fillText("RATNA PARK", 698, 128);
  c.fillStyle = "#70a9af";
  c.fillRect(471, 79, 4, 98);
  for (const x of [66, 953]) {
    c.strokeStyle = "#79adb0";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(x - 39, 141);
    c.lineTo(x, 101);
    c.lineTo(x + 39, 141);
    c.stroke();
    c.fillRect(x - 38, 151, 76, 5);
  }
  ratnaPanel = new T.CanvasTexture(canvas);
  ratnaPanel.anisotropy = 8;
  ratnaPanel.colorSpace = T.SRGBColorSpace;
  return ratnaPanel;
}
const signPaint = `
  vec3 board=vec3(0.);
  float best=10.;
  for(int q=0;q<5;q++){
    vec4 span=spans[q];
    vec2 dir=normalize(span.zw);
    vec2 side=vec2(-dir.y,dir.x);
    vec2 d=pos-span.xy;
    float offset=dot(d,side);
    float longitudinal=dot(d,dir)-length(span.zw)*.5;
    float error=abs(abs(offset)-2.14);
    if(abs(longitudinal)<length(span.zw)*.5+.4 && error<best){
      best=error;
      board=vec3(longitudinal*sign(offset),dot(face.xz,side)*sign(offset),offset);
    }
  }
  vec2 st=vec2(.5+board.x/11.,.5+(vBridge.y-7.18)/2.88);
  vec3 enamel=texture2D(wayfinding,clamp(st,0.,1.)).rgb;
  float region=step(5.55,vBridge.y)*step(vBridge.y,8.93)*step(best,1.22);
  float outward=step(.15,board.y);
  float pigment=smoothstep(.012,.045,paint.b-paint.g);
  // Exclude brass rails and warm concrete even where a stair crosses
  // the projected span. The scanned board is blue-purple or near white.
  // Classify the surrounding panel at a fixed mip so the letters of the
  // old advert never bleed through as holes in a close-up.
  vec3 substrate=textureLod(map,vMapUv,4.8).rgb;
  float metal=smoothstep(.002,.021,substrate.g-substrate.b);
  float fascia=region*max(outward,pigment)*(1.-metal);
  fascia*=1.-smoothstep(.5,.84,abs(face.y));
  diffuseColor.rgb=mix(diffuseColor.rgb,enamel*(.89+.11*light),fascia);
`;

// All bridge meshes keep their original UVs, metalness and normal maps.
// Sample detail in metres, independent of the baked atlas resolution.
export function finishBridge(id: string, material: T.MeshStandardMaterial) {
  const bridge = skybridges.find((b) => b.id === id);
  if (!bridge) return;
  for (const t of [material.map, material.normalMap, material.roughnessMap])
    if (t) t.anisotropy = 8;
  const runs = bridge.edges.filter((e) => e.stair && e.dy > 1);
  const base = runs.map(
    (e) => new T.Vector4(e.start.x, e.start.z, e.start.y, e.dy),
  );
  const dir = runs.map((e) => {
    const len = Math.sqrt(e.len2);
    return new T.Vector4(e.dx / len, e.dz / len, len, e.radius);
  });
  const signs = id === "skybridge-3";
  if (signs) {
    const panels = bridge.paths
      .filter((_, i) => i % 2 === 0)
      .map((p) => [p.at(-3)!, p.at(-2)!]);
    panels.push([bridge.paths[2].at(-2)!, bridge.paths[0].at(-2)!]);
    material.userData.spans = panels.map(
      ([a, b]) => new T.Vector4(a.x, a.z, b.x - a.x, b.z - a.z),
    );
  }
  material.customProgramCacheKey = () =>
    "crossing-" + (signs ? "ratna-" : "") + runs.length;
  material.onBeforeCompile = (shader) => {
    if (signs)
      Object.assign(shader.uniforms, {
        spans: { value: material.userData.spans },
        wayfinding: { value: panel() },
      });
    Object.assign(shader.uniforms, {
      concrete: { value: road.roughnessMap },
      flight: { value: base },
      axis: { value: dir },
      deckAxis: {
        value: new T.Vector2(Math.cos(bridge.yaw), -Math.sin(bridge.yaw)),
      },
    });
    shader.vertexShader =
      "varying vec3 vBridge;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vBridge=(modelMatrix*vec4(transformed,1.)).xyz;",
      );
    shader.fragmentShader =
      `
    ${signs ? "uniform sampler2D wayfinding; uniform vec4 spans[5];" : ""}
    uniform sampler2D concrete;
    uniform vec4 flight[${runs.length}],axis[${runs.length}];
    uniform vec2 deckAxis;
    varying vec3 vBridge;
    ` +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      vec2 pos=vBridge.xz;
      vec2 deck=vec2(dot(pos,deckAxis),dot(pos,vec2(-deckAxis.y,deckAxis.x)));
      vec3 face=normalize(cross(dFdx(vBridge),dFdy(vBridge)));
      float up=smoothstep(.45,.91,face.y);
      float closeDetail=1.-smoothstep(10.,35.,distance(cameraPosition,vBridge));
      vec2 coords=deck+vec2(.4,.85)*vBridge.y;
      float grain=texture2D(concrete,coords*1.72).g;
      float marks=texture2D(concrete,coords*.39).g;
      float light=clamp(.23+grain*.81+marks*.39,.65,1.3);
      vec3 paint=diffuseColor.rgb;
      float grey=1.-smoothstep(.04,.17,max(paint.r,paint.b)-min(paint.r,paint.b));
      float floorMask=grey*up*closeDetail;
      float grout=1.-smoothstep(.008,.022+length(fwidth(deck)),min(abs(fract(deck.x*.65)-.5),abs(fract(deck.y*.65)-.5)));
      diffuseColor.rgb*=mix(1.,light*(1.-.28*grout),floorMask);
      ${signs ? signPaint : ""}
      float tread=0., edge=0., contact=0.;
      float pixel=length(fwidth(vBridge));
      for(int i=0;i<${runs.length};i++){
        vec4 f=flight[i],v=axis[i];
        vec2 p=pos-f.xy;
        float u=dot(p,v.xy)/v.z;
        float side=abs(dot(p,vec2(-v.y,v.x)));
        float inside=step(.012,u)*step(u,.993)*(1.-smoothstep(.86,1.02,side/v.w));
        float height=vBridge.y-f.z-u*f.w;
        float mask=inside*(1.-smoothstep(.24,.49,abs(height)));
        // Project along the slope so the stripe stays sharp even on
        // near-vertical risers and irregular triangles in the scan.
        float stepCount=${signs ? "10." : "floor(f.w/.22+.5)"};
        float phase=stepCount*mix(u,(vBridge.y-f.z)/f.w,.46);
        float aa=min(.23,fwidth(phase)*.56);
        float stripe=1.-smoothstep(.053,.077+aa,abs(fract(phase-.075)-.5));
        contact=max(contact,mask*(1.-smoothstep(.095,.22+aa,abs(fract(phase+.27)-.5))));
        edge=max(edge,mask*stripe);
        tread=max(tread,mask);
      }
      float visibility=closeDetail*(1.-smoothstep(.045,.18,pixel));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.255,.244,.225)*light*(.54+.46*up)*(1.-contact*.5),.92*tread*visibility);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.62,.135)*light,edge*visibility*.88);
    `,
      );
  };
}
