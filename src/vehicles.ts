import { frontDoors } from "./doors";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { bike, finish, finishes, hatch, polished, reflection } from "./art";

const loader = new GLTFLoader();
async function model(file: string) {
  try {
    const { scene } = await loader.loadAsync("./" + file + ".glb");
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
  glass.opacity = 0.83;
  glass.depthWrite = false;
  glass.side = T.DoubleSide;
  glass.forceSinglePass = true;
  return new T.Mesh(geometry, glass);
}

const sky = reflection.clone();
sky.mapping = T.EquirectangularReflectionMapping;
sky.needsUpdate = true;
const factoryRed = new T.Color(finishes[0][1]);

// Mask the existing albedo, so the tank retains the metal badge, detailing
// and baked shadows and only the red lenses light up when braking.
function bodyPaint(source: T.MeshStandardMaterial, paint?: T.Color) {
  const material = source.clone();
  material.envMap = sky;
  material.envMapIntensity = 0.56;
  if (material.map) material.map.anisotropy = 4;
  const brake = { value: 0 };
  material.customProgramCacheKey = () => (paint ? "bullet" : "cab");
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      stopLamp: brake,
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
      uniform float stopLamp;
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
      if (${paint ? "part.z > 1.08 && abs(part.x) < .08" : "part.z > 1.48 && abs(part.x) > .32"} && part.y > .51)
        totalEmissiveRadiance += red * (.17 + stopLamp * 2.6) * vec3(1., .044, .012);
    `,
        );
  };
  return { material, brake };
}

function rig(root: T.Group, source: T.MeshStandardMaterial, paint?: T.Color) {
  const { material, brake } = bodyPaint(source, paint);
  const wheels: T.Mesh[] = [];
  const fork = root.getObjectByName("Fork");
  for (const part of root.children) {
    if (!(part instanceof T.Mesh)) continue;
    part.material = material;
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

export async function loadVehicles() {
  const [bullet, taxi, fleet] = await Promise.all(
    ["bullet", "taxi", "taxi-traffic"].map(model),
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
  const playerGlass = glass.clone();
  function cab(traffic: boolean) {
    if (!taxi) return undefined;
    const instance = rig(
      (traffic && fleet ? fleet : taxi).scene.clone(),
      taxi.material,
    );
    instance.root.add(traffic ? glass.clone() : playerGlass);
    return instance;
  }
  // Keep Kiran’s blue bike independent of the garage colour.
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
    door: playerCab ? frontDoors(playerCab.root, playerGlass) : () => {},
    taxi: playerCab ?? { root: hatch(), update() {} },
    traffic: () => cab(true),
  };
}
