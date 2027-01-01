import { fallbackScooter, scooterModel } from "./west";
import { fleet, type VehicleSpec } from "./fleet";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { frontDoors } from "./doors";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { bike, finish, finishes, hatch, polished, reflection } from "./art";

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
async function model(file: string) {
  try {
    const version =
      file === "fleet/ricksha" || file === "fleet/cycle" ? "?v=spokes1" : "";
    const { scene } = await loader.loadAsync("./" + file + ".glb" + version);
    const body = scene.getObjectByName("Body");
    if (!(
      body instanceof T.Mesh && body.material instanceof T.MeshStandardMaterial
    )) {
      throw new Error("Missing body or material");
    }
    return { scene, material: body.material };
  } catch (error) {
    console.warn("Vehicle unavailable, using fallback", file, error);
    return undefined;
  }
}

// The supplied sedan has seats and pillars but no glazing. Fit a single
// tinted shell just inside the window seals. Share it across traffic.
function windows() {
  const geometry = new T.BufferGeometry();
  const points: number[] = [],
    indices: number[] = [];
  // Each row follows one side from the foot of the windscreen to the boot.
  const rows = [
    [-1.06, 0.89, 0.61, 0.9],
    [-0.87, 0.9, 0.66, 1],
    [-0.405, 0.92, 0.69, 1.244],
    [-0.29, 0.93, 0.7, 1.295],
    [0.23, 0.95, 0.701, 1.32],
    [0.77, 0.98, 0.691, 1.296],
    [0.95, 0.995, 0.679, 1.25],
    [1.39, 1.01, 0.631, 1.057],
  ];
  for (const [z, base, width, top] of rows) {
    const half = width - (top - base) * 0.38;
    const bow = z < -0.4 ? -0.098 : z > 0.94 ? 0.098 : 0;
    const start = points.length / 3;
    points.push(
      -width,
      base,
      z,
      -half,
      top,
      z,
      0,
      top + 0.024,
      z + bow,
      half,
      top,
      z,
      width,
      base,
      z,
    );
    if (start)
      for (let j = start; j < start + 4; j++)
        indices.push(j - 5, j - 4, j, j, j - 4, j + 1);
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const glass = polished("#15202a", 95, 0.55);
  glass.transparent = true;
  glass.opacity = 0.58;
  glass.depthWrite = false;
  glass.side = T.DoubleSide;
  glass.forceSinglePass = true;
  return new T.Mesh(geometry, glass);
}

const sky = reflection.clone();
sky.mapping = T.EquirectangularReflectionMapping;
sky.needsUpdate = true;
const factoryRed = new T.Color(finishes[0][1]);

// Rear lamp centres and half sizes in body space. Mirrored on X. An
// albedo mask alone also catches the red SUV paint and ambulance stripes.
const suvLens = new T.Vector4(0.69, 1.24, 0.205, 0.073);
const rearLamps: Record<string, T.Vector4> = {
  "black-suv": suvLens,
  hero: new T.Vector4(0, 0.87, 0.14, 0.105),
  scooter: new T.Vector4(0, 0.72, 0.19, 0.16),
  "svu-red": suvLens,
  "suv-white": suvLens,
  ambulance: new T.Vector4(0.84, 0.88, 0.063, 0.138),
  "local-bus": new T.Vector4(0.99, 1.09, 0.095, 0.115),
  "red-bus": new T.Vector4(0.94, 1.1, 0.072, 0.054),
  micro: new T.Vector4(0.84, 0.93, 0.054, 0.106),
  "safa-tempo": new T.Vector4(0.68, 0.71, 0.075, 0.061),
  "police-car": new T.Vector4(0.69, 0.84, 0.054, 0.127),
  truck: new T.Vector4(1.12, 0.78, 0.232, 0.098),
};
// Mask the existing albedo, so the tank retains the metal badge, detailing
// and baked shadows and only the red lenses light up when braking.
function bodyPaint(
  source: T.MeshStandardMaterial,
  paint?: T.Color,
  spec?: VehicleSpec,
) {
  const material = source.clone();
  material.envMap = sky;
  material.envMapIntensity = 0.56;
  if (material.map) material.map.anisotropy = 4;
  const brake = { value: 0 };
  material.customProgramCacheKey = () => (paint ? "bullet" : "cab");
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      stopLamp: brake,
      rearZ: { value: spec ? spec.halfLength - 0.48 : 1.48 },
      rearLens: {
        value: spec
          ? (rearLamps[spec.id] ?? new T.Vector4(0, 0, 0, 0))
          : new T.Vector4(0.655, 0.82, 0.33, 0.25),
      },
      lacquer: { value: paint || factoryRed },
      original: { value: factoryRed },
    });
    shader.vertexShader =
      "varying vec3 part;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npart = position;",
      );
    shader.fragmentShader =
      `
      varying vec3 part;
      uniform float stopLamp, rearZ;
      uniform vec4 rearLens;
      uniform vec3 lacquer, original;
    ` +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      #include <map_fragment>
      float red = smoothstep(.025,.15,diffuseColor.r - 1.75 * max(diffuseColor.g,diffuseColor.b));
      ${
        paint
          ? `
        if (part.y > .745 && part.z < .084 && distance(lacquer,original) > .001)
          diffuseColor.rgb = mix(diffuseColor.rgb, lacquer * (diffuseColor.r * 1.8 + .1), red);
      `
          : ""
      }
    `,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `
      #include <emissivemap_fragment>
      vec2 deltaLens = abs(vec2(abs(part.x), part.y) - rearLens.xy);
      if (${paint ? "part.z > 1.08 && abs(part.x) < .08 && part.y > .51" : "part.z > rearZ && all(lessThan(deltaLens, rearLens.zw))"})
        totalEmissiveRadiance += red * (.17 + stopLamp * 2.6) * vec3(1., .044, .012);
    `,
        );
  };
  return { material, brake };
}

function rig(
  root: T.Group,
  source: T.MeshStandardMaterial,
  paint?: T.Color,
  spec?: VehicleSpec,
) {
  const { material, brake } = bodyPaint(source, paint, spec);
  const wheels: T.Mesh[] = [];
  const fork = root.getObjectByName("Fork");
  for (const part of root.children) {
    if (!(part instanceof T.Mesh)) continue;
    if (!part.geometry.hasAttribute("color")) part.material = material;
    part.castShadow = part.receiveShadow = true;
    if (/^(Front|Rear)/.test(part.name)) {
      part.rotation.order = "YXZ";
      wheels.push(part);
    }
  }
  return {
    root,
    update(travel: number, steering: number, braking: boolean) {
      brake.value = Number(braking);
      if (fork) fork.rotation.y = -steering;
      for (const wheel of wheels) {
        wheel.rotation.x = -travel / wheel.position.y;
        if (wheel.name.startsWith("Front")) wheel.rotation.y = -steering;
      }
    },
  };
}

// The Tempo was supplied on a display base. Restore the contact patches
// lost when removing that base, leaving the original hubs and sidewalls.
const tempoTyre = new T.CylinderGeometry(0.291, 0.291, 0.154, 32);
const rubber = new T.MeshStandardMaterial({ color: 0x27282a, roughness: 0.92 });
export async function loadVehicles() {
  const [bullet, taxi, proxyModel, ...models] = await Promise.all(
    [
      "bullet",
      "taxi",
      "taxi-traffic",
      ...fleet.map((v) => "fleet/" + v.id),
    ].map(model),
  );
  const makeBike = (paint = finish) => {
    if (bullet) return rig(bullet.scene.clone(), bullet.material, paint.color);
    const root = bike(paint);
    return {
      root,
      update(travel: number, steering: number, braking: boolean) {
        root.userData.stop.color.set(braking ? 0xff5442 : 0xb60e14);
        root.userData.wheels[0].rotation.y = Math.PI / 2 - steering;
        for (const wheel of root.userData.wheels)
          wheel.rotation.z = -travel / 0.344;
      },
    };
  };
  const glass = windows();
  // Keep the full UV layout on every nearby cab. The distant proxy
  // stores its own vertex colours and never samples the taxi's texture.
  const proxy = proxyModel?.scene.getObjectByName("Body") as T.Mesh | undefined;
  const distant = proxy?.geometry.hasAttribute("color")
    ? proxyModel
    : undefined;
  const paint = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.55,
    side: T.DoubleSide,
  });
  function cab(traffic: boolean) {
    if (!taxi) return undefined;
    const close = rig(taxi.scene.clone(), taxi.material);
    const far =
      traffic && distant ? rig(distant.scene.clone(), paint) : undefined;
    const root = new T.Group();
    const pane = glass.clone();
    close.root.add(pane);
    // Build a separate assembly for the hinge only when the door is used.
    const door = frontDoors(close.root, pane);
    root.add(close.root);
    if (far) {
      far.root.visible = false;
      root.add(far.root);
    }
    return {
      root,
      door,
      update(travel: number, steering: number, braking: boolean, distance = 0) {
        if (far) {
          if (distance > 58) far.root.visible = true;
          else if (distance < 49) far.root.visible = false;
          close.root.visible = !far.root.visible;
        }
        (far?.root.visible ? far : close).update(travel, steering, braking);
      },
    };
  }
  // Keep Manish’s blue bike independent of the garage colour.
  const playerCab = cab(false);
  const body = finish.clone();
  body.onBeforeCompile = finish.onBeforeCompile;
  body.customProgramCacheKey = finish.customProgramCacheKey;
  body.color.set("#1d7184");
  return {
    player: makeBike(),
    broken: makeBike(body).root,
    bullet: !!bullet,
    hasTaxi: !!taxi,
    door: playerCab?.door ?? (() => {}),
    taxi: playerCab ?? { root: hatch(), update() {} },
    traffic: (spec: VehicleSpec) => {
      if (spec.id === "scooter") {
        if (!scooterModel) return fallbackScooter();
        const instance = rig(
          scooterModel.scene.clone(),
          scooterModel.material,
          undefined,
          spec,
        );
        instance.root.name = "Scooter";
        return { ...instance, door() {} };
      }
      if (spec.id === "motorbike") return { ...makeBike(body), door() {} };
      const model = models[fleet.indexOf(spec)];
      if (!model) return cab(true) ?? { root: hatch(), update() {}, door() {} };
      const instance = rig(
        model.scene.clone(),
        model.material,
        undefined,
        spec,
      );
      if (spec.id === "safa-tempo") {
        for (const part of instance.root.children) {
          if (!/^(Front|Rear)/.test(part.name)) continue;
          const tyre = new T.Mesh(tempoTyre, rubber);
          tyre.rotation.z = Math.PI / 2;
          tyre.castShadow = tyre.receiveShadow = true;
          part.add(tyre);
        }
      }
      return {
        ...instance,
        door: spec.saddle
          ? () => {}
          : frontDoors(instance.root, undefined, spec),
      };
    },
    available: fleet.filter((_, i) => models[i]),
  };
}
