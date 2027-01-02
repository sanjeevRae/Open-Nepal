import { plain, searchPlaces, wellKnown } from "./search";
import { levelSites } from "./ground";
import { arrivals, precinctSpan, pinOffset } from "./precinct";
import { signalSpeed, updateSignals } from "./signals";
import { tyreTracks } from "./tyreTracks";
import { loadArchitecture, loadKits } from "./architecture";
import { Crowd } from "./crowd";
import { kitAt } from "./kits";
import {
  flyoverHeight,
  stairHeight,
  skybridges,
  bridgeBase,
  flyover,
} from "./crossings";
import { localFood, localState, nearStop } from "./localModels";
import { gardenSteps } from "./palace";
import { placeLabels } from "./placeLabels";
import { sights } from "./neighborhoods";
import surveyedSites from "./sites.json";
import {
  Owner,
  recoverPose,
  fallDuration,
  pedestrianFall,
  standTime,
} from "./recovery";
import { crossingHeight } from "./kaushaltar";
import { loadHelmet, outfit } from "./helmet";
import { motorbike, scooter, cabSpec, type VehicleSpec } from "./fleet";
import {
  body,
  blockedMove,
  sweptHit,
  clearance,
  TrafficCar,
  junctions,
  bike as bikeSize,
  taxi as taxiSize,
  pedestrian,
  type Body,
} from "./traffic";
import {
  at,
  advanceTransfer,
  exchangeAt,
  expelled,
  approach,
  boardingRange,
  turn,
  vehicleGap,
  type Transfer,
} from "./boarding";
import { doorAngle, poseTransfer, driving, liftBike } from "./boardingPose";
import { loadVehicles } from "./vehicles";
import { loadBhattay } from "./bhattay";
import { loadHarmika } from "./chaitya";
import { showWest, westPanel } from "./westTour";
import { loadWest, westStops, vacant, westCells } from "./west";
import { explore as showGrid, explorePanel } from "./explore";
import { districtAt, type District } from "./grid";
import { lanes as patanStops } from "./patan";
import { registerSurvey } from "./survey";
import { registerFacilities, facilities } from "./campus";
import { loadLandscape } from "./landscape";
import { loadRelief } from "./relief";
import { sites, directory as gazetteer, loadSites } from "./valley";
import { citizen, loadCast } from "./castModels";
import { loadFigures } from "./figure";
import { express, stride, gait } from "./acting";
import { residents, exchanges } from "./cast";
import { neighborhood } from "./animals";
import {
  applyFinish,
  stories,
  rescue,
  postcards,
  postcard,
  quiz,
  roadside,
} from "./stories";
import { Foot, cycleLength } from "./foot";
import {
  besideWheels,
  turnWheels,
  destinations as landmarks,
  elevation,
  radius as hillRadius,
  trailPoint,
} from "./heritage";
import { satchel, cargo, foodCart, shadowPaint } from "./market";
import { Drive, stuntKind } from "./motion";
import "./style.css";
import * as T from "three";
import {
  createIcons,
  MapPin,
  Camera,
  Pause,
  Volume2,
  VolumeX,
  Wallet,
  ChevronRight,
  ChevronLeft,
  ChevronsDown,
  ChevronsUp,
  Bike,
  Expand,
  Soup,
  ArrowUp,
  Landmark,
  HandHeart,
  Swords,
  Flag,
} from "lucide";
import {
  V,
  topi,
  G,
  pi,
  finishes,
  type human,
  group,
  ball,
  random,
} from "./art";
import { along, local, angle, loadingZone } from "./street";
import {
  loadBuildings,
  loadFrontages,
  setTags,
  data,
  World,
  environment,
  places,
  contains,
} from "./world";
import { MapView, speedometer } from "./map";
import * as sound from "./sound";
const $ = (id: string) => document.getElementById(id)!;
const canvas = (id: string) => $(id) as HTMLCanvasElement;
const icons = () =>
  createIcons({
    icons: {
      MapPin,
      Camera,
      Pause,
      Volume2,
      VolumeX,
      Wallet,
      ChevronRight,
      ChevronLeft,
      ChevronsDown,
      ChevronsUp,
      Bike,
      Expand,
      Soup,
      ArrowUp,
      Landmark,
      HandHeart,
      Swords,
      Flag,
    },
  });
// Arrival camera presets. Rise and target are fractions of the landmark height.
const scenicViews: Record<
  string,
  { height: number; yaw?: number; rise?: number; target?: number }
> = {
  park: { height: 16, yaw: 1.46, target: 0.59 },
  stupa: { height: 29, yaw: 1.42, rise: 0.7, target: 0.3 },
  column: { height: 15, yaw: 1.4 },
  vihara: { height: 19, yaw: -1.43 },
  terracotta: { height: 26, yaw: 1.05 },
  gate: { height: 16, yaw: -0.16 },
  tower: { height: 84 },
  five: { height: 33.23, yaw: -0.24, rise: 0.69, target: 0.43 },
  boudha: { height: 39 },
  stone: { height: 23, target: 0.46 },
};
async function loadPlayerModel() {
  for (;;) {
    try {
      // A failed or stale cached response must not silently change the avatar.
      return await loadBhattay().catch(() => loadBhattay("./bhattay.glb"));
    } catch (error) {
      console.warn("Bhattay unavailable", error);
      const prompt = $("playerLoad") as HTMLDialogElement;
      await new Promise<void>((resolve) => {
        prompt.addEventListener("close", () => resolve(), { once: true });
        prompt.showModal();
      });
    }
  }
}

async function boot() {
  const [
    [keys, paths, outline],
    points,
    campuses,
    tags,
    survey,
    footways,
    { walker, rider },
    vehicles,
    helmetModel,
  ] = await Promise.all([
    data("index"),
    data("places"),
    data("campuses"),
    data("tags"),
    data("detail"),
    data("walk"),
    loadPlayerModel(),
    loadVehicles(),
    loadHelmet().catch((e) => {
      console.warn("Helmet unavailable", e);
      return undefined;
    }),
    loadRelief(),
    loadLandscape(),
    loadCast(),
    loadArchitecture(),
    loadBuildings().catch((e) =>
      console.warn("Supplemental buildings unavailable", e),
    ),
    loadWest(),
    loadFrontages(),
    loadHarmika(),
  ]);
  levelSites();
  registerSurvey(survey);
  loadSites(points);
  const labelNearby = placeLabels(
    $("placeLabels"),
    skybridges.map((b) => [b.name + " Skybridge", b.x, b.z]),
  );
  setTags(tags);
  let boundary = outline.map((v: number) => v / 2);
  await Promise.all([
    loadFigures(),
    document.fonts.load("800 32px Barlow"),
    document.fonts.load('700 32px "Noto Sans Devanagari"', "नेपाल"),
  ]);
  loadKits();
  const isMobile = matchMedia("(pointer:coarse)").matches || innerWidth < 720;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(59, 1, 0.08, 980),
    renderer = new T.WebGLRenderer({
      canvas: canvas("game"),
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
  type Tier = "High" | "Eco" | "Lite";
  const preference = localStorage.getItem("graphicsTier");
  let autoQuality = !preference;
  let quality: Tier =
    preference === "High" || preference === "Eco" || preference === "Lite"
      ? preference
      : isMobile
        ? "Eco"
        : "High";
  let low = quality !== "High";
  function setTier(next: Tier) {
    quality = next;
    low = next !== "High";
    (scene.fog as T.FogExp2).density = low ? 0.0082 : 0.0064;
    ecoRatio = 1;
    resize();
  }
  renderer.shadowMap.type = T.PCFShadowMap;
  let ecoRatio = 1;
  function resize() {
    renderer.shadowMap.enabled = !low;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        quality === "Lite" ? 0.6 : low ? ecoRatio : 1.5,
      ),
    );
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = camera.aspect < 1 ? 72 : 59;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener("resize", resize);
  const map = new MapView(paths.concat(footways), boundary),
    world = new World(scene, new Set(keys)),
    crowd = new Crowd(scene),
    sky = environment(scene);
  setTier(quality);
  registerFacilities(campuses, map);
  const lighting = ["Late afternoon", "Midday", "Twilight"];
  let period = Number(localStorage.getItem("lighting")) || 0;
  if (!lighting[period]) period = 0;
  function changeLight() {
    period = (period + 1) % lighting.length;
    localStorage.setItem("lighting", String(period));
    msg(lighting[period]);
  }
  const skid = tyreTracks(scene);
  const drive = new Drive(),
    foot = new Foot();
  foot.bind($("stick"));
  let showFps = localStorage.getItem("fps") !== "off",
    fpsFrames = 0,
    fpsSince = 0;
  const roam = new V();
  let openView = false;
  const visited = new Set<string>(
    JSON.parse(localStorage.getItem("visited") || "[]"),
  );
  let tilt = 0,
    scenic = false;
  let arrival: (typeof sites)[number] | undefined;
  const parcel = satchel(scene);
  const carrying = satchel(scene);
  const animals = neighborhood(scene);
  let petUntil = 0,
    petAngle = 0;
  // Player and movement targets are on the XZ plane, meshes include terrain height.
  const groundDistance = (a: V, b: V) => Math.hypot(a.x - b.x, a.z - b.z);
  const pavement = (p: V) => {
    const q = along(p.x, p.z);
    return q.z > -199 && q.z < 39 && Math.abs(q.x) > 8 && Math.abs(q.x) < 12
      ? elevation(p.x, p.z) + 0.14
      : elevation(p.x, p.z);
  };
  // Pitch of the ground along a heading, for anything standing on wheels.
  const gradeAt = (p: { x: number; z: number }, yaw: number) => {
    const u = Math.sin(yaw),
      v = -Math.cos(yaw);
    return Math.atan(
      (elevation(p.x + u, p.z + v) - elevation(p.x - u, p.z - v)) / 2,
    );
  };
  const streets: typeof places = await data("streets");
  const player = local(-2, -1),
    bikeRoot = group(scene),
    passenger = citizen(8, false, true).g;
  // The riding and walking rigs are both from the same Bhattay GLB.
  // Migrate the legacy selection only after the model loaded successfully.
  if (localStorage.getItem("character") !== "bhattay")
    localStorage.setItem("character", "bhattay");
  const sedan = vehicles.taxi.root;
  scene.add(sedan);
  sedan.position.copy(local(-6, -18));
  sedan.rotation.y = -angle;
  let transfer: Transfer | undefined;
  let seatSide = 1;
  let motor = bikeRoot;
  const inCar = () => motor !== bikeRoot;
  const activeVehicle = () =>
    fleetActive()?.cab ?? (inCar() ? vehicles.taxi : vehicles.player);
  const carName = vehicles.hasTaxi ? "taxi" : "car";
  applyFinish();
  const { broken, tools } = roadside(scene, vehicles.broken);
  motor.add(vehicles.player.root, rider, passenger);
  // The Bullet has separate saddles. The rider, passenger and delivery
  // box move with the same chassis, including on hills and during lean.
  rider.position.z = vehicles.bullet ? 0.3 : 0;
  scene.add(walker.g);
  const bikeGear = helmetModel && outfit(bikeRoot, helmetModel);
  const bag = cargo(bikeRoot);
  if (vehicles.bullet) bag.position.set(0, 1.17, 0.605);
  const animateMarket = [
    foodCart(scene, false, -86),
    foodCart(scene, true, -33),
  ];

  if (vehicles.bullet) passenger.position.set(0, 0.17, 0.703);
  else passenger.position.set(0, 0.02, 0.47);
  passenger.scale.setScalar(0.91);
  let heading = angle,
    speed = 0,
    steer = 0,
    ride = true,
    cam = 0,
    look = 0,
    paused = false,
    clock = 0,
    punch = 0,
    impact = 0,
    fallen = 0,
    crashSide = 1,
    carHit = 0;
  // Brake once for a job. Holding or pressing the throttle again always lets you pass.
  let skipStop: V | undefined,
    atStop = 0,
    exiting = false;
  const landing = new V();
  let recovering = false;
  // Keep the fallen state on the actual vehicle when a player cancels the walk.
  const dropped = new WeakMap<G, number>();
  function crash() {
    const spec = fleetActive()?.spec;
    if ((inCar() && !spec?.saddle) || spec?.id === "ricksha") {
      carHit = 0.46;
      speed *= -0.27;
      return;
    }
    fallen = fallDuration;
    recovering = true;
    exiting = false;
    crashSide = steer > 0 ? -1 : 1;
    held.clear();
    motor.position.copy(player).setY(pavement(player));
    motor.rotation.set(0, -heading, 0, "YXZ");
    // Search from the bike outwards so the fall can't cross a wall.
    landing.copy(player);
    let best = 0;
    for (const side of [crashSide, -crashSide]) {
      for (const angle of [0.41, 0, -0.47, 0.92, -1.12]) {
        for (let i = 1; i <= 14; i++) {
          const p = at(
            player,
            heading,
            side * 0.2 * i * Math.cos(angle),
            0.2 * i * Math.sin(angle),
          );
          if (obstructed(p.x, p.z, motor)) break;
          const gap = vehicleGap(p.x, p.z, player, heading, false, spec);
          if (gap > 0.26 && i > best) {
            best = i;
            landing.copy(p);
            crashSide = side;
          }
        }
      }
    }
    // A clear landing does not guarantee enough space to crouch next to
    // the handlebars. Check both sides before settling the bike.
    for (const side of [crashSide, -crashSide]) {
      if (
        approach(
          landing,
          player,
          heading,
          false,
          false,
          (x, z) => obstructed(x, z, motor),
          spec,
          false,
          side,
        )
      ) {
        crashSide = side;
        break;
      }
    }
    dropped.set(motor, crashSide);
    ride = false;
    foot.reset(heading);
    cam = 0;
    speed = steer = 0;
    drive.reset();
    sound.say("hurt");
    refresh();
    msg("Rider down · Getting up");
  }
  function finishFall() {
    if (!recovering) return;
    dismount(motor);
    if (transfer) {
      transfer.helmet = false; // already worn
      msg("Returning to your ride · Move to cancel");
    } else recovering = false;
  }
  motor.position.copy(player);
  motor.rotation.y = -heading;
  const shade = new T.Mesh(new T.CircleGeometry(1, 24), shadowPaint);
  shade.geometry.rotateX(-pi / 2);
  shade.scale.set(0.88, 1, 1.73);
  shade.position.y = 0.043;
  const contacts = new WeakMap<G, typeof shade>();
  const axisY = new V(0, 1, 0);
  // A contact decal belongs to the ground. Undo pitch, roll and the
  // animated root height, retaining only the heading on the pavement.
  function contactShadow(root: G, ground: number, person = false, shift = 0) {
    const shadow = contacts.get(root);
    if (!shadow) return;
    const roll = Math.sin(root.rotation.z);
    shadow.quaternion
      .copy(root.quaternion)
      .invert()
      .multiply(new T.Quaternion().setFromAxisAngle(axisY, root.rotation.y));
    shadow.position
      .set(
        person ? -0.91 * roll : shift,
        (ground - root.position.y + 0.035) / root.scale.y,
        0,
      )
      .applyQuaternion(shadow.quaternion);
    if (person) shadow.scale.x = 0.6 + 0.58 * Math.abs(roll);
  }
  contacts.set(motor, shade);
  motor.add(shade);
  const under = shade.clone();
  under.scale.set(1.18, 1, 2.34);
  sedan.add(under);
  const rng = random(77);
  const parkedIds = [
    "cycle",
    "micro",
    "svu-red",
    "ricksha",
    "suv-white",
    "safa-tempo",
  ];
  const catalogue = [...vehicles.available, cabSpec, motorbike, scooter];
  // Leave enough space for the widest vehicle plus the lateral buffer
  // used by followingSpeed. Otherwise a parked SUV can stall a whole lane.
  const passingSpace = Math.max(...catalogue.map((o) => o.halfWidth)) + 0.45;
  const personalScooterIndex = catalogue.length + vehicles.available.length;
  const traffic = [
    ...catalogue,
    ...vehicles.available,
    scooter,
    scooter,
    scooter,
    scooter,
  ].map((spec, i) => {
    const lot = i >= catalogue.length;
    const index = parkedIds.indexOf(spec.id);
    const cab = vehicles.traffic(spec);
    const car = cab.root;
    car.visible = false;
    scene.add(car);
    const blob = shade.clone();
    blob.scale.set(spec.halfWidth * 1.16, 1, spec.halfLength * 1.12);
    contacts.set(car, blob);
    car.add(blob);
    const driver = citizen(spec.saddle ? 0 : i, true);
    driver.g.visible = false;
    scene.add(driver.g);
    const flow = new TrafficCar(
      spec,
      Math.min(spec.maxSpeed * 0.72, 6 + rng() * 5),
    );
    return {
      car,
      cab,
      driver,
      flow,
      spec,
      lot,
      gear:
        i === personalScooterIndex && helmetModel
          ? outfit(car, helmetModel, true)
          : undefined,
      street: i > personalScooterIndex,
      spot: undefined as number[] | undefined,
      automatic: lot && index >= 0,
      dir: i % 2 ? 1 : -1,
      dist: lot
        ? ([15, -34, 56, -88, 119, -161][index] ?? 0)
        : (i % 2 ? 1 : -1) * (36 + Math.floor(i / 2) * 28),
      reaction: undefined as Owner | undefined,
    };
  });
  type RoadUser = (typeof traffic)[number];
  const roads = junctions(map.links);
  const fleetVehicle = (v: G) => traffic.find((o) => o.car === v);
  const fleetActive = () => fleetVehicle(motor);
  const currentSpec = () =>
    fleetActive()?.spec ?? (inCar() ? cabSpec : motorbike);
  const stuntHeld = () => held.has("x") || held.has("stunt");
  const scooterSlot = traffic[personalScooterIndex];
  const streetScooters = traffic.filter((o) => o.street);
  const gearFor = (v: G) => (v === bikeRoot ? bikeGear : fleetVehicle(v)?.gear);
  const sizeOf = (v: G) =>
    v === bikeRoot ? bikeSize : (fleetVehicle(v)?.spec ?? taxiSize);
  const parkedBody = (v: G) => body(v.position, -v.rotation.y, sizeOf(v));
  let waiting: RoadUser | undefined;
  let previousVehicle = motor;
  let onBridge = 0;
  function crossingLevel(x: number, z: number) {
    return (
      gardenSteps(x, z) ||
      crossingHeight(x, z, onBridge) ||
      stairHeight(x, z, onBridge) ||
      flyoverHeight(x, z, onBridge)
    );
  }
  function peopleOnStreet() {
    const people: Body[] = [];
    for (const person of [npc.g, visitor.g, ...locals.map((l) => l.g)])
      if (person.visible)
        people.push(body(person.position, -person.rotation.y, pedestrian));
    const pair = animals.school?.root;
    if (pair?.visible)
      people.push(
        body(pair.position, -pair.rotation.y, {
          halfLength: 0.31,
          halfWidth: 0.49,
        }),
      );
    for (const { root } of animals.pets)
      if (root.visible)
        people.push(
          body(root.position, -root.rotation.y, {
            halfLength: 0.58,
            halfWidth: 0.24,
          }),
        );
    for (const { reaction } of traffic)
      if (reaction) people.push(body(reaction.point, reaction.yaw, pedestrian));
    return people;
  }
  function roadObstacles() {
    const cars: Body[] = [];
    for (const v of [bikeRoot, sedan, ...traffic.map((t) => t.car)]) {
      if (ride && v === motor) {
        if (onBridge < 2.05) cars.push(body(player, heading, sizeOf(motor)));
      } else if (
        v.visible &&
        Math.abs(pavement(v.position) - v.position.y) < 2.05
      )
        cars.push(parkedBody(v));
    }
    if (broken.visible) cars.push(parkedBodyBike());
    return cars;
  }
  function occupiedBodies() {
    const fixed = peopleOnStreet();
    for (const v of [sedan, bikeRoot])
      if (!ride || motor !== v) fixed.push(parkedBody(v));
    if (onBridge < 2 || (ride && onBridge > 0))
      fixed.push(
        body(
          player,
          ride ? heading : foot.facing,
          ride ? sizeOf(motor) : pedestrian,
          ride ? speed : 0,
        ),
      );
    if (broken.visible) fixed.push(parkedBodyBike());
    if (transfer?.phase === "seat") {
      fixed.push(body(transfer.stand, transfer.yaw, pedestrian));
      if (transfer.exchange)
        fixed.push(body(expelled(transfer), transfer.yaw, pedestrian));
    }
    return fixed;
  }
  function parkedBodyBike() {
    return body(broken.position, -broken.rotation.y, bikeSize);
  }
  function parkAt(
    o: RoadUser,
    p: V,
    yaw: number,
    others: Body[],
    pullAway = 0,
  ) {
    const spec = o.spec;
    // No parallel parking on a ramp or the open span.
    if (flyoverHeight(p.x, p.z, 1, -spec.halfWidth) > 0) return false;
    // Include the first metres of the drive in the space we check. The
    // extra length extends only forward, keeping the rear bumper fixed.
    const space = body(p, yaw, spec);
    space.x += (Math.sin(yaw) * pullAway) / 2;
    space.z -= (Math.cos(yaw) * pullAway) / 2;
    space.halfLength += pullAway / 2;
    if (others.some((b) => clearance(space, b) < 0.57)) return false;
    if (world.vehicleBlocked(space)) return false;
    const extent = Math.max(0, spec.halfLength - spec.halfWidth * 0.65);
    const samples = [-extent, 0, extent];
    for (let d = 1; d <= pullAway; d++) samples.push(extent + d);
    for (const along of samples) {
      const x = p.x + Math.sin(yaw) * along,
        z = p.z - Math.cos(yaw) * along;
      if (!contains(boundary, x, z)) return false;
    }
    o.flow.taken = true;
    o.flow.box.speed = 0;
    o.reaction = undefined;
    o.car.position.copy(p).setY(pavement(p));
    o.car.rotation.set(gradeAt(p, yaw), -yaw, 0, "YXZ");
    o.car.visible = true;
    o.cab.update(0, 0, false);
    return true;
  }
  function vehicleList() {
    if (ride || transfer || waiting) {
      resume();
      msg("Get out first");
      return;
    }
    panel(
      "Park a vehicle nearby",
      "<p>Choose one of the local vehicles. Leave space beside you, then press Enter or tap the vehicle button to get in.</p>",
      [
        ...traffic
          .filter((o) => o.lot && !o.street)
          .map(
            (o) =>
              [
                o === scooterSlot ? "My scooter" : o.spec.name,
                () => {
                  resume();
                  const others = [
                    ...occupiedBodies(),
                    ...traffic
                      .filter((t) => t !== o && t.car.visible)
                      .map((t) => parkedBody(t.car)),
                  ];
                  // Prefer a short walk to a right-hand driver's door and
                  // a clear departure. Keep usable tight spaces as a fallback.
                  for (const room of [4, 0])
                    for (const f of [0, 2, -2, 4, -4, 5.5])
                      for (const d of [-1, 1]) {
                        const q = player
                          .clone()
                          .addScaledVector(
                            new V(Math.cos(heading), 0, Math.sin(heading)),
                            d * (o.spec.halfWidth + 1.54),
                          )
                          .addScaledVector(
                            new V(Math.sin(heading), 0, -Math.cos(heading)),
                            f,
                          );
                        if (!parkAt(o, q, heading, others, room)) continue;
                        selectedCar = o;
                        msg(o.spec.name + " parked · Enter to board");
                        return;
                      }
                  msg("Move into an open area to park");
                },
              ] as [string, () => void],
          ),
        ["Back", pause],
      ],
    );
  }
  let selectedCar: RoadUser | undefined;
  // Convert a parked street instance to a controllable scooter near the
  // player. Only the original map slot is hidden, including its collider.
  function nearbyScooters() {
    for (const entry of streetScooters) {
      if (
        entry.spot &&
        entry.car !== motor &&
        groundDistance(player, entry.car.position) > 22
      )
        resetCar(entry);
    }
    if (ride || transfer || waiting) return;
    for (const tile of world.loaded.values())
      for (const stand of tile.stands) {
        const [x, z, h] = stand.point;
        if (
          Math.hypot(player.x - x, player.z - z) > boardingRange ||
          vacant.has(stand.point)
        )
          continue;
        const entry = streetScooters.find((o) => !o.spot);
        if (!entry) return;
        entry.spot = stand.point;
        vacant.add(stand.point);
        stand.sync();
        entry.flow.taken = true;
        entry.car.position.set(x, 0, z);
        entry.car.position.y = pavement(entry.car.position);
        entry.car.rotation.set(0, -(pi / 2 - h), 0, "YXZ");
        entry.car.visible = true;
        entry.cab.update(0, 0, false);
      }
  }
  function deckHeight(b: Body) {
    return Math.abs(Math.cos(b.yaw + flyover.yaw)) > 0.84
      ? flyoverHeight(b.x, b.z, 1)
      : 0;
  }
  function moveTraffic(dt: number) {
    nearbyScooters();
    const fixed = occupiedBodies();
    for (const o of traffic) {
      if (o.flow.taken && !(ride && motor === o.car))
        fixed.push(parkedBody(o.car));
    }
    for (const o of traffic) {
      const { car, flow } = o;
      const heldCar = waiting === o || (transfer && motor === car);
      if (flow.taken) {
        if (car !== motor && groundDistance(car.position, player) > 265)
          resetCar(o);
        continue;
      }
      if (flow.retry > clock || (o.lot && !o.automatic)) continue;
      const others = fixed.concat(
        traffic
          .filter((t) => t !== o && t.flow.lane && !t.flow.taken)
          .map((t) => t.flow.box),
      );
      const range = groundDistance(car.position, player);
      if (
        !heldCar &&
        flow.lane &&
        (range > 265 ||
          (range > 60 &&
            !o.spec.saddle &&
            o.spec.id !== "ricksha" &&
            kitAt(flow.box.x, flow.box.z) === "bazaar") ||
          (flow.stopped > 35 && range > 145))
      )
        resetCar(o);
      if (!flow.lane) {
        const center = player
          .clone()
          .addScaledVector(
            new V(Math.sin(heading), 0, -Math.cos(heading)),
            o.dist,
          );
        let seg = map.near(center, true);
        if (groundDistance(seg.p, center) > 29)
          seg = map.near(center, false, true);
        if (o.lot) {
          // Parallel parking just inside the kerb on broad roads.
          const l = seg.link;
          const sign = (Math.cos(l.angle - heading) > 0 ? 1 : -1) * o.dir;
          const yaw = l.angle + (sign < 0 ? pi : 0);
          const curb = Math.max(
            l.w * 0.5 - o.spec.halfWidth - 0.18,
            Math.min(4.08, l.w * 0.26) + o.spec.halfWidth + passingSpace,
          );
          const q = seg.p
            .clone()
            .addScaledVector(new V(Math.cos(yaw), 0, Math.sin(yaw)), -curb);
          if (
            groundDistance(q, player) < 10 ||
            groundDistance(q, player) > 230 ||
            loadingZone(q.x, q.z) ||
            // Never in a junction or a second carriageway.
            world.inTraffic(q, o.spec.halfWidth * 2 + 0.7) ||
            !parkAt(o, q, yaw, others)
          ) {
            flow.retry = clock + 2;
            o.dist = Math.sign(o.dist) * (26 + 150 * rng());
          } else fixed.push(parkedBody(car));
          continue;
        }
        const distance = groundDistance(seg.p, player);
        const sign = (Math.cos(seg.link.angle - heading) > 0 ? 1 : -1) * o.dir;
        const at = groundDistance(seg.p, new V(seg.link.x, 0, seg.link.z));
        if (
          distance > 245 ||
          distance < 22 ||
          // Only two wheelers and rickshaws thread the old bazaar.
          (!o.spec.saddle &&
            o.spec.id !== "ricksha" &&
            kitAt(seg.p.x, seg.p.z) === "bazaar") ||
          hillRadius(seg.p.x, seg.p.z) < 118 ||
          !flow.place(
            { link: seg.link, sign },
            at,
            others,
            world.vehicleBlocked,
          )
        ) {
          flow.retry = clock + 1.2;
          o.dist = Math.sign(o.dist) * (58 + 155 * rng());
          continue;
        }
      }
      const span =
        Math.abs(flow.box.x - flyover.x) < 68 &&
        Math.abs(flow.box.z - flyover.z) < 78;
      const surface = span ? deckHeight(flow.box) : 0;
      flow.tick(
        dt,
        roads,
        span
          ? others.filter((b) => Math.abs(deckHeight(b) - surface) < 2.05)
          : others,
        !!heldCar,
        world.vehicleBlocked,
        surface > 1 ? Infinity : signalSpeed(flow.box),
      );
      const b = flow.box;
      car.visible = true;
      const deck = deckHeight(b);
      car.position.set(b.x, elevation(b.x, b.z) + deck, b.z);
      car.rotation.set(deck ? 0 : gradeAt(b, b.yaw), -b.yaw, 0, "YXZ");
      if (waiting === o && b.speed < 0.01) {
        waiting = undefined;
        dismount(car);
      }
    }
    for (const o of traffic) {
      const r = o.reaction;
      if (!r) continue;
      if (!ride || motor !== o.car || transfer) r.retaliate = false;
      const spec = o.spec;
      const door = at(
        player,
        heading,
        spec.halfWidth + 0.38,
        spec.saddle ? spec.seatZ : spec.doorZ + spec.doorWidth + 0.108,
      );
      const reached = r.move(
        dt,
        door,
        (x, z) =>
          obstructed(x, z, o.car) ||
          vehicleGap(
            x,
            z,
            ride && o.car === motor ? player : o.car.position,
            ride && o.car === motor ? heading : -o.car.rotation.y,
            true,
            spec,
          ) < 0.23,
      );
      r.point.y = pavement(r.point);
      if (reached && Math.abs(speed) < 0.5) {
        r.retaliate = false;
        dismount(o.car, true);
      }
      if (
        r.elapsed > 45 ||
        (r.elapsed > 6 && groundDistance(r.point, player) > 55)
      )
        o.reaction = undefined;
    }
  }
  function resetCar(o: RoadUser) {
    if (o.spot) {
      vacant.delete(o.spot);
      for (const tile of world.loaded.values())
        for (const stand of tile.stands)
          if (stand.point === o.spot) stand.sync();
      o.spot = undefined;
    }
    dropped.delete(o.car);
    o.flow.lane = undefined;
    o.flow.taken = false;
    o.flow.retry = 0;
    o.reaction = undefined;
    o.car.visible = o.driver.g.visible = false;
    o.cab.door(1, 0);
  }
  function renderTraffic() {
    for (const o of traffic) {
      const { car, driver, flow, spec } = o;
      const distance = groundDistance(car.position, player);
      const current = car === motor;
      const swap =
        current && transfer?.phase === "seat" && transfer.exchange
          ? transfer
          : undefined;
      if (car.visible && !flow.taken)
        o.cab.update(flow.travel, flow.steering, flow.braking, distance);
      const actor = driver.g;
      actor.userData.detail?.(distance > 15 && !o.reaction);
      actor.visible = false;
      if (swap) {
        actor.visible = true;
        for (const joint of driver.joints) joint.rotation.set(0, 0, 0);
        driver.torso.rotation.set(0, 0, 0);
        actor.position.set(0, swap.center.y + gait(driver, 0, 0, 0), 0);
        express(actor, clock, 0.4, 0);
        poseTransfer(driver, swap, true, false, swap.center.y, true);
      } else if (o.reaction) {
        const r = o.reaction;
        actor.visible = groundDistance(r.point, player) < 55;
        r.pose(driver);
        express(actor, clock, 0.34, 0);
      } else if (car.visible && !flow.taken && distance < 36) {
        actor.visible = true;
        driving(driver, car, spec, 1, true, flow.travel, flow.steering);
      }
    }
  }
  function makeResident(index: number) {
    const profile = residents[index];
    const actor = citizen(index);
    actor.g.scale.multiplyScalar(profile.size / 0.946);
    scene.add(actor.g);
    actor.g.visible = false;
    addShade(actor.g);
    return actor;
  }
  function addShade(actor: G) {
    const shadow = shade.clone();
    shadow.scale.set(0.6, 1, 0.48);
    contacts.set(actor, shadow);
    actor.add(shadow);
  }
  addShade(walker.g);
  const locals = residents.map((profile, index) => {
    const actor = makeResident(index),
      home = local(profile.x, profile.z);
    return {
      ...actor,
      detail: actor.g.userData.detail as ((far: boolean) => void) | undefined,
      index,
      phase: index,
      stridePhase: 0,
      lastPoseTime: 0,
      pace: 0,
      profile,
      home,
      origin: home.clone(),
      angle,
      placed: true,
      dodge: 0,
      down: 0,
      struck: 0,
      fallSide: 1,
      greeted: 0,
    };
  });
  const missionActors = new Map<number, ReturnType<typeof human>>();
  function roleActor(i: number) {
    if (!missionActors.has(i)) missionActors.set(i, makeResident(i));
    return missionActors.get(i)!;
  }
  let visitor = roleActor(3),
    npc = roleActor(1);
  function missionRole() {
    // Use the recipient at a handoff, keeping the passenger on the bike.
    switch (job) {
      case 0:
        return step ? 8 : 1;
      case 1:
        return 8;
      case 2:
        return step ? 7 : 9;
      case 3:
        return 10;
      case 4:
        return [9, 3, 2][step];
      case 5:
        return 3;
      case rescue:
        return step === 1 ? 6 : 4;
      default:
        return 5;
    }
  }
  const marker = new T.Mesh(
    new T.RingGeometry(2.35, 2.55, 45),
    new T.MeshBasicMaterial({ color: "#ffcf30", side: T.DoubleSide }),
  );
  marker.rotation.x = -pi / 2;
  scene.add(marker);
  const jobs = [
    {
      name: "Momo Delivery",
      icon: "soup",
      steps: ["Pick up the momos", "Deliver to the customer"],
      actions: ["Pick up momos", "Hand over momos"],
      points: [local(-6.4, -86), local(-6, -218)],
      reward: 250,
      time: 70,
    },
    {
      name: "Pathao Ride",
      icon: "bike",
      steps: ["Meet your passenger", "Drop off your passenger"],
      actions: ["Pick up passenger", "Drop off"],
      points: [local(-6, -319), new V(-3575, 0, -1918)],
      reward: 450,
      time: 100,
    },
    {
      name: "Lend a Hand",
      icon: "hand-heart",
      steps: ["Meet the shopkeeper", "Take medicine to Aama"],
      actions: ["Take medicine", "Give medicine"],
      points: [new V(-3553, 0, -2004), new V(-3384, 0, -2107)],
      reward: 300,
      time: 80,
    },
    {
      name: "Street Sparring",
      icon: "swords",
      steps: ["Meet the local boxer", "Land 3 hits • step back to dodge"],
      actions: ["Start sparring", "Punch"],
      points: [local(-6, -41), local(-6, -41)],
      reward: 500,
      time: 35,
    },
    {
      name: "Chiya Round",
      icon: "soup",
      steps: [
        "Collect two flasks",
        "Serve the tailor · 1/2",
        "Serve the bookseller · 2/2",
      ],
      actions: ["Collect chiya", "Pour first cup", "Pour last cup"],
      points: [local(-6, -33), local(-6, -104), local(-6, -170)],
      reward: 420,
      time: 65,
    },
    {
      name: "Lost Satchel",
      icon: "hand-heart",
      steps: [
        "Talk to Sita on foot",
        "Find the leather bag by the shrine",
        "Return the bag to Sita",
      ],
      actions: ["Speak to Sita", "Pick up satchel", "Return satchel"],
      points: [local(-9, -15), local(9.6, -38), local(-9, -15)],
      reward: 350,
      time: 135,
    },
    ...stories,
  ];
  let money = Number(localStorage.getItem("rs") ?? 500),
    job = 0,
    step = 0,
    remaining = 0,
    hits = 0,
    hp = 3,
    nextHit = 0,
    waypoint: V | null = null;
  let westIndex = -1;
  let hike: {
    stairs: boolean;
    name: string;
    points: V[];
    index: number;
  } | null = null;
  function startWalk(kind: number) {
    select(0);
    const name = ["365 steps", "Forest ascent", "Boudha kora"][kind];
    const points = Array.from(
      { length: kind === 2 ? 21 : kind === 1 ? 17 : 9 },
      (_, i) => {
        if (kind === 2) {
          const a = (i * pi) / 10;
          return new V(
            4141.6 - 45 * Math.sin(a),
            0,
            -2376.1 + 45 * Math.cos(a),
          );
        }
        if (kind === 1) return trailPoint(i / 16).setY(0);
        return new V(-2919.4 + 118 - i * 11.25, 0, -1654.4);
      },
    );
    const [start, next] = points;
    hike = { stairs: kind === 0, name, points, index: 1 };
    waypoint = next;
    warp(start, Math.atan2(next.x - start.x, start.z - next.z), true);
    tilt = kind === 2 ? 0 : 0.065;
    msg(name + " · Follow the gold markers on foot");
  }
  // Every change to the wallet has a name. Tap the wallet to read the list.
  type Entry = [amount: number, reason: string, when: number];
  const wallet: Entry[] = JSON.parse(localStorage.getItem("wallet") ?? "[]");
  function pay(amount: number, reason: string) {
    money += amount;
    wallet.unshift([amount, reason, Date.now()]);
    wallet.length = Math.min(wallet.length, 30);
    localStorage.setItem("wallet", JSON.stringify(wallet));
    localStorage.setItem("rs", String(money));
  }
  function walletPanel() {
    panel(
      "Wallet · Rs. " + money.toLocaleString("en-US"),
      wallet.length
        ? "<ul id='wallet'>" +
            wallet
              .map(
                ([amount, reason, when]) =>
                  "<li><b>" +
                  (amount > 0 ? "+" : "−") +
                  " Rs. " +
                  Math.abs(amount) +
                  "</b><span>" +
                  reason +
                  "</span><small>" +
                  new Date(when).toLocaleString([], {
                    dateStyle: "short",
                    timeStyle: "short",
                  }) +
                  "</small></li>",
              )
              .join("") +
            "</ul>"
        : "<p>No money earned or spent yet.</p>",
      [["Back", resume]],
    );
  }
  const walked = new Set<string>(
    JSON.parse(localStorage.getItem("walked") ?? "[]"),
  );
  function hikeProgress() {
    if (
      !hike ||
      ride ||
      (hike.stairs && hike.index === hike.points.length - 1
        ? player.x > target().x || Math.abs(player.z - target().z) > 3.15
        : distance() > (hike.index === hike.points.length - 1 ? 1.35 : 4.7))
    )
      return;
    hike.index++;
    if (hike.index < hike.points.length) {
      sound.beep(730, 0.08);
      waypoint = hike.points[hike.index];
      refresh();
    } else {
      const name = hike.name;
      explore();
      // Each walk pays once. Later rounds are for the view.
      const first = !walked.has(name);
      if (first) {
        walked.add(name);
        localStorage.setItem("walked", JSON.stringify([...walked]));
        pay(250, name);
      }
      refresh();
      sound.bell();
      sound.say("relief");
      msg(name + " complete" + (first ? " · + Rs. 250" : ""));
    }
  }
  const target = () =>
    waypoint === roam ? player : (waypoint ?? jobs[job].points[step]);
  const reach = () => (job === 3 ? 3.7 : job >= 5 ? 3 : 7);
  let selectedSite: (typeof landmarks)[number] | undefined;
  function nearbySite() {
    let best: typeof selectedSite;
    let distance = Infinity;
    for (const s of landmarks) {
      const d = Math.hypot(s.x - player.x, s.z - player.z);
      if (
        d >= (s.name === "Boudha" ? 53 : s.name === "Pashupatinath" ? 54 : 30)
      )
        continue;
      if (s === selectedSite) return s;
      if (d < distance) {
        best = s;
        distance = d;
      }
    }
    selectedSite = undefined;
    return best;
  }
  function explore() {
    select(0);
    waypoint = roam;
    refresh();
    resume();
  }
  function enterSite(s: (typeof landmarks)[number]) {
    select(0);
    waypoint = roam;
    // Walkers face the central Vajra between the two lions. The district
    // vehicle arrival stays offset so riders can walk directly to the wheels.
    let [x, z] = s.name === "Swayambhunath" ? [-2893.6, -1654.4] : s.approach;
    if (world.blocked(x, z)) {
      const road = map.near(new V(x, 0, z)).p;
      x = road.x;
      z = road.z;
    }
    warp(new V(x, 0, z), Math.atan2(s.x - x, z - s.z), true);
    selectedSite = s;
    tilt =
      s.name === "Boudha" ? 0.219 : s.name === "Swayambhunath" ? 0.28 : 0.146;
    msg(s.name + " · " + s.local);
  }
  function visitSight([name, x, z, tx, tz, pitch]: (typeof sights)[number]) {
    select(0);
    waypoint = roam;
    cam = 0;
    warp(new V(x, 0, z), Math.atan2(tx - x, z - tz), true);
    // A three-metre side offset at the quay would leave the vehicle on
    // the railing or in the channel. Keep it on the west approach.
    if (name === arrivals[3][0] || name === arrivals[4][0]) {
      motor.position.set(2806, elevation(2806, -1102), -1102);
      motor.rotation.y = -Math.PI / 2;
    }
    tilt = pitch ?? 0;
    msg(name);
  }
  function citySights() {
    panel(
      "City sights",
      "<p>Choose an arrival on foot. Travel ends the current job. Walk up to a stall and press E to order food.</p>",
      [
        [
          "Pashupatinath · 12 walks",
          () =>
            panel(
              "Pashupatinath",
              "<p>Follow the gold dotted trail from Gaushala to the main courtyard, then cross the Bagmati and walk through Mrigasthali to Guhyeshwari. Choose a stop to arrive on foot.</p>",
              [
                ...arrivals.map((s): Choice => [
                  s[0].slice(10),
                  () => visitSight(s),
                ]),
                ["Back", citySights],
              ],
            ),
        ],
        ...sights
          .filter((s) => !s[0].startsWith("Pashupati "))
          .map((s): Choice => [s[0], () => visitSight(s)]),
        ["Back", pause],
      ],
    );
  }
  function journal() {
    panel(
      "Heritage walks",
      "<p>Explore on foot. Visit a landmark and examine it to collect a stamp and earn Rs. 100. Travel ends the current job.</p><p>" +
        visited.size +
        " of " +
        landmarks.length +
        " stamps</p>",
      [
        ["Climb the 365 steps", () => startWalk(0)],
        ["Hike the forest trail", () => startWalk(1)],
        ["Walk the Boudha kora", () => startWalk(2)],
        ...landmarks.map((s): [string, () => void] => [
          (visited.has(s.name) ? "✓ " : "") + s.name + " · " + s.local,
          () => enterSite(s),
        ]),
        ["Back", resume],
      ],
    );
  }
  function inspectSite(s: (typeof landmarks)[number]) {
    const first = !visited.has(s.name);
    if (first) {
      visited.add(s.name);
      localStorage.setItem("visited", JSON.stringify([...visited]));
      pay(100, s.name + " stamp");
      refresh();
    }
    sound.bell();
    sound.say("delight");
    panel(
      s.name,
      "<p>" +
        s.local +
        "</p><p>" +
        s.note +
        "</p><p>" +
        (first ? "New stamp · + Rs. 100" : "Stamp collected") +
        " · " +
        visited.size +
        " / " +
        landmarks.length +
        "</p>",
      [
        ["Keep walking", resume],
        ["Heritage walks", journal],
      ],
    );
  }
  function nearVendor() {
    if (ride) return;
    const vendor = localFood(player);
    if (vendor >= 0) return vendor;
    return [local(-9.57, -33), local(-9.57, -86)].findIndex(
      (v) => v.distanceTo(player) < 3.4,
    );
  }
  function vendor(id: number) {
    const tea = id === 0,
      price = tea ? 30 : id === 2 ? 50 : 100;
    sound.say("shop");
    panel(
      tea ? "Hilltop Chiya" : id === 2 ? "Panipuri dai" : "Dai’s Momo",
      "<p>के खानुहुन्छ? · What would you like?</p><p>Stamina " +
        Math.round(foot.energy) +
        "% · Rs. " +
        money +
        "</p>",
      [
        [
          (tea ? "Drink chiya" : id === 2 ? "Eat panipuri" : "Eat momos") +
            " · Rs. " +
            price,
          () => {
            resume();
            if (money < price) {
              msg("Not enough cash");
              return;
            }
            pay(-price, tea ? "Chiya" : id === 2 ? "Panipuri" : "Momos");
            foot.energy = 100;
            refresh();
            sound.say("thanks");
            msg("Stamina restored");
          },
        ],
        ["Ask for work", jobsPanel],
        ["Leave", resume],
      ],
    );
  }
  const distance = () => player.distanceTo(target());
  const modal = $("panel") as HTMLDialogElement;
  let msgUntil = 0,
    locationTime = -1;
  function msg(t: string) {
    $("toast").textContent = t;
    msgUntil = clock + 3.2;
  }
  function refresh() {
    locationTime = -1;
    let j = jobs[job];
    $("climb").hidden = !hike?.stairs;
    $("title").textContent = hike?.stairs
      ? "Swayambhu ascent"
      : westIndex >= 0
        ? "West Kathmandu"
        : waypoint === roam && !ride
          ? "Free roam"
          : waypoint
            ? "Free Ride"
            : j.name;
    $("symbol").innerHTML =
      '<i data-lucide="' + (waypoint ? "flag" : j.icon) + '"></i>';
    $("audio").innerHTML =
      '<i data-lucide="' + (sound.on ? "volume-2" : "volume-x") + '"></i>';
    $("money").textContent = money.toLocaleString("en-US");
    $("ride").textContent = ride ? "Get off" : "Ride";
    $("hud").classList.toggle("walking", !ride);
    $("footKeys").hidden = ride;
    $("roadKeys").hidden = !ride;
    const move = stuntKind(currentSpec());
    $("stunt").hidden = $("stuntKey").hidden = !ride || !move;
    $("stunt").textContent = $("stuntName").textContent = move;
    $("stunt").setAttribute(
      "aria-label",
      "Hold to accelerate and " + move.toLowerCase(),
    );
    npc.g.visible = visitor.g.visible = false;
    npc = roleActor(job === 5 || job === postcards ? 1 : missionRole());
    visitor = roleActor(job === 5 ? 3 : 5);
    npc.g.visible =
      !waypoint && job !== 5 && job !== postcards && !(job === 1 && step === 1);
    broken.visible = !waypoint && job === rescue;
    tools.visible = broken.visible;
    visitor.g.visible = !waypoint && (job === 5 || job === postcards);
    visitor.g.position.copy(local(-9.6, -15));
    if (job === postcards) visitor.g.position.set(4143.1, 0, -2330.1);
    visitor.g.position.y = pavement(visitor.g.position);
    parcel.visible = job === 5 && step === 1 && !waypoint;
    parcel.position.copy(local(9.6, -38));
    parcel.position.y = pavement(parcel.position);
    passenger.visible = job === 1 && step === 1 && !waypoint;
    npc.g.position.copy(target());
    npc.g.position.x -= 0.86;
    if (job === rescue) {
      npc.g.position.copy(
        local(step === 1 ? -8.7 : -8.24, step === 1 ? -72 : -53.2),
      );
      tools.position.copy(local(-7.58, -71.8));
      tools.position.y = pavement(tools.position);
      tools.rotation.y = -angle;
    }
    npc.g.position.y = pavement(npc.g.position);
    marker.position.copy(target());
    marker.position.y = pavement(target()) + (hike ? 0.3 : 0.063);
    marker.visible = waypoint !== roam;
    icons();
  }
  function select(i: number) {
    guide = undefined;
    westIndex = -1;
    scenic = false;
    arrival = undefined;
    hike = null;
    job = i;
    waypoint = null;
    step = remaining = hits = 0;
    hp = 3;
    refresh();
  }
  function fail() {
    sound.beep(108, 0.5);
    select(job);
    panel(
      "Try again",
      "<p>Job failed. Return to the pickup or restart nearby.</p>",
      [
        ["Retry from pickup", restart],
        ["Keep exploring", resume],
      ],
    );
  }
  function restart() {
    const j = job;
    select(j);
    if (j === rescue) {
      warp(local(-6.6, -47), angle, true);
      return;
    }
    if (j === postcards) {
      prints.length = 0;
      warp(new V(4141.6, 0, -2328.1), 0, true);
      tilt = 0.19;
      return;
    }
    if (j === 5) {
      warp(local(-9, -9), angle, true);
      return;
    }
    const a = jobs[j].points[0];
    let { link } = map.near(a, true),
      // Chiya stops follow the authored market street.
      dir = j === 4 ? angle : link.angle;
    if (Math.cos(dir) < 0) dir += pi;
    warp(new V(a.x - Math.sin(dir) * 9, 0, a.z + Math.cos(dir) * 9), dir);
  }
  function win() {
    const j = jobs[job];
    pay(j.reward, j.name);
    sound.beep(890, 0.42);
    sound.say("relief");
    select((job + 1) % jobs.length);
    if (job >= 3 || job === 0) {
      waypoint = roam;
      refresh();
      panel(
        "Job complete",
        "<p>Earned Rs. " +
          j.reward +
          ". Choose another job or explore the city.</p>",
        [
          ["Choose job", jobsPanel],
          [
            "Free ride",
            () => {
              waypoint = roam;
              refresh();
              resume();
            },
          ],
        ],
      );
    } else msg("Job complete  •  + Rs. " + j.reward);
  }
  let chatUntil = 0,
    speaker: (typeof locals)[number] | undefined;
  type Local = (typeof locals)[number];
  function nearestPerson(range = 4) {
    let near: Local | undefined;
    for (const l of locals) {
      if (!l.g.visible || l.down > clock) continue;
      const d = groundDistance(l.g.position, player);
      if (d < range) {
        near = l;
        range = d;
      }
    }
    return near;
  }
  function greet() {
    const near = nearestPerson(16);
    if (!near) {
      msg("Move closer to a pedestrian");
      return;
    }
    sound.say("local" + near.index);
    speaker = near;
    chatUntil = clock + 4;
    near.greeted = chatUntil;
    $("speech").textContent = near.profile.name + " · " + near.profile.greeting;
  }
  type Choice = [string, () => void];
  function directory() {
    const visit = (x: number, z: number) => {
      explore();
      warp(
        local(Math.sign(x) * 6.94, z + 0.4),
        angle + Math.sign(x) * 1.32,
        true,
      );
    };
    panel(
      "Meet locals",
      "<p>Travel on foot to the market. Visiting ends your current job. Press E or tap the name to talk.</p>",
      [
        ...residents.map(({ name, role, x, z }): Choice => [
          name + " · " + role,
          () => visit(x, z),
        ]),
        [
          "School students · Durbar High School",
          () => {
            explore();
            const pair = animals.school?.root.position;
            warp(new V(-577.3, 0, (pair?.z ?? -862.4) + 2.54), -0.12, true);
          },
        ],
        [
          "Monkeys · Swayambhu",
          () => {
            explore();
            warp(new V(-2895.38, 0, -1655.6), -0.94, true);
          },
        ],
        [
          "Moti · Street dog",
          () => {
            const d = animals.dogs[0];
            d.root.position.copy(d.home);
            d.following = false;
            visit(8.95, -14);
          },
        ],
        ["Back", resume],
      ],
    );
  }
  function nearStudents() {
    const pair = animals.school?.root;
    return (
      !ride && pair?.visible && groundDistance(player, pair.position) < 4.2
    );
  }
  function availableDog() {
    if (ride) return;
    const d = animals.nearby(player);
    if (
      d &&
      (d.following || d.name === "Street dog") &&
      (nearestPerson() || nearbySite() || (nearVendor() ?? -1) >= 0)
    )
      return;
    return d;
  }
  function dogPanel(d: (typeof animals.dogs)[number]) {
    panel(
      d.name,
      "<p>Scratch behind the ears or take a walk. " +
        d.name +
        " heads home when you ride away.</p>",
      [
        [
          "Pet " + d.name,
          () => {
            resume();
            d.happy = clock + 6;
            petUntil = clock + 1.5;
            foot.facing = Math.atan2(
              d.root.position.x - player.x,
              player.z - d.root.position.z,
            );
            petAngle = foot.facing - heading - look + 1.22;
            petAngle = Math.atan2(Math.sin(petAngle), Math.cos(petAngle));
            sound.say("pet");
          },
        ],
        [
          d.following ? "Stay here" : "Walk together",
          () => {
            d.following = !d.following;
            d.happy = clock + 4;
            sound.bark(1);
            resume();
            msg(
              d.name +
                (d.following ? " is following you" : " is staying behind"),
            );
          },
        ],
        ["Leave", resume],
      ],
    );
  }
  function tailor() {
    panel("Sita’s topis", "<p>Pick a color to wear on foot.</p>", [
      ...[
        ["Madder red", "#8b2536"],
        ["Indigo", "#243e78"],
        ["Marigold", "#db7824"],
        ["Forest green", "#236645"],
      ].map(([name, c]): Choice => [
        name,
        () => {
          topi.color.set(c);
          localStorage.setItem("topi", c);
          resume();
          sound.say("thanks");
          msg("New topi · " + name);
        },
      ]),
      ["Back", resume],
    ]);
  }
  // Sudeep leads the player down the market pavement. Stop by the sign
  // until the player talks to him again, leaves the block or changes jobs.
  const bhatti = local(-9.33, -106.4);
  let guide: Local | undefined;
  function invite(person: Local) {
    const outside = groundDistance(player, person.origin) > 12;
    const walk = () => {
      if (outside) {
        explore();
        warp(local(-7.25, -95.1), angle, true);
      } else {
        resume();
        if (ride) {
          msg("Get off and talk to Sudeep on foot");
          return;
        }
      }
      heading = Math.atan2(bhatti.x - player.x, player.z - bhatti.z);
      look = tilt = 0;
      guide = person;
      person.greeted = 0;
      msg("Follow Sudeep to Jun Tara · Talk to him at the sign");
    };
    if (!outside) return walk();
    panel(
      "Back to the market",
      "<p>Sudeep’s place is on Ring Road. Travel there on foot and end the current job?</p>",
      [
        ["Go with Sudeep", walk],
        ["Stay here", resume],
      ],
    );
  }
  function atBhatti(person: Local) {
    const finish = (raksi: boolean) => {
      guide = undefined;
      sound.say("thanks");
      panel(
        "Sudeep · Jun Tara",
        "<p>" +
          (raksi
            ? "Sudeep pours two small glasses of raksi."
            : "Sudeep passes you a glass of hot chiya.") +
          " He glances over his shoulder.</p><p>“See that old photo? Narayanhiti. Walk around the fountain, take the side path past the steps and you’ll find the palace gate. You didn’t hear it from me.”</p>",
        [
          [
            "Visit Narayanhiti garden · Ends job",
            () =>
              visitSight(
                sights.find(([name]) => name === "Narayanhiti · Garden gate")!,
              ),
          ],
          ["Stay in the market", resume],
        ],
      );
      portrait(person.g);
    };
    panel(
      "Sudeep · Jun Tara",
      "<p>“Keep your voice down. I’ve got a story about the palace. What are you having?”</p>",
      [
        ["Share some raksi", () => finish(true)],
        ["I’ll have chiya", () => finish(false)],
        [
          "Maybe later",
          () => {
            guide = undefined;
            resume();
          },
        ],
      ],
    );
    portrait(person.g);
  }
  function talk(person: Local) {
    if (guide === person) {
      if (groundDistance(person.g.position, bhatti) < 1.35 && !ride)
        atBhatti(person);
      else msg("Meet Sudeep on foot at the Jun Tara sign");
      return;
    }
    const {
      name,
      role,
      line,
      again,
      greeting,
      job: id,
      action,
    } = person.profile;
    const key = "met-" + person.index,
      met = localStorage.getItem(key) === "yes";
    localStorage.setItem(key, "yes");
    person.greeted = clock + 2;
    sound.say((met ? "again" : "local") + person.index);
    const work = () => {
      if (id !== undefined) beginStory(id);
    };
    const [question, original, reply] = exchanges[person.index];
    const ask = () => {
      sound.say("story" + person.index);
      panel(
        person.index === 2 ? "Dawa’s valley legend" : name,
        "<p class='subtitle'>" + original + "</p><p>" + reply + "</p>",
        [
          [
            person.index === 2 ? "Visit the 365 steps" : action,
            person.index === 2
              ? () => startWalk(0)
              : (services[person.index] ?? work),
          ],
          ["Thanks", resume],
        ],
      );
      portrait(person.g);
    };
    const services: Record<number, () => void> = {
      0: () => startWalk(1),
      2: ask,
      3: tailor,
      6: paintShop,
      11: () => invite(person),
      7: () => {
        foot.energy = 100;
        resume();
        sound.say("relief");
        msg("Stamina restored");
      },
    };
    const choices: Choice[] = [[action, services[person.index] ?? work]];
    if (person.index !== 2) choices.push([question, ask]);
    if (person.index === 1 || person.index === 9)
      choices.push([
        person.index === 1 ? "Order momos" : "Order tea",
        () => vendor(person.index === 1 ? 1 : 0),
      ]);
    if (id !== undefined && services[person.index])
      choices.push([jobs[id].name, work]);
    choices.push(
      [
        "Street quiz · " +
          ["Rivers", "Patan", "Boudha"][person.index % quiz.length],
        () => trivia(person),
      ],
      ["Ask for directions", city],
      ["Leave", resume],
    );
    panel(
      name + " · " + role,
      (met ? "" : "<p class='subtitle'>" + greeting + "</p>") +
        "<p>" +
        (met ? again : line) +
        "</p>",
      choices,
    );
    portrait(person.g);
  }
  function beginStory(id: number) {
    select(id);
    restart();
    sound.say("agree");
  }
  function paintShop() {
    if (localStorage.getItem("rescueComplete") !== "yes") {
      panel(
        "Manish’s garage",
        "<p>Help Manish with the breakdown by the pagoda to unlock five free bike finishes. Starting this job ends the current one.</p>",
        [
          ["Start Roadside Rescue", () => beginStory(rescue)],
          ["Back", resume],
        ],
      );
      return;
    }
    sound.say("paint");
    panel(
      "Manish’s garage",
      "<p>Pick a finish for your bike. Manish has covered the paint bill.</p>",
      [
        ...finishes.map(([name]): [string, () => void] => [
          name,
          () => {
            applyFinish(name);
            resume();
            sound.beep();
            msg(name + " · Paint saved");
          },
        ]),
        ["Back", resume],
      ],
    );
    const buttons = $("content").querySelectorAll("button");
    finishes.forEach(([name, color], i) => {
      buttons[i].style.borderLeft = "1.4rem solid " + color;
      if (name === localStorage.getItem("bikePaint"))
        buttons[i].textContent += "  ✓";
    });
  }
  function trivia(person: (typeof locals)[number]) {
    const id = person.index % quiz.length,
      q = quiz[id];
    const key = "quiz-" + id;
    const paid = localStorage.getItem(key) === "yes";
    sound.say("question");
    panel(
      "Street quiz",
      "<p>" +
        q.question +
        "</p><p>" +
        (paid
          ? "Already solved · Practice round"
          : "First correct answer earns Rs. 75") +
        "</p>",
      [
        ...q.answers.map((a, i): [string, () => void] => [
          a,
          () => {
            const correct = i === q.answer;
            if (correct && !paid) {
              pay(75, "Street quiz");
              localStorage.setItem(key, "yes");
              refresh();
            }
            if (correct) sound.say("correct");
            else sound.beep(119);
            panel(
              correct ? (paid ? "Correct" : "Correct · + Rs. 75") : "Try again",
              "<p>" +
                (correct ? q.detail : "Think it over, dai. I’ll be here.") +
                "</p>",
              correct
                ? [["Thanks", resume]]
                : [
                    ["Try again", () => trivia(person)],
                    ["Leave", resume],
                  ],
            );
          },
        ]),
        ["Leave", resume],
      ],
    );
    portrait(person.g);
  }
  const prints: string[] = [];
  function capturePhoto() {
    const close = step === 1;
    const photo = postcard(renderer, scene, player, close, [
      walker.g,
      visitor.g,
      marker,
      bikeRoot,
      sedan,
    ]);
    panel(
      close ? "Prayer wheels" : "The great stupa",
      "<p>बौद्धनाथ · Kathmandu</p>",
      [
        [
          "Keep photo",
          () => {
            prints[step - 1] = photo;
            advanceStory(
              close
                ? "Walk east to photograph the dome"
                : "Take both photos back to Meena",
            );
          },
        ],
        ["Retake", resume],
      ],
    );
    const img = document.createElement("img");
    img.alt = close ? "Boudha prayer wheels" : "Boudhanath Stupa";
    img.src = photo;
    img.className = "postcard";
    $("content").querySelector("h2")!.after(img);
  }
  function advanceStory(text: string) {
    step++;
    refresh();
    resume();
    sound.beep();
    msg(text);
  }
  function repair() {
    sound.beep(380, 0.23, "triangle");
    panel(
      "Manish · Roadside Rescue",
      "<p>The chain is back in place. What should we check before the test ride?</p>",
      [
        [
          "Check chain slack and wheel alignment",
          () => {
            localStorage.setItem("rescueComplete", "yes");
            finishStory();
          },
        ],
        [
          "Tighten the chain until it cannot move",
          () => {
            resume();
            msg("Too tight! The chain needs a little slack.");
          },
        ],
        ["Take another look", resume],
      ],
    );
  }
  function finishStory() {
    const photoJob = job === postcards;
    const earned = jobs[job].reward;
    pay(earned, jobs[job].name);
    sound.say(photoJob ? "ramro" : "ready");
    explore();
    panel(
      "Job complete · Rs. " + earned,
      photoJob
        ? "<p>Meena · राम्रो आयो! I’ll send these to my family. Tap either postcard to save a copy.</p>"
        : "<p>Manish · धन्यवाद! We’re back on the road. I owe you a fresh paint job. Visit my garage any time from Pause.</p>",
      [
        photoJob ? ["Choose job", jobsPanel] : ["Choose bike paint", paintShop],
        ["Keep exploring", resume],
      ],
    );
    if (photoJob) {
      const row = document.createElement("div");
      row.className = "prints";
      for (const [i, url] of prints.entries()) {
        const link = document.createElement("a");
        link.href = url;
        link.download = i ? "Boudha-dome.jpg" : "Boudha-wheels.jpg";
        const img = document.createElement("img");
        img.src = url;
        img.alt = i ? "Save dome" : "Save wheels";
        link.append(img);
        row.append(link);
      }
      $("content").querySelector("p")!.after(row);
    }
  }
  function storyAction() {
    if (step === 0) {
      const photoJob = job === postcards;
      sound.say(photoJob ? "camera" : "broken");
      panel(
        photoJob ? "Meena · Boudha" : "Manish · Swayambhu",
        photoJob
          ? "<p>दुईटा फोटो खिचिदिनु न! My grandparents miss this place. Can you take a close-up of the wheels and a wide photo of the stupa? Follow the two gold markers on foot.</p>"
          : "<p>मेरो बाइक बिग्रियो! My chain slipped off the sprocket and the rear axle nut is loose. Please get a kit from the mechanic up the road.</p>",
        [
          [
            photoJob ? "Take the assignment" : "I’ll get the tools",
            () => {
              remaining = jobs[job].time;
              advanceStory(jobs[job].steps[1]);
            },
          ],
          ["Maybe later", resume],
        ],
      );
      portrait(photoJob ? visitor.g : npc.g);
    } else if (job === postcards) {
      if (step < 3) capturePhoto();
      else finishStory();
    } else if (step === 1) {
      panel(
        "Prakash · Bike workshop",
        "<p>What broke down, dai? Pick a kit for Manish.</p>",
        [
          [
            "Patch kit and tyre pump",
            () => {
              resume();
              msg("Both tyres are fine. Check the chain.");
            },
          ],
          [
            "Axle wrench and chain tools",
            () => {
              sound.say("thanks");
              advanceStory("Return the tools to Manish");
            },
          ],
          [
            "Battery and jumper leads",
            () => {
              resume();
              msg("The engine starts. Check the chain.");
            },
          ],
          ["Leave", resume],
        ],
      );
      portrait(npc.g);
    } else repair();
  }
  function fallenPerson() {
    return !ride
      ? locals.find(
          (l) =>
            l.down > clock &&
            l.g.visible &&
            groundDistance(l.g.position, player) < 3.6,
        )
      : undefined;
  }
  function interact() {
    if (transfer) return;
    const fallen = fallenPerson();
    if (fallen) {
      held.clear();
      sound.say("helpup");
      panel(
        "Are you all right?",
        "<p>ठीक छु दाइ। I’m okay, thanks for stopping. Take it slowly through the market.</p>",
        [
          [
            "Help them up",
            () => {
              fallen.down = Math.min(
                fallen.down,
                Math.max(clock, fallen.struck + 1) + standTime,
              );
              fallen.greeted = clock + 4;
              fallen.dodge = 0;
              resume();
              sound.say("thanks");
            },
          ],
        ],
      );
      return;
    }
    if (!waypoint && job >= rescue && distance() < reach()) {
      if (ride) dismount();
      else storyAction();
      return;
    }
    if (!ride && animals.nearbyMonkey(player)) {
      if (animals.feed(player, clock)) {
        msg("Fruit shared · The monkey settles down");
        held.clear();
      } else msg("The monkey is eating");
      return;
    }
    if (nearStudents()) {
      panel(
        "School students · Durbar High School",
        "<p class='subtitle'>नमस्ते दाइ!</p><p>We’re heading to class. Have you seen Rani Pokhari across the road?</p>",
        [
          ["Namaste", resume],
          [
            "Show me the school",
            () => {
              resume();
              warp(new V(-563.5, 0, -859.7), -1.52, true);
              tilt = 0.34;
            },
          ],
        ],
      );
      return;
    }
    if (!ride && besideWheels(player)) {
      turnWheels(player);
      sound.bell();
      msg("Prayer wheels · माने");
      return;
    }
    if (hike && distance() < 9) {
      hikeProgress();
      return;
    }
    if (waypoint && waypoint !== roam && distance() < 9) {
      if (westIndex >= 0) {
        const stop = westStops[westIndex][0];
        if (++westIndex < westStops.length) {
          waypoint = westPoint(westIndex);
          refresh();
          sound.beep(730, 0.08);
          msg(stop + " · Next up, " + westStops[westIndex][0]);
        } else {
          explore();
          sound.bell();
          msg("West Kathmandu complete · " + stop);
        }
        return;
      }
      explore();
      msg("Destination reached");
      return;
    }
    if (waypoint || distance() > reach()) {
      const dog = availableDog();
      if (dog) {
        dogPanel(dog);
        return;
      }
      const site = nearbySite();
      if (site && !ride) {
        inspectSite(site);
        return;
      }
      const cart = nearVendor();
      if (cart !== undefined && cart >= 0) {
        vendor(cart);
        return;
      }
      if (!ride && nearStop(player)) {
        citySights();
        return;
      }
      const person = nearestPerson();
      if (person) talk(person);
      return;
    }
    // Let the handoff prompt finish the last few metres of assisted braking.
    if (ride && Math.abs(speed) > 5) {
      msg("Slow down to stop");
      return;
    }
    if (ride) {
      speed = 0;
      atStop = 0;
      skipStop = undefined;
    }
    if (job === 1 && (!ride || inCar())) {
      msg("Bring your bike to the passenger");
      return;
    }
    if ((job === 3 || job >= 5) && ride) {
      dismount();
      return;
    }
    if (step === 0) {
      step = 1;
      remaining = jobs[job].time;
      nextHit = clock + 3;
      sound.say(["order", "ride", "help", "spar", "flasks", "lost"][job]);
      refresh();
      sound.beep();
      msg(
        [
          "Hot momos! Deliver before time runs out.",
          "Passenger aboard. Ride safely!",
          "Aama is waiting for her medicine.",
          "Punch, then move away before the counter!",
          "Laxmi · दुई कप चिया! Two stops. Take it easy on the turns.",
          "Sita · मेरो झोला हरायो! I left my bag by the shrine.",
        ][job],
      );
      return;
    }
    if (job === 5 && step === 1) {
      step = 2;
      refresh();
      sound.say("found");
      msg("भेटियो! Take it back to Sita.");
      return;
    }
    if (job === 4 && step === 1) {
      step = 2;
      refresh();
      sound.beep();
      msg("धन्यवाद! The bookseller is further up the street.");
      return;
    }
    if (job === 3) {
      if (clock < punch) return;
      punch = clock + 0.53;
      hits++;
      sound.beep(85, 0.15, "triangle");
      if (hits < 3) return;
    }
    win();
  }
  function switchVehicle() {
    if (transfer) return;
    if (fallen > 0 || Math.abs(speed) > 2 || (job === 1 && step && !waypoint)) {
      msg("Stop without a passenger to change vehicles");
      return;
    }
    if (!ride) {
      dismount();
      return;
    }
    if (fleetActive()) {
      dismount();
      return;
    }
    const other = inCar() ? bikeRoot : sedan;
    const changed = body(player, heading, sizeOf(other));
    if (peopleOnStreet().some((person) => clearance(changed, person) < 0.12)) {
      msg("Move clear of pedestrians to switch vehicles");
      return;
    }
    const parked = body(other.position, -other.rotation.y, sizeOf(motor));
    if (world.vehicleBlocked(changed) || world.vehicleBlocked(parked)) {
      msg("Move away from the wall to switch vehicles");
      return;
    }
    if (
      traffic.some(
        (o) =>
          o.car.visible &&
          (clearance(changed, parkedBody(o.car)) < 0.12 ||
            clearance(parked, parkedBody(o.car)) < 0.12),
      )
    ) {
      msg("Move clear of traffic to switch vehicles");
      return;
    }
    seatSide = 1;
    let park = other.position.clone(),
      dir = other.rotation.y;
    other.position.copy(player);
    other.rotation.y = -heading;
    motor.position.copy(park);
    motor.rotation.y = dir;
    motor.rotation.z = 0;
    shade.rotation.x = 0;
    shade.position.set(0, 0.043, 0);
    drive.reset();
    motor.rotation.x = 0;
    activeVehicle().update(0, 0, false);
    motor = other;
    cam = 0;
    refresh();
    msg(
      inCar()
        ? vehicles.hasTaxi
          ? "inDrive taxi"
          : "Hatchback"
        : vehicles.bullet
          ? "Bhattay Dai’s Bullet"
          : "Bhattay Dai’s bike",
    );
  }
  function nearbyGround(origin: V, a: number, r: number, vehicle?: G) {
    for (const turn of [
      0,
      pi,
      pi / 3,
      -pi / 3,
      (2 * pi) / 3,
      (-2 * pi) / 3,
      pi / 2,
      -pi / 2,
    ]) {
      const q = origin
        .clone()
        .addScaledVector(new V(Math.cos(a + turn), 0, Math.sin(a + turn)), r);
      const space = body(q, a, vehicle ? sizeOf(vehicle) : pedestrian);
      if (
        contains(boundary, q.x, q.z) &&
        !(vehicle
          ? world.vehicleBlocked(space)
          : world.blocked(q.x, q.z, 0.28)) &&
        (!vehicle ||
          [bikeRoot, sedan].every(
            (v) => vehicle === v || clearance(space, parkedBody(v)) > 0.4,
          )) &&
        !traffic.some(
          (t) =>
            t.car !== vehicle &&
            t.car.visible &&
            clearance(space, parkedBody(t.car)) < 0.4,
        )
      )
        return q;
    }
  }
  function nearestVehicle() {
    if (
      selectedCar?.car.visible &&
      groundDistance(player, selectedCar.car.position) <= boardingRange
    )
      return selectedCar.car;
    selectedCar = undefined;
    let choice: G | undefined,
      best = boardingRange;
    for (const v of [
      bikeRoot,
      sedan,
      ...traffic.filter((o) => o.car.visible).map((o) => o.car),
    ]) {
      // Keep the eight-metre approach limit, but compare actual edges.
      // Standing beside a bus cab should select it ahead of a nearby bike.
      if (
        groundDistance(player, v.position) > boardingRange ||
        Math.abs(pavement(player) - v.position.y) > 1.2
      )
        continue;
      const d = vehicleGap(
        player.x,
        player.z,
        v.position,
        -v.rotation.y,
        v !== bikeRoot,
        fleetVehicle(v)?.spec,
      );
      if (d < best) {
        best = d;
        choice = v;
      }
    }
    return choice;
  }
  function obstructed(x: number, z: number, vehicle: G) {
    return (
      !contains(boundary, x, z) ||
      world.blocked(x, z, 0.225) ||
      [bikeRoot, sedan].some(
        (v) =>
          v !== vehicle &&
          vehicleGap(x, z, v.position, -v.rotation.y, v === sedan) < 0.22,
      ) ||
      (broken.visible &&
        Math.hypot(broken.position.x - x, broken.position.z - z) < 0.89) ||
      traffic.some(
        (o) =>
          o.car !== vehicle &&
          o.car.visible &&
          vehicleGap(x, z, o.car.position, -o.car.rotation.y, true, o.spec) <
            0.24,
      )
    );
  }
  function doorMotion(t: Transfer) {
    return t.car ? doorAngle(t.exchange ? exchangeAt(t).enter : t.progress) : 0;
  }
  function door(side: number, value: number) {
    (fleetActive()?.cab.door ?? vehicles.door)(side, value);
  }
  function clearTransfer() {
    recovering = false;
    transfer = undefined;
    door(1, 0);
    for (const joint of walker.joints) joint.rotation.set(0, 0, 0);
  }
  function cancelApproach(message: string) {
    if (transfer?.phase === "walk") motor = previousVehicle;
    waiting = undefined;
    clearTransfer();
    foot.reset(foot.facing);
    speed = 0;
    refresh();
    msg(message);
  }
  function dismount(targetCar?: G, reclaim = false) {
    if (waiting) {
      cancelApproach("Staying on foot");
      return;
    }
    if (fallen > 0 || bootArea) return;
    if (transfer) {
      if (transfer.phase === "walk") cancelApproach("Staying on foot");
      return;
    }
    if (hike) {
      msg("Finish on foot or choose another job");
      return;
    }
    if (onBridge > 0) {
      msg(
        ride
          ? "Leave the flyover to get off"
          : "Come down to street level to board",
      );
      return;
    }
    if (!ride && (foot.height > 0 || foot.vertical > 0)) {
      msg("Land before getting in");
      return;
    }
    if (ride && Math.abs(speed) > 0.5) {
      exiting = !exiting;
      msg(exiting ? "Braking · Enter to cancel" : "Staying aboard");
      return;
    }
    exiting = false;
    if (ride && job === 1 && step && !waypoint) {
      msg("Drop off your passenger first");
      return;
    }
    $("toast").textContent = "";
    let chosen = targetCar ?? (ride ? motor : nearestVehicle());
    if (!chosen) {
      // Bring the bike to the road when one is close, else beside you.
      const kerb = kerbside(player, heading);
      const onRoad =
        kerb &&
        groundDistance(kerb.spot, player) < 7 &&
        !world.vehicleBlocked(body(kerb.spot, kerb.yaw, sizeOf(bikeRoot)))
          ? kerb
          : undefined;
      const parking =
        onRoad?.spot ?? nearbyGround(player, heading, 2.2, bikeRoot);
      if (!parking) {
        msg("Move to an open space for your bike");
        return;
      }
      dropped.delete(bikeRoot);
      bikeRoot.position.copy(parking);
      bikeRoot.position.y = pavement(parking);
      const yaw = onRoad?.yaw ?? heading;
      bikeRoot.rotation.set(gradeAt(parking, yaw), -yaw, 0, "YXZ");
      chosen = bikeRoot;
      msg("Bike called");
    }
    const roadUser = fleetVehicle(chosen);
    const spec = roadUser?.spec;
    const exchange = !!roadUser && (reclaim || !roadUser.flow.taken);
    if (exchange && !ride && roadUser && roadUser.flow.box.speed > 0.01) {
      waiting = roadUser;
      held.clear();
      foot.reset(foot.facing);
      speed = 0;
      msg("Driver braking · Enter to cancel");
      return;
    }
    const yaw = ride ? heading : -chosen.rotation.y;
    const center = (ride ? player : chosen.position).clone();
    center.y = pavement(center);
    const downSide = dropped.get(chosen);
    const plan = approach(
      player,
      center,
      yaw,
      chosen !== bikeRoot && !spec?.saddle,
      ride,
      (x, z) => obstructed(x, z, chosen),
      spec,
      exchange,
      downSide,
    );
    if (!plan) {
      msg(
        ride
          ? "Move to a clear spot to get off"
          : "No clear path · Move closer to the side",
      );
      return;
    }
    selectedCar = undefined;
    const leaving = ride;
    if (reclaim && roadUser) {
      plan.path = [];
      roadUser.reaction = undefined;
      msg("The driver is taking it back!");
    }
    previousVehicle = motor;
    motor = chosen;
    motor.position.copy(center);
    motor.rotation.set(0, -yaw, 0, "YXZ");
    transfer = {
      ...plan,
      pickup: !!downSide,
      spec,
      exchange,
      helmet: !!gearFor(chosen),
      center,
      car: inCar() && !spec?.saddle,
      leaving,
      yaw,
      phase: leaving ? "seat" : "walk",
      progress: leaving ? 1 : 0,
      elapsed: 0,
      stuck: 0,
      startHeading: heading,
      facing: leaving ? yaw : foot.facing,
    };
    scenic = false;
    petUntil = 0;
    held.clear();
    speed = steer = tilt = look = 0;
    ride = false;
    activeVehicle().update(drive.travel, 0, false);
    foot.reset(transfer.facing);
    drive.reset();
    if (cam === 2) cam = 0;
  }
  function updateTransfer(dt: number, t: Transfer) {
    const wasOpen = doorMotion(t);
    const previous = t.phase;
    const status = advanceTransfer(t, dt, foot, player, (x, z) =>
      obstructed(x, z, motor),
    );
    heading = turn(
      t.startHeading,
      t.yaw,
      T.MathUtils.smoothstep(t.elapsed, 0, 0.68),
    );
    speed = foot.velocity.length();
    if (!t.leaving && (t.phase === "seat" || t.phase === "lift"))
      foot.gait *= Math.exp(-dt * 12);
    if (previous === "walk" && t.phase === "lift") msg("Lifting bike");
    if (previous === "lift" && t.phase === "seat") {
      msgUntil = clock;
      dropped.delete(motor);
      motor.rotation.set(0, -t.yaw, 0, "YXZ");
      motor.position.copy(t.center);
      contactShadow(motor, t.center.y);
    }
    if (t.car && !wasOpen && doorMotion(t) > 0) sound.door(false);
    if (t.car && wasOpen > 0 && !doorMotion(t)) sound.door(true);
    if (status === "blocked") {
      cancelApproach("Path blocked · Try again");
      return;
    }
    if (status !== "done") return;
    const o = fleetActive();
    if (o && t.exchange) {
      o.flow.taken = !t.leaving;
      if (t.leaving) {
        Object.assign(o.flow.box, body(t.center, t.yaw, sizeOf(o.car)));
        o.flow.stopped = 0;
        motor = previousVehicle === o.car ? bikeRoot : previousVehicle;
        o.cab.door(1, 0);
        msg("Driver took the vehicle back");
      } else {
        const retaliate = rng() < 0.35;
        o.reaction = new Owner(t, retaliate);
        msg(
          retaliate
            ? "Driver is coming back · Drive away!"
            : o.spec.name + " · You're driving",
        );
      }
    }
    clearTransfer();
    ride = !t.leaving;
    speed = 0;
    heading = t.yaw;
    if (ride) {
      seatSide = t.side;
      player.copy(t.center).setY(0);
      sound.say("rush");
    }
    foot.reset(ride ? heading : foot.facing);
    drive.reset();
    held.clear();
    refresh();
  }
  const held = new Set<string>();
  // The conversation view renders the same character directly in the street.
  let speakView: ((t: number) => void) | null = null,
    lastPose = 0;
  function portrait(actor: G) {
    const yaw = Math.atan2(
      actor.position.x - player.x,
      actor.position.z - player.z,
    );
    actor.rotation.y = yaw;
    const index = actor.userData.face;
    const warm = [1, 2, 4, 6, 8, 10].includes(index);
    const performanceStart = performance.now() / 1000;
    const face = actor.position.clone().add(new V(0, actor.scale.y * 1.76, 0));
    const tall = innerWidth < 680;
    const shot = new T.PerspectiveCamera(
      tall ? 48 : 39,
      innerWidth / innerHeight,
      0.035,
      230,
    );
    shot.position
      .copy(face)
      .addScaledVector(new V(Math.sin(yaw), 0, Math.cos(yaw)), -1.18);
    shot.lookAt(face.add(new V(0, -0.1, 0)));
    shot.setViewOffset(
      innerWidth,
      innerHeight,
      tall ? 0 : innerWidth * 0.21,
      tall ? innerHeight * 0.148 : -innerHeight * 0.026,
      innerWidth,
      innerHeight,
    );
    modal.classList.add("portrait");
    speakView = (time) => {
      const loud = sound.speechLevel();
      const age = time - performanceStart;
      const emphasis = Math.sin(5 * age) * Math.exp(-age * 0.47);
      express(
        actor,
        time,
        loud,
        warm ? 0.58 + 0.26 * loud : index === 5 ? -0.44 : 0.13,
        emphasis * 0.12 +
          (index === 12
            ? 0.32 * Math.sin(age * 2.1) * Math.exp(-age * 0.48)
            : 0),
      );
      if (actor.userData.neck) {
        actor.userData.neck.rotation.x += emphasis * (warm ? 0.086 : -0.094);
        actor.userData.neck.rotation.z +=
          (warm ? 1 : -1) * (0.054 + 0.036 * loud);
      }
      actor.rotation.y = yaw + 0.047 * Math.sin(time * 1.13);
      const visible = [walker.g, marker, bikeRoot, sedan].map((g) => g.visible);
      [walker.g, marker, bikeRoot, sedan].forEach((g) => (g.visible = false));
      renderer.render(scene, shot);
      [walker.g, marker, bikeRoot, sedan].forEach(
        (g, i) => (g.visible = visible[i]),
      );
    };
    speakView(performance.now() / 1000);
  }
  function resume() {
    speakView = null;
    modal.classList.remove("portrait");
    if (modal.open) modal.close();
    paused = false;
    held.clear();
  }
  function panel(title: string, body: string, options: [string, () => void][]) {
    speakView = null;
    modal.classList.remove("portrait");
    paused = true;
    held.clear();
    sound.engine(0, false);
    $("content").innerHTML = "<h2></h2>" + body;
    $("content").querySelector("h2")!.textContent = title;
    for (let [label, fn] of options) {
      let b = document.createElement("button");
      b.textContent = label;
      b.onclick = fn;
      $("content").append(b);
    }
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  // Park beside the kerb of the nearest road, in line with it. Lanes too
  // narrow to share, and places far from a road, give no answer.
  function kerbside(p: V, a: number) {
    const { p: middle, link } = world.roadNear(p) ?? map.near(p);
    if (link.w < 4 || groundDistance(p, middle) > 45) return;
    const u = (link.X - link.x) / link.len,
      v = (link.Z - link.z) / link.len;
    const side = (p.x - middle.x) * -v + (p.z - middle.z) * u < 0 ? -1 : 1;
    const across = side * (link.w / 2 - 0.85);
    // Slide along the road until the rider has room to stand.
    const t = (middle.x - link.x) * u + (middle.z - link.z) * v;
    for (const slide of [0, 2, -2, 3.4, -3.4, 5, -5]) {
      const s = T.MathUtils.clamp(t + slide, 1.2, link.len - 1.2);
      if (link.len < 2.4) break;
      const spot = new V(
        link.x + u * s - v * across,
        0,
        link.z + v * s + u * across,
      );
      if (
        groundDistance(spot, p) < 1.5 ||
        locals.some((l) => groundDistance(spot, l.home) < 2.3)
      )
        continue;
      let yaw = Math.atan2(u, -v);
      if (Math.cos(yaw - a) < 0) yaw += pi;
      return { spot, yaw };
    }
  }
  function warp(p: V, a: number, walking = false) {
    guide = undefined;
    waiting = selectedCar = undefined;
    if (transfer) clearTransfer();
    const current = fleetActive();
    if (current && !current.flow.taken) motor = bikeRoot;
    seatSide = 1;
    scenic = false;
    arrival = undefined;
    $("toast").textContent = "";
    speaker = undefined;
    petUntil = 0;
    chatUntil = 0;
    selectedSite = undefined;
    bootArea = true;
    openView = false;
    waitingSince = performance.now();
    locationTime = -1;
    drive.reset();
    recovering = false;
    fallen = carHit = 0;
    player.copy(p);
    onBridge = 0;
    speed = 0;
    exiting = false;
    skipStop = undefined;
    atStop = 0;
    heading = a;
    ride = !walking;
    foot.reset(a);
    look = tilt = steer = 0;
    dropped.delete(motor);
    motor.position.copy(p);
    let parked = a;
    if (walking) {
      const kerb = kerbside(p, a);
      if (kerb) {
        motor.position.copy(kerb.spot);
        parked = kerb.yaw;
      } else
        motor.position.addScaledVector(
          new V(Math.cos(a), 0, Math.sin(a)),
          3.05,
        );
    }
    motor.position.y = elevation(motor.position.x, motor.position.z);
    motor.rotation.set(gradeAt(motor.position, parked), -parked, 0, "YXZ");
    shade.rotation.x = 0;
    shade.position.set(0, 0.043, 0);
    for (const o of traffic) {
      if (o.car !== motor) resetCar(o);
      else o.reaction = undefined;
    }
    resume();
    refresh();
    world.update(player, low, quality === "Lite");
    // Request the destination models alongside its map tiles, before the
    // first visible frame. Slow downloads can still use the tiled facades.
    sky(player, heading, period, ride, quality === "Lite");
  }
  function reset() {
    let { p, link } = map.near(player);
    warp(p, link.angle + (Math.cos(link.angle - heading) > 0 ? 0 : pi), !ride);
  }
  function jobsPanel() {
    panel(
      "Choose a job",
      "<p>Bhattay Dai • Choosing a job restarts it near the pickup. Stop at the gold marker and press E or tap the prompt.</p>",
      [
        [
          "Explore on foot",
          () => {
            explore();
            speed = 0;
            if (ride) dismount();
          },
        ],
        ["City sights", citySights],
        ["Meet locals", directory],
        [
          "Free drive",
          () => {
            explore();
            if (!ride) dismount();
          },
        ],
        ["Heritage walks", journal],
        ...jobs.map((j, i): [string, () => void] => [
          j.name + "  ·  Rs. " + j.reward,
          () => {
            select(i);
            restart();
          },
        ]),
        ["Back", resume],
      ],
    );
  }
  function travel() {
    panel(
      "Travel",
      "<p>Start a free ride on a mapped road near a landmark.</p>",
      [
        ...places.map(([name, x, z]): [string, () => void] => [
          name,
          () => {
            select(0);
            if (name === "Harati Shrine") {
              waypoint = roam;
              warp(new V(x, 0, z), 0, true);
              tilt = 0.09;
              return;
            }
            if (name === "Swayambhu East Gate") {
              waypoint = roam;
              warp(new V(x, 0, z), -pi / 2, true);
              tilt = 0.21;
              return;
            }
            const lane = patanStops.find(([n]) => n === name);
            if (lane) {
              waypoint = roam;
              warp(new V(x, 0, z), lane[3]);
              msg(name + " · Patan");
              return;
            }
            const view = sites.find(([n]) => n === name);
            if (view) {
              waypoint = roam;
              const ref = landmarks.find(
                (o) =>
                  o.name === name ||
                  (name === "Boudhanath Stupa" && o.name === "Boudha") ||
                  (name === "Pashupatinath Temple" &&
                    o.name === "Pashupatinath"),
              );
              const [X, Z] =
                ref?.approach ??
                (view[4] === "park"
                  ? [x + 13.3, z + 1.66]
                  : view[4] === "five"
                    ? [x - 8.17, z + 22.57]
                    : [x, z + view[3] + 10]);
              warp(new V(X, 0, Z), Math.atan2(x - X, Z - z));
              arrival = view;
              scenic = true;
              cam = 0;
              return;
            }
            const site = landmarks.find(
              (s) =>
                s.name === name ||
                (name === "Patan Durbar Square" &&
                  s.name === "Krishna Mandir") ||
                (name === "Basantapur" && s.name === "Kasthamandap"),
            );
            if (site) {
              enterSite(site);
              return;
            }
            if (name === "Chabahil") {
              waypoint = roam;
              warp(new V(2569, 0, -1757), -1.44);
              msg("Chabahil Stupa · चारुमती विहार");
              return;
            }
            const { link, p } = map.near(
              new V(x, 0, z),
              places.findIndex((p) => p[0] === name) < 10,
            );
            waypoint = roam;
            // Ride towards the place, not away from it.
            const ahead = Math.atan2(x - p.x, p.z - z);
            warp(p, link.angle + (Math.cos(link.angle - ahead) < 0 ? pi : 0));
            msg("Free ride · " + name);
          },
        ]),
        ["Back", city],
      ],
    );
  }
  function visitDistrict(d: District, mode: "walk" | "ride" | "route") {
    select(0);
    const dest = new V(d.x, 0, d.z);
    if (mode === "route") {
      waypoint = dest;
      refresh();
      resume();
      msg("Route to " + d.id + " · " + d.name);
      return;
    }
    waypoint = roam;
    cam = 0;
    // Keep a previously parked vehicle from occupying the requested spawn.
    const parked = inCar() ? bikeRoot : sedan;
    if (groundDistance(parked.position, dest) < 6) {
      parked.position.set(
        d.x - 5 * Math.sin(d.angle),
        0,
        d.z + 5 * Math.cos(d.angle),
      );
      parked.position.y = pavement(parked.position);
      parked.rotation.y = -d.angle;
    }
    warp(dest, d.angle, mode === "walk");
    msg(d.id + " · " + d.name + (d.width ? "" : " · Open ground"));
  }
  function westPoint(i: number) {
    return new V(westStops[i][1], 0, westStops[i][2]);
  }
  function westMenu() {
    panel("West Kathmandu", westPanel, []);
    function visitWest(i: number, walking: boolean) {
      const [name, x, z, angle] = westStops[i];
      visitDistrict(
        { ...districtAt(x, z)!, x, z, angle, name },
        walking ? "walk" : "ride",
      );
    }
    showWest(map, visitWest);
    $("westStart").onclick = () => {
      visitWest(0, false);
      westIndex = 1;
      waypoint = westPoint(1);
      refresh();
      msg("Machha Pokhari · Follow the gold route");
    };
    $("westSummit").onclick = () =>
      enterSite(landmarks.find((l) => l.name === "Swayambhunath")!);
    $("westBack").onclick = gridMenu;
    $("westClose").onclick = resume;
  }
  function gridMenu() {
    panel("Explore Kathmandu", explorePanel, []);
    showGrid(map, player, visitDistrict, city, resume, ride);
    $("gridWest").onclick = westMenu;
  }
  function walkToPlace(name: string, x: number, z: number) {
    // The three old royal squares have authored arrival views.
    const square = {
      "Kathmandu Durbar Square": "Kasthamandap",
      Basantapur: "Kasthamandap",
      "Patan Durbar Square": "Krishna Mandir",
      "Bhaktapur Durbar Square": "Nyatapola",
    }[name];
    const royal = landmarks.find((l) => l.name === square);
    if (royal) return enterSite(royal);
    const sight = sights.find(
      ([title, a, b]) => name === title && Math.hypot(x - a, z - b) < 100,
    );
    if (sight) return visitSight(sight);
    const heritage = landmarks.find(
      (site) => site.name === name && Math.hypot(x - site.x, z - site.z) < 100,
    );
    if (heritage) return enterSite(heritage);
    const surveyed = surveyedSites.find(
      (s) => s.name === name && s.view && Math.hypot(x - s.x, z - s.z) < 10,
    );
    if (surveyed?.view) {
      const [a, b] = surveyed.view;
      return visitSight([name, a, b, surveyed.x, surveyed.z, 0.13]);
    }
    // Include alleys and footpaths. Approach larger roads from the
    // destination side of the street, outside moving traffic. A junction
    // district is its main road, so arrive there and look along it.
    const target = new V(x, 0, z);
    const broad = map.near(target, false, true);
    const district =
      (places.findIndex(([n]) => n === name) < 10 || /Baneshwor/.test(name)) &&
      places.concat(wellKnown as typeof places).some(([n]) => n === name) &&
      broad.link.w >= 7 &&
      groundDistance(broad.p, target) < 170;
    const { p, link } = district ? broad : map.near(target, false, false, true);
    const side = new V(
      (link.z - link.Z) / link.len,
      0,
      (link.X - link.x) / link.len,
    );
    const sign = side.dot(target.clone().sub(p)) < 0 ? -1 : 1;
    const kerb = p.clone().addScaledVector(side, sign * (link.w * 0.5 + 0.6));
    if (link.w > 3 && contains(boundary, kerb.x, kerb.z)) p.copy(kerb);
    if (!contains(boundary, p.x, p.z)) {
      msg("Outside the playable area");
      return;
    }
    select(0);
    waypoint = roam;
    cam = 0;
    warp(
      p,
      district || groundDistance(p, target) < 1
        ? link.angle
        : Math.atan2(x - p.x, p.z - z),
      true,
    );
    openView = true;
    msg(name);
  }
  function walkButton(name: string, x: number, z: number) {
    const walk = document.createElement("button");
    walk.textContent = "Walk";
    walk.setAttribute("aria-label", "Walk to " + name);
    walk.onclick = () => walkToPlace(name, x, z);
    return walk;
  }
  // Keep long searches usable on touch devices without hiding the
  // places beyond the first page or creating thousands of buttons.
  function fillMatches<T>(
    target: Element,
    matches: T[],
    row: (item: T) => HTMLElement,
  ) {
    let shown = 0;
    const more = document.createElement("button");
    more.textContent = "More results";
    const next = () => {
      more.remove();
      for (const item of matches.slice(shown, shown + 12))
        target.append(row(item));
      shown += 12;
      if (shown < matches.length) target.append(more);
    };
    more.onclick = next;
    next();
  }
  function city() {
    panel(
      "Kathmandu",
      '<canvas id="city" width="880" height="880"></canvas><p id="walkMapHint" hidden>Tap a numbered stop to visit. A blue ring marks your current stop.</p><p><button id="openGrid">Explore 1,024 tiles · G</button>Tap a gold diamond to visit a landmark or a road to set a destination. Choose Walk beside a search result to start on foot. Routes and visits end your job. The dashed border marks the playable area.</p>',
      [
        ["Resume", resume],
        ["Travel to district", travel],
        [
          "Back to Swayambhu",
          () => {
            select(0);
            warp(local(-2, -1), angle);
          },
        ],
        ["Jobs", jobsPanel],
      ],
    );
    const directory = document.createElement("div");
    directory.id = "directory";
    $("openGrid").onclick = gridMenu;
    const search = document.createElement("input");
    search.placeholder =
      "Search " + streets.length.toLocaleString("en-US") + " streets";
    search.type = "search";
    search.ariaLabel = "Street name";
    const choices = document.createElement("div");
    choices.id = "matches";
    search.oninput = () => {
      choices.replaceChildren();
      const q = search.value.toLowerCase().trim();
      directory.hidden = !!q;
      if (!q) return;
      choices.scrollTop = 0;
      const results = streets.filter(([n]) => plain(n).includes(plain(q)));
      if (!results.length)
        choices.textContent = "No matching street in this map.";
      fillMatches(choices, results, ([name, x, z]) => {
        const row = document.createElement("div");
        row.className = "facility";
        const b = document.createElement("button");
        b.textContent = name;
        b.onclick = () => {
          select(job);
          waypoint = map.near(new V(x, 0, z)).p;
          refresh();
          resume();
          msg(name);
        };
        row.append(b, walkButton(name, x, z));
        return row;
      });
    };
    const destinations = [0, 3, 5, 9, 10, 11, 12];
    for (let id of destinations) {
      const [name, x, z] = places[id];
      const b = document.createElement("button");
      const dist = Math.hypot(x - player.x, z - player.z);
      b.textContent =
        (id === 3 ? "Chabahil Stupa" : name) +
        " · " +
        (dist < 1000
          ? Math.round(dist) + " m"
          : (dist / 1000).toFixed(1) + " km");
      b.onclick = () => {
        const destination = map.near(new V(x, 0, z), id < 10).p;
        select(job);
        waypoint = destination;
        refresh();
        resume();
        msg("Heading to " + name);
      };
      directory.append(b);
    }
    $("content").append(directory);
    const draw = () =>
      map.draw(
        canvas("city"),
        player,
        0,
        target(),
        true,
        undefined,
        waypoint !== roam,
        hike?.points.slice(hike.index),
        !ride,
      );
    map.center.set(2500, 0, 1500);
    map.span = 26000;
    draw();
    const tools = document.createElement("div");
    tools.id = "mapTools";
    tools.innerHTML =
      '<input placeholder="Search places, schools, hospitals…" aria-label="Search map"><div class="results"></div>';
    const input = tools.querySelector("input")!;
    const categories = document.createElement("div");
    categories.id = "categories";
    for (const kind of [
      "School",
      "College",
      "University",
      "Hospital",
      "Clinic",
    ]) {
      const chip = document.createElement("button");
      chip.textContent = kind;
      chip.onclick = () => {
        input.value = kind;
        input.dispatchEvent(new Event("input"));
      };
      categories.append(chip);
    }
    input.after(categories);
    input.oninput = () => {
      const results = tools.querySelector(".results")!;
      results.replaceChildren();
      const q = input.value.trim().toLowerCase();
      if (!q) return;
      const all: [string, number, number, string?][] = [
        ...places,
        ...sights
          .filter(([name]) => !places.some(([n]) => n === name))
          .map(([name, x, z]): [string, number, number] => [name, x, z]),
        ...landmarks
          .filter(
            ({ name }) =>
              !places.some(([n]) => n === name) &&
              !sights.some(([n]) => n === name),
          )
          .map(({ name, x, z }): [string, number, number] => [name, x, z]),
        ...surveyedSites
          .filter(
            (s) =>
              s.view &&
              !landmarks.some(
                (l) =>
                  s.name === l.name && Math.hypot(s.x - l.x, s.z - l.z) < 10,
              ),
          )
          .map(({ name, x, z }): [string, number, number] => [name, x, z]),
        ...facilities.map(
          ([kind, name, x, z]): [string, number, number, string] => [
            name,
            x,
            z,
            kind,
          ],
        ),
        ...gazetteer.map(([x, z, , name]): [string, number, number] => [
          name,
          x,
          z,
        ]),
      ];
      results.scrollTop = 0;
      fillMatches(
        results,
        searchPlaces(all, q, player.x, player.z, places.length),
        ([name, x, z, kind]) => {
          const b = document.createElement("button");
          b.textContent =
            name +
            " · " +
            (Math.hypot(x - player.x, z - player.z) / 1000).toFixed(1) +
            " km";
          b.onclick = () => {
            select(job);
            waypoint = map.near(new V(x, 0, z)).p;
            refresh();
            resume();
            msg("Heading to " + name);
          };
          const row = document.createElement("div");
          row.className = "facility";
          row.append(b);
          if (kind) {
            const visit = document.createElement("button");
            visit.textContent = "Visit";
            visit.setAttribute("aria-label", "Visit " + name);
            visit.onclick = () => {
              select(0);
              const { p } = map.near(new V(x, 0, z));
              waypoint = roam;
              warp(p, Math.atan2(x - p.x, p.z - z));
              const radius = Math.min(
                90,
                Math.max(20, Math.hypot(x - p.x, z - p.z)),
              );
              // The TU bounding-box centre is in an open field. Frame the mapped science departments.
              arrival =
                name === "Tribhuvan University"
                  ? [name, -3190, 1960, 68, "campus"]
                  : [name, x, z, radius, "campus"];
              scenic = true;
              cam = 0;
            };
            b.textContent = "Route · " + b.textContent;
            row.append(visit);
          }
          row.append(walkButton(name, x, z));
          return row;
        },
      );
      if (!results.children.length) results.textContent = "No matching place";
    };
    for (const [name, span] of [
      ["Valley", 26000],
      ["District", 6800],
      ["Local", 1800],
      ["Pashupati", precinctSpan],
    ] as const) {
      const b = document.createElement("button");
      b.textContent = name;
      if (span === precinctSpan) b.id = "precinctZoom";
      b.onclick = () => {
        map.span = span;
        if (span === 26000) map.center.set(2500, 0, 1500);
        else if (name === "Pashupati") map.center.set(3100, 0, -1010);
        const hint = document.getElementById("walkMapHint");
        if (hint) hint.hidden = span !== precinctSpan;
        if (span !== 26000 && span !== precinctSpan) map.center.copy(player);
        draw();
      };
      tools.append(b);
    }
    // Keep both search fields and the first set of actions in reach on phones.
    $("city").after(tools, search, choices);
    // Earth orbits the selected site. Start Street View from the approach so
    // Google can choose the nearest panorama, facing toward the landmark.
    const focus = scenic ? arrival : undefined;
    const x = focus?.[1] ?? player.x,
      z = focus?.[2] ?? player.z;
    const coordinates = (east: number, south: number) =>
      (27.7 - south / 110800).toFixed(6) +
      "," +
      (85.32 + east / 98600).toFixed(6);
    const center = coordinates(x, z);
    const bearing = focus ? Math.atan2(x - player.x, player.z - z) : heading;
    const degrees = ((((bearing * 180) / pi) % 360) + 360) % 360;
    const range = focus ? Math.max(135, focus[3] * 5) : 450;
    const links = document.createElement("div");
    links.id = "compare";
    for (const [label, url] of [
      [
        "Google Maps",
        "https://www.google.com/maps/search/?api=1&query=" + center,
      ],
      [
        "Street View",
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
          coordinates(player.x, player.z) +
          "&heading=" +
          degrees.toFixed(1),
      ],
      [
        "Google Earth",
        "https://earth.google.com/web/@" +
          center +
          ",0a," +
          range +
          "d,55y," +
          degrees.toFixed(1) +
          "h,60t,0r",
      ],
    ]) {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = label + " ↗";
      links.append(a);
    }
    directory.after(links);
    $("city").onclick = (e) => {
      const r = $("city").getBoundingClientRect(),
        pt = new V(
          ((e.clientX - r.left) / r.width - 0.5) * map.span + map.center.x,
          0,
          ((e.clientY - r.top) / r.height - 0.5) * map.span + map.center.z,
        );
      if (map.span < 4000) {
        const stops = arrivals
          .map((s, i) => {
            const [dx, dz] = pinOffset(i + 1, true);
            const unit = map.span / canvas("city").width;
            return {
              s,
              d: Math.hypot(s[1] + dx * unit - pt.x, s[2] + dz * unit - pt.z),
            };
          })
          .filter((it) => it.d < map.span * Math.max(0.022, 13 / r.width))
          .sort((a, b) => a.d - b.d);
        if (stops.length) {
          panel(
            "Pashupatinath",
            "<p>Choose a stop to walk from. Travel ends your current job.</p>",
            [
              ...stops.map(({ s }): Choice => [
                s[0].slice(10),
                () => visitSight(s),
              ]),
              [
                "Back to map",
                () => {
                  city();
                  document.getElementById("precinctZoom")?.click();
                },
              ],
            ],
          );
          return;
        }
      }
      const near = landmarks
        .map((s) => ({ s, d: Math.hypot(s.x - pt.x, s.z - pt.z) }))
        .filter((it) => it.d < map.span * Math.max(0.009, 9 / r.width))
        .sort((a, b) => a.d - b.d);
      if (near.length) {
        panel(
          "Heritage",
          "<p>Choose a landmark to start there on foot. Travel ends your current job.</p>",
          [
            ...near.map(({ s }): [string, () => void] => [
              s.name + " · " + s.local,
              () => enterSite(s),
            ]),
            ["Back to map", city],
          ],
        );
        return;
      }
      select(job);
      waypoint = map.near(pt, false, false, !ride).p;
      if (!contains(boundary, waypoint.x, waypoint.z))
        waypoint = map.near(pt, true).p;
      refresh();
      resume();
      msg("Destination set");
    };
  }
  function pause() {
    panel(
      "Open Nepal",
      "<p>Bhattay Dai · Kathmandu<br>WASD or arrows to move, Space to brake. Hold W + X for a wheelie on a motorbike or scooter. In a car or bus, steer while holding X above 20 km/h to drift. On touch, hold Wheelie or Drift to accelerate at the same time. Release to recover. V to change vehicle, Enter to approach a vehicle or get off, E to interact, H to honk. N greets a pedestrian. P opens Meet locals. Drag to look around. Tab opens the map. G opens the tile grid. T changes lighting. On foot, drag to look, hold Shift to sprint, Space to jump or J for heritage walks. Use Enter near traffic to take a vehicle. Some drivers will try to take it back if you stay stopped. On mobile, push the stick to its edge to sprint.</p>",
      [
        ["Resume", resume],
        ["City sights", citySights],
        ["Meet locals", directory],
        [
          ride
            ? fleetActive()
              ? "Get out"
              : inCar()
                ? "Switch to bike"
                : "Switch to " + carName
            : "Enter nearby vehicle",
          () => {
            resume();
            switchVehicle();
          },
        ],
        ...(!ride && !transfer && !waiting
          ? [["Park a vehicle nearby", vehicleList] as [string, () => void]]
          : []),
        ["City map", city],
        ["Manish’s garage", paintShop],
        [
          "Explore on foot",
          () => {
            explore();
            speed = 0;
            if (ride) dismount();
          },
        ],
        ["Heritage walks", journal],
        [
          "Greet a pedestrian",
          () => {
            resume();
            greet();
          },
        ],
        ["Choose job", jobsPanel],
        ["Reset on road", reset],
        ...(arrival &&
        Math.hypot(player.x - arrival[1], player.z - arrival[2]) <
          (arrival[4] === "campus" ? 260 : 110)
          ? [
              [
                scenic ? "Street view" : "Landmark view",
                () => {
                  scenic = !scenic;
                  look = tilt = 0;
                  resume();
                },
              ] as [string, () => void],
            ]
          : []),

        [
          "Lighting · " + lighting[period],
          () => {
            changeLight();
            resume();
          },
        ],
        ["Graphics · " + quality, graphicsPanel],
        [
          "FPS counter · " + (showFps ? "on" : "off"),
          () => {
            showFps = !showFps;
            localStorage.setItem("fps", showFps ? "on" : "off");
            pause();
          },
        ],
      ],
    );
  }
  function graphicsPanel() {
    const choose = (tier: Tier) => () => {
      autoQuality = false;
      setTier(tier);
      localStorage.setItem("graphicsTier", tier);
      resume();
      msg("Graphics · " + tier);
    };
    const mark = (tier: Tier) => (quality === tier ? "✓ " : "");
    panel(
      "Graphics",
      "<p>High: shadows, sharp picture, houses to about 335 m, full crowd. For a PC or a strong phone.</p><p>Eco: no sun shadows, softer picture, houses to about 240 m with closer haze, fewer people. For most phones.</p><p>Lite: Eco with a low resolution picture. For weak phones.</p>",
      [
        [mark("High") + "High", choose("High")],
        [mark("Eco") + "Eco", choose("Eco")],
        [mark("Lite") + "Lite", choose("Lite")],
        ["Back", pause],
      ],
    );
  }
  $("cash").onclick = walletPanel;
  modal.oncancel = (e) => {
    e.preventDefault();
    resume();
  };
  function press(k: string) {
    if (k == "escape") {
      paused ? resume() : pause();
      return;
    }
    if (paused) return;
    if (fallen > 0) {
      if (["w", "a", "s", "d", " ", "enter"].includes(k)) recovering = false;
      return;
    }
    if (waiting && ["w", "a", "s", "d", " "].includes(k))
      cancelApproach("Staying on foot");
    if (transfer) {
      if (k === "enter") {
        dismount();
        return;
      }
      if (k === "r") {
        reset();
        return;
      }
      if (transfer.phase === "walk" && ["w", "a", "s", "d", " "].includes(k))
        cancelApproach("Staying on foot");
      else if (!["g", "tab", "t", "m"].includes(k)) return;
    }
    if (k === "w" && ride && distance() <= reach() + 0.2) skipStop = target();
    if ("wasdvce".includes(k) || k === "enter") scenic = false;
    held.add(k);
    if (k === "j") journal();
    if (k === "p") directory();
    if (k === " " && !ride) foot.jump();
    if (k == "n") greet();
    if (k == "g") gridMenu();
    if (k === "l") westMenu();
    if (k == "tab") city();
    if (k === "enter") dismount();
    if (k == "e") interact();
    if (k == "v") switchVehicle();
    if (k == "r") reset();
    if (k == "t") changeLight();
    if (k == "c") {
      cam = (cam + 1) % 3;
      look = 0;
      msg(["Chase camera", "Wide camera", "First person"][cam]);
    }
    if (k == "m") {
      sound.toggle();
      refresh();
    }
    if (k == "h") {
      if (!sound.on) {
        sound.toggle();
        refresh();
      }
      sound.horn();
    }
  }
  const key = (k: string) =>
    ({ arrowup: "w", arrowdown: "s", arrowright: "d", arrowleft: "a" })[k] ?? k;
  onkeydown = (e) => {
    if (e.target instanceof HTMLInputElement && e.key !== "Escape") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    let k = e.code.startsWith("Key")
      ? e.code.slice(3).toLowerCase()
      : key(e.key.toLowerCase());
    if (k === "escape" || (!paused && ["tab", " ", "enter"].includes(k)))
      e.preventDefault();
    if (paused && k === "enter") return;
    if (!e.repeat) {
      if (k !== "m") unlock();
      press(k);
    }
  };
  onkeyup = (e) =>
    held.delete(
      e.code.startsWith("Key")
        ? e.code.slice(3).toLowerCase()
        : key(e.key.toLowerCase()),
    );
  onblur = () => {
    held.clear();
    if (!paused) pause();
  };
  function unlock() {
    const was = sound.on;
    sound.unlock();
    if (!was && sound.on) refresh();
  }
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!$("audio").contains(e.target as Node)) unlock();
    },
    { capture: true },
  );
  $("journal").onclick = journal;
  $("job").onclick = jobsPanel;
  $("radar").onclick = city;
  $("pause").onclick = pause;
  $("travelMode").onclick = () => press("enter");
  $("camera").onclick = () => press("c");
  $("audio").onclick = () => press("m");
  $("action").onclick = interact;
  for (let b of document.querySelectorAll<HTMLElement>("[data-key]")) {
    let k = b.dataset.key!;
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      // On a phone, hold brake to stay stopped. Press again to reverse.
      const control = k === "s" && ride && speed > 0.1 ? " " : k;
      press(control);
      b.onlostpointercapture = () => held.delete(control);
    };
  }
  let drag = false,
    dragId = -1,
    lastX = 0,
    lastY = 0;
  $("game").onpointerdown = (e) => {
    drag = true;
    dragId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    $("game").setPointerCapture(e.pointerId);
  };
  $("game").onpointermove = (e) => {
    if (drag && e.pointerId === dragId) {
      const dx = e.clientX - lastX,
        dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (ride || scenic) look -= dx * 0.006;
      else heading += dx * 0.006;
      tilt = T.MathUtils.clamp(tilt - dy * 0.004, -0.49, 0.69);
    }
  };
  $("game").onlostpointercapture = () => (drag = false);
  function tick(dt: number) {
    clock += dt;
    updateSignals(clock);
    if (!ride || drive.drift < 0.16 || Math.abs(drive.slip) < 0.09) skid(clock);
    if (Math.abs(speed) > 0.01 || (!ride && foot.velocity.lengthSq() > 0.01))
      scenic = false;
    if (clock > msgUntil) $("toast").textContent = "";
    if (step && !waypoint) {
      remaining -= dt;
      if (remaining <= 0) {
        fail();
        return;
      }
      if (job === 3 && clock >= nextHit) {
        nextHit = clock + 2.5;
        if (distance() < 3.8) {
          hp--;
          sound.react("hurt");
          impact = 0.13;
          sound.beep(65);
          if (!hp) {
            fail();
            return;
          }
        }
      }
    }
    carHit = Math.max(0, carHit - dt);
    if (waiting) {
      if (Math.hypot(foot.stickX, foot.stickZ) > 0.17)
        cancelApproach("Staying on foot");
    } else if (transfer) {
      if (
        transfer.phase === "walk" &&
        Math.hypot(foot.stickX, foot.stickZ) > 0.17
      )
        cancelApproach("Staying on foot");
      else updateTransfer(dt, transfer);
    } else if (fallen > 0) {
      fallen = Math.max(0, fallen - dt);
      if (Math.hypot(foot.stickX, foot.stickZ) > 0.17) recovering = false;
      player
        .lerpVectors(
          motor.position,
          landing,
          1 - Math.pow(Math.max(0, 1 - (fallDuration - fallen) / 0.68), 2),
        )
        .setY(0);
      impact = Math.max(0, impact - dt);
      if (!fallen) finishFall();
    } else if (!ride) {
      const people = peopleOnStreet();
      speed = foot.move(dt, heading, held, player, (x, z) => {
        if (!contains(boundary, x, z)) return true;
        const nextHeight = crossingLevel(x, z);
        if (!nextHeight && bridgeBase(x, z, 0, false)) return true;
        if (nextHeight < 2 && world.blocked(x, z)) return true;
        if (Math.abs(nextHeight - onBridge) > 0.32) return true;
        if (nextHeight > 2) return false;
        const contact = (p: V, r: number) =>
          Math.hypot(x - p.x, z - p.z) < r &&
          Math.hypot(x - p.x, z - p.z) <
            Math.hypot(player.x - p.x, player.z - p.z);
        return (
          (onBridge < 2.05 &&
            people.some((person) =>
              blockedMove(
                body(player, 0, pedestrian),
                body({ x, z }, 0, pedestrian),
                person,
              ),
            )) ||
          (broken.visible && contact(broken.position, 0.8)) ||
          [bikeRoot, sedan].some((v) => {
            const gap = vehicleGap(
              x,
              z,
              v.position,
              -v.rotation.y,
              v === sedan,
            );
            return (
              gap < 0.18 &&
              gap <
                vehicleGap(
                  player.x,
                  player.z,
                  v.position,
                  -v.rotation.y,
                  v === sedan,
                )
            );
          }) ||
          traffic.some(
            (o) =>
              o.car.visible &&
              blockedMove(
                body(player, 0, pedestrian),
                body({ x, z }, 0, pedestrian),
                parkedBody(o.car),
              ),
          )
        );
      });
      onBridge = crossingLevel(player.x, player.z);
    } else {
      const turn = +held.has("d") - +held.has("a"),
        gas =
          +(held.has("w") || (held.has("stunt") && !held.has("s"))) -
          +held.has("s");
      steer += (turn - steer) * (1 - Math.exp(-dt * 10));
      if (skipStop !== target() || distance() > 34) skipStop = undefined;
      if (!waypoint && gas > 0 && speed < 0.6 && distance() <= reach() + 0.2) {
        atStop += dt;
        if (atStop > 1.68) skipStop = target();
      } else atStop = 0;
      const spec = fleetActive()?.spec;
      let desired =
        held.has(" ") || exiting
          ? 0
          : gas *
            (gas > 0
              ? (spec?.maxSpeed ?? (inCar() ? 33 : 32))
              : spec?.saddle
                ? 2
                : 7);
      const assist =
        !exiting &&
        !skipStop &&
        ride &&
        !waypoint &&
        gas >= 0 &&
        speed >= 0 &&
        distance() < 31 &&
        Math.abs(
          Math.atan2(
            Math.sin(
              Math.atan2(target().x - player.x, player.z - target().z) -
                heading,
            ),
            Math.cos(
              Math.atan2(target().x - player.x, player.z - target().z) -
                heading,
            ),
          ),
        ) < 1.6;
      const slope =
        elevation(player.x + Math.sin(heading), player.z - Math.cos(heading)) -
        elevation(player.x, player.z);
      if (Math.abs(slope) > 0.15)
        desired = Math.min(desired, slope > 0 ? 7 : 12);
      if (assist)
        desired = Math.min(
          desired,
          Math.max(0, (distance() - (job === 3 ? 2 : 4.8)) * 1.46),
        );
      let acc = exiting
        ? 24
        : assist && speed > desired
          ? 26
          : ride
            ? held.has(" ")
              ? 23
              : gas * speed < 0
                ? 16
                : gas
                  ? spec?.poweredBike
                    ? spec.id === "scooter"
                      ? 6.3
                      : 8.4
                    : spec?.saddle
                      ? 2.7
                      : spec && spec.halfLength > 3
                        ? 4.8
                        : 9
                  : 5
            : 26;
      const trick =
        stuntHeld() &&
        !exiting &&
        !held.has("s") &&
        !held.has(" ") &&
        !assist &&
        (gas > 0 || stuntKind(currentSpec()) === "Drift")
          ? stuntKind(currentSpec())
          : "";
      const lastHeading = heading;
      const lastSpeed = speed;
      speed += T.MathUtils.clamp(desired - speed, -acc * dt, acc * dt);
      if (drive.drift && speed > 0 && gas >= 0 && !held.has(" "))
        speed = Math.max(0, speed - drive.drift * (1.8 + speed * 0.14) * dt);
      heading += ride
        ? drive.update(
            dt,
            speed,
            lastSpeed,
            steer,
            inCar() && !spec?.poweredBike,
            held.has(" "),
            spec?.halfLength,
            trick,
          )
        : steer * dt * 2.7;
      if (!drag && !scenic) look *= Math.exp(-dt * 4);
      impact = Math.max(0, impact - dt);
      let next = player
        .clone()
        .addScaledVector(
          new V(
            Math.sin(heading - drive.slip),
            0,
            -Math.cos(heading - drive.slip),
          ),
          speed * dt,
        );
      const from = body(player, lastHeading, sizeOf(motor)),
        to = body(next, heading, sizeOf(motor));
      const human =
        onBridge < 2.05 &&
        peopleOnStreet().find((o) => blockedMove(from, to, o));
      const hit =
        human ||
        [bikeRoot, sedan].some(
          (v) => v !== motor && blockedMove(from, to, parkedBody(v)),
        ) ||
        (broken.visible && blockedMove(from, to, parkedBodyBike())) ||
        traffic.some(
          (o) =>
            o.car !== motor &&
            o.car.visible &&
            Math.abs(pavement(player) + onBridge - o.car.position.y) < 2.05 &&
            blockedMove(from, to, parkedBody(o.car)),
        );
      const deck = flyoverHeight(
        next.x,
        next.z,
        onBridge,
        sizeOf(motor).halfWidth,
      );
      const rail = Math.abs(deck - onBridge) > 0.24;
      const wall = sweptHit(from, to, world.vehicleBlocked);
      if (hit || rail || wall) {
        if (human && Math.abs(speed) > 4.8) {
          const l = locals.find(
            (l) =>
              l.g.visible &&
              l.g.position.x === human.x &&
              l.g.position.z === human.z,
          );
          if (l && l.down <= clock) {
            l.struck = clock;
            l.down = clock + 7.5;
            const { x, z } = l.g.position,
              yaw = l.g.rotation.y;
            const dx = Math.cos(yaw),
              dz = -Math.sin(yaw);
            const side =
              Math.sign((x - player.x) * dx + (z - player.z) * dz) || 1;
            const clear = (s: number) =>
              [0.65, 1.45].every(
                (r) => !world.blocked(x + s * r * dx, z + s * r * dz, 0.25),
              );
            l.fallSide = !clear(side) && clear(-side) ? -side : side;
          }
        }
        heading = lastHeading;
        drive.contact();
        drive.travel -= speed * dt;
      }
      if (!contains(boundary, next.x, next.z)) {
        speed = 0;
        msg("Valley boundary");
        reset();
      } else if (hit || rail || wall) {
        if (Math.abs(speed) > 4) {
          impact = 0.18;
          sound.impact();
        }
        if (Math.abs(speed) > 8.2 && !onBridge) crash();
        else speed *= -0.18;
      } else {
        player.copy(next);
        onBridge = deck;
        if (drive.drift >= 0.16 && Math.abs(drive.slip) >= 0.09)
          skid(clock, to, pavement(next) + deck);
      }
      if (exiting && Math.abs(speed) < 0.5 && fallen <= 0) dismount();
    }
    moveTraffic(dt);
    if (!ride) impact = Math.max(0, impact - dt);
    for (let l of locals) {
      const dist = groundDistance(l.g.position, player);
      if (!l.g.visible || l.down > clock) continue;
      if ((ride || dist > 4.1) && l.greeted < clock)
        l.phase += dt * (l.placed ? 0.65 : 0.41);
      if (dist > 9) continue;
      if (ride && Math.abs(speed) > 4 && dist < 4 && clock > chatUntil) {
        speaker = l;
        chatUntil = clock + 2.8;
        sound.say("careful");
        $("speech").textContent = "बिस्तारै दाइ! Slow down, dai!";
      }
      l.dodge = T.MathUtils.damp(
        l.dodge,
        ride && dist < 3.4
          ? (l.index % 2 ? 1 : -1) * 1.25
          : !ride && dist < 1.12
            ? Math.sign(l.profile.x) * (0.96 - dist) * 0.68
            : 0,
        5,
        dt,
      );
      if (ride && dist < 1.6 && speed > 1)
        speed = Math.max(0.5, speed - 36 * dt);
    }
    // Keep the guide moving in simulation time when the GPU drops
    // frames. Use the same short collision-checked steps as the crowd.
    if (guide && clock - guide.lastPoseTime >= 0.1) positionResidents([guide]);
    const obstacles = roadObstacles();
    animals.update(
      clock,
      player,
      ride,
      (x, z) =>
        world.blocked(x, z, 0.24) ||
        obstacles.some(
          (v) =>
            clearance(
              body({ x, z }, 0, { halfLength: 0.58, halfWidth: 0.58 }),
              v,
            ) < 0.1,
        ),
      pavement,
      ride &&
        !onBridge &&
        currentSpec().saddle &&
        currentSpec().id !== "ricksha"
        ? Math.abs(speed)
        : 0,
      !ride && foot.vertical > 0 && foot.height > 0.05,
    );
    if (transfer || waiting) return;
    if (hike) hikeProgress();
    else if (waypoint && waypoint !== roam && distance() < 8) interact();
  }
  let crowdTime = 0;
  let lastDial = -1,
    nextMap = 0;
  function positionResidents(people: Local[]) {
    const obstacles = roadObstacles();
    if (!ride && onBridge < 2.05)
      obstacles.push(body(player, foot.facing, pedestrian));
    const inMarket = player.distanceTo(local(0, -55)) < 160;
    if (guide && (groundDistance(player, bhatti) > 42 || guide.down > clock))
      guide = undefined;
    for (const l of people) {
      if (!waypoint && l.index === missionRole()) {
        l.g.visible = false;
        continue;
      }
      if (inMarket) {
        l.home.copy(l.origin);
        l.angle = angle;
        l.placed = true;
      } else if (l.placed || l.home.distanceTo(player) > 155) {
        let a = l.index * 2.4,
          r = 48 + ((l.index * 13) % 56);
        let { p, link } = map.near(
          player.clone().add(new V(Math.sin(a) * r, 0, Math.cos(a) * r)),
        );
        l.angle = link.angle;
        l.home = p.addScaledVector(
          new V(Math.cos(l.angle), 0, Math.sin(l.angle)),
          (link.w / 2 + 0.54) * (l.index % 2 ? -1 : 1),
        );
        l.placed = false;
      }
      const dt = Math.min(0.15, clock - l.lastPoseTime);
      l.lastPoseTime = clock;
      const previous = l.g.visible ? l.g.position.clone() : undefined;
      l.g.visible = l.home.distanceTo(player) < (low ? 54 : 86);
      if (!l.g.visible) continue;
      l.detail?.(l.home.distanceTo(player) > (low ? 17 : 26));
      const phase = l.phase;
      const range = l.placed ? 1.05 : 3;
      const move = Math.sin(phase) * range;
      const leading = l === guide;
      const wanted = l.home.clone();
      wanted.z += move * Math.cos(l.angle) + Math.sin(l.angle) * l.dodge;
      wanted.x += -move * Math.sin(l.angle) + Math.cos(l.angle) * l.dodge;
      if (leading) wanted.copy(bhatti);
      // Do not snap through a parked bus when a patrol reverses. Resume
      // from the last clear footfall and catch up at a walking pace.
      const current =
        previous && groundDistance(previous, l.home) < (l.index === 11 ? 13 : 6)
          ? previous
          : undefined;
      if (leading && !current) wanted.copy(l.home);
      if (current) {
        const gap = groundDistance(current, wanted);
        const limit = l.down > clock ? 0 : 1.65 * dt;
        if (gap > limit) wanted.lerp(current, 1 - limit / gap);
      }
      const canStand = (p: V) =>
        !world.blocked(p.x, p.z, 0.2) &&
        !obstacles.some((v) => clearance(body(p, 0, pedestrian), v) < 0.1);
      const walking = (l.down > clock && !!current) || canStand(wanted);
      const footfall = walking
        ? wanted
        : current && canStand(current)
          ? current
          : !current && canStand(l.home)
            ? l.home
            : undefined;
      if (!footfall) {
        l.g.visible = false;
        continue;
      }
      l.g.position.copy(footfall);
      const floor = pavement(footfall) + (l.placed ? 0 : 0.02);
      l.g.position.y = floor;
      const facing = !ride && groundDistance(l.g.position, player) < 4.1;
      const onWalk =
        l.index === 11 &&
        current &&
        walking &&
        groundDistance(current, footfall) > 0.0001 &&
        (leading || groundDistance(l.home, current) > 1.1);
      const stopped =
        !onWalk && (facing || clock < l.greeted || l.down > clock);
      // Turn through the end of each patrol while slowing down. Reversing
      // travel must never reverse the animation or move a planted foot.
      const yaw = onWalk
        ? Math.atan2(current.x - footfall.x, current.z - footfall.z)
        : stopped
          ? Math.atan2(l.g.position.x - player.x, l.g.position.z - player.z)
          : -l.angle +
            pi * T.MathUtils.smoothstep(Math.cos(phase), -0.14, 0.14);
      if (l.down <= clock)
        l.g.rotation.y = current
          ? turn(l.g.rotation.y, yaw, 1 - Math.exp(-18 * dt))
          : yaw;
      express(
        l.g,
        clock,
        speaker === l && chatUntil > clock ? sound.speechLevel() : 0,
        facing ? 0.48 : 0.1,
      );
      const travel =
        current && walking && !stopped ? groundDistance(current, footfall) : 0;
      if (dt > 0) {
        const maximum = l.g.userData.model === "student" ? 0.68 : 0.88;
        const weight = Math.min(maximum, Math.sqrt(travel / dt / 1.9));
        l.pace = T.MathUtils.damp(
          l.pace,
          weight * (l.g.userData.longDress ? 0.55 : 1),
          18,
          dt,
        );
        const metres = Math.max(0.32, l.g.scale.y * cycleLength(l.pace, 0));
        l.stridePhase += 2 * pi * Math.min(travel / metres, dt * 1.84);
      }
      const fall = l.down > clock;
      const pace =
        l.pace *
        (fall ? 1 - T.MathUtils.smoothstep(clock - l.struck, 0, 0.24) : 1);
      l.g.position.y += gait(l, l.stridePhase, pace, 0) * l.g.scale.y;
      l.torso.rotation.set(
        -0.043 * pace,
        Math.cos(l.stridePhase) * 0.105 * pace,
        0.027 * Math.sin(l.stridePhase) * pace,
      );
      l.g.rotation.order = "YXZ";
      l.g.rotation.z = 0;
      if (fall) pedestrianFall(l, clock - l.struck, l.down - clock, l.fallSide);
      contactShadow(l.g, floor, true);
      if (clock < l.greeted && !fall) {
        l.g.rotation.y = Math.atan2(
          l.g.position.x - player.x,
          l.g.position.z - player.z,
        );
        if (l.g.userData.fixedArms)
          l.torso.rotation.x = -0.09 * Math.sin(clock * 5);
        else l.limbs[0].rotation.x = 2.48 + 0.25 * Math.sin(clock * 8);
      }
    }
  }
  function render() {
    const level = pavement(player) + onBridge;
    const baseHeight = level + (ride ? 0 : foot.height);
    visitor.g.rotation.y = Math.atan2(
      visitor.g.position.x - player.x,
      visitor.g.position.z - player.z,
    );
    carrying.visible =
      !waypoint && job === 5 && step === 2 && !ride && cam !== 2;
    for (let animate of animateMarket) animate(clock, player);
    bag.visible =
      !!step &&
      !waypoint &&
      (job === 0 || job === 4) &&
      ride &&
      !inCar() &&
      cam !== 2;
    walker.g.visible = (!ride || inCar()) && cam !== 2;
    const seatMotion = transfer?.phase === "seat" ? transfer : undefined;
    door(seatMotion?.side ?? 1, seatMotion ? doorMotion(seatMotion) : 0);
    rider.visible = ride && !inCar() && cam !== 2;
    sedan.visible = !ride || motor !== sedan || cam !== 2;
    if (fleetActive()) motor.visible = !ride || cam !== 2;
    passenger.visible =
      ride && !inCar() && job === 1 && step === 1 && !waypoint;
    if (ride) {
      motor.position.copy(player);
      motor.position.y = level;
      const steering =
        (steer * (inCar() ? 0.34 : 0.15)) / (1 + Math.abs(speed) * 0.026);
      activeVehicle().update(
        drive.travel,
        steering,
        held.has(" ") || held.has("s") || exiting,
      );
      if (!inCar()) {
        rider.rotation.x = drive.pitch * 0.65 - drive.lift * 0.18;
        rider.position.y =
          (vehicles.bullet ? 0.032 : 0) +
          Math.sin(drive.travel * 2.8) *
            0.009 *
            Math.min(1, Math.abs(speed) * 0.1);
      }
      motor.rotation.order = "YXZ";
      motor.rotation.x =
        drive.pitch * 0.35 +
        (onBridge
          ? Math.atan(
              flyoverHeight(
                player.x + Math.sin(heading),
                player.z - Math.cos(heading),
                onBridge,
              ) - onBridge,
            )
          : 0) +
        Math.atan(
          (elevation(
            player.x + Math.sin(heading),
            player.z - Math.cos(heading),
          ) -
            elevation(
              player.x - Math.sin(heading),
              player.z + Math.cos(heading),
            )) *
            0.5,
        );
      motor.rotation.y = -heading;
      motor.rotation.z = drive.lean + Math.sin(17 * carHit) * carHit * 0.19;
      if (drive.lift) {
        // Preserve the rear hub in world space, including on a slope. The rider
        // and equipment share the chassis transform, the ground shadow does not.
        const hub = activeVehicle().root.children.find((o) =>
          o.name.startsWith("Rear"),
        )?.position;
        const pivot = new V(0, hub?.y ?? 0.34, hub?.z ?? 0.71);
        motor.position.add(pivot.clone().applyQuaternion(motor.quaternion));
        motor.rotation.x += drive.lift;
        motor.position.sub(pivot.applyQuaternion(motor.quaternion));
      }
      if (currentSpec().saddle) contactShadow(motor, level);
      if (inCar() && cam !== 2) {
        // The same rig stays at the wheel after the door closes.
        driving(
          walker,
          motor,
          fleetActive()?.spec,
          seatSide,
          false,
          drive.travel,
          steering,
        );
      }
    } else {
      walker.g.position.copy(player);
      walker.g.rotation.set(0, -foot.facing, 0);
      if (tools.visible && step === 2) {
        tools.position
          .copy(player)
          .add(
            new V(
              0.37 * Math.cos(foot.facing),
              baseHeight + 0.33,
              0.37 * Math.sin(foot.facing),
            ),
          );
        tools.rotation.y = -foot.facing + pi / 2;
      }
      walker.g.position.y = baseHeight + stride(walker, foot, clock);
      express(walker.g, clock, 0, 0.1, Math.sin(heading - foot.facing) * 0.36);
      if (speed > 0.6) petUntil = 0;
      if (petUntil > clock) {
        const lean = Math.sin((pi * (petUntil - clock)) / 1.5);
        walker.g.position.y -= lean * 0.115;
        walker.torso.rotation.x -= lean * 0.85;

        walker.limbs[2].rotation.x +=
          lean * (1.06 + 0.11 * Math.sin(clock * 17));
        walker.limbs[1].rotation.x += 0.47 * lean;
        walker.limbs[3].rotation.x += 0.47 * lean;
        walker.joints[1].rotation.x -= lean;
        walker.joints[3].rotation.x -= lean;
      }
      if (tools.visible && step === 2) walker.limbs[2].rotation.x = 0.08;
      if (carrying.visible) {
        walker.limbs[2].rotation.x = 0.08;
        carrying.position
          .copy(player)
          .add(
            new V(
              0.42 * Math.cos(foot.facing),
              baseHeight + 0.32,
              0.42 * Math.sin(foot.facing),
            ),
          );
        carrying.rotation.y = -foot.facing + pi / 2;
      }
      if (!waypoint && job === 3 && step) {
        const jab =
          Math.sin(pi * Math.min(1, Math.max(0, (punch - clock) / 0.53))) ** 3;
        walker.torso.rotation.y -= 0.48 * jab;
        walker.limbs[0].rotation.x = 0.52 + 1.07 * jab;
        walker.joints[0].rotation.x = 1.8 * (1 - jab);
        walker.limbs[2].rotation.x = 0.48;
        walker.joints[2].rotation.x = 1.81;
      }
    }
    const downSide = dropped.get(motor);
    if (downSide && !ride) {
      const lifting = transfer?.phase === "lift";
      const roll = fallen
        ? T.MathUtils.smoothstep(fallDuration - fallen, 0, 0.41)
        : lifting
          ? 1 - T.MathUtils.smoothstep(transfer!.progress, 0.29, 0.82)
          : 1;
      const ground = pavement(motor.position);
      motor.rotation.z = -downSide * roll * 1.315;
      motor.position.y = ground + Math.abs(Math.sin(motor.rotation.z)) * 0.158;
      contactShadow(motor, ground, false, downSide * roll * 0.43);
      if (lifting) liftBike(walker, transfer!, motor.rotation.z, level);
    }
    if (fallen) recoverPose(walker, fallen, crashSide, heading);
    if (seatMotion)
      poseTransfer(walker, seatMotion, false, vehicles.bullet, level);
    animals.offer(clock, walker, !ride && !fallen && !transfer);
    const footShadow = contacts.get(walker.g)!;
    footShadow.visible = !ride && !seatMotion;
    if (footShadow.visible) contactShadow(walker.g, level, true);
    // The helmet belongs to the parked vehicle, never to the driver's
    // temporary control of a traffic vehicle or to the character skin.
    const wearer =
      recovering || fallen
        ? walker.g
        : ride
          ? rider.visible
            ? rider
            : walker.g
          : seatMotion?.helmet
            ? walker.g
            : undefined;
    for (const [v, gear] of [
      [bikeRoot, bikeGear],
      [scooterSlot.car, scooterSlot.gear],
    ] as const) {
      if (!gear) continue;
      if (v === motor)
        gear.update(wearer, walker, recovering ? undefined : seatMotion);
      else gear.park();
    }
    renderTraffic();
    positionResidents(locals);
    npc.g.rotation.y = Math.atan2(
      npc.g.position.x - player.x,
      npc.g.position.z - player.z,
    );
    express(npc.g, clock);
    express(visitor.g, clock);
    if (job === 3 && step) {
      const hit = 1 - T.MathUtils.smoothstep(nextHit - clock, 0, 0.51);
      npc.limbs[0].rotation.x = 0.6 + 0.98 * hit;
      npc.joints[0].rotation.x = 1.76 * (1 - hit);
      npc.limbs[2].rotation.x = 0.54;
      npc.joints[2].rotation.x = 1.8;
      npc.g.rotation.x = punch > clock ? 0.34 : 0;
    } else {
      npc.limbs[0].rotation.x = npc.limbs[2].rotation.x = 0;
      npc.joints[0].rotation.x = npc.joints[2].rotation.x = 0.15;
      npc.g.rotation.x = 0;
    }
    const fallView = fallen
      ? T.MathUtils.smoothstep(fallDuration - fallen, 0, 0.52) *
        T.MathUtils.smoothstep(fallen, 0, 1.13)
      : 0;
    const petView =
      petUntil > clock && !ride && cam !== 2
        ? Math.sin((pi * (petUntil - clock)) / 1.5)
        : 0;
    // Ease in toward the boarding side, then return to the chase view.
    const p = seatMotion?.progress ?? 0;
    const blend =
      T.MathUtils.smoothstep(p, 0.005, 0.365) *
      (1 - T.MathUtils.smoothstep(p, 0.694, 1));
    const vehicleView = T.MathUtils.smoothstep(p, 0.72, 1);
    const cabin = fleetActive()?.spec;
    const extra = cabin ? Math.max(0, cabin.halfLength - 2.1) : 0;
    const high = cabin ? Math.max(0, cabin.height - 1.62) : 0;
    const chase = (cabin?.saddle ? 5 : 7) + extra * 1.46;
    const a =
        heading +
        look -
        (seatMotion?.side ?? 0) * blend * 0.97 +
        petAngle * petView +
        (ride && cam !== 2
          ? -drive.yaw * 0.105 - drive.drift * drive.slip * 0.7
          : 0),
      d =
        cam === 2
          ? -0.32
          : (T.MathUtils.lerp(
              (cam
                ? 9.7 + extra
                : ride && inCar()
                  ? chase
                  : ride
                    ? 4.92
                    : 5.85) * (ride ? 1 : 0.82 - petView * 0.32),
              cam ? 9.7 + extra : inCar() ? chase : 4.92,
              vehicleView,
            ) -
              (cam ? 0 : blend * 0.86)) *
            (camera.aspect < 1 ? 1.25 : 1);
    let back = new V(-Math.sin(a), 0, Math.cos(a)),
      range = d;
    for (let i = 1; i <= d + 0.4; i += 0.4)
      if (world.blocked(player.x + back.x * i, player.z + back.z * i)) {
        range = i - 0.54;
        break;
      }
    camera.position.copy(player).addScaledVector(back, range);
    const fov =
      (camera.aspect < 1 ? 71 : 58) +
      (selectedSite && !ride && cam === 0 ? 10 : 0) +
      Math.min(Math.abs(speed) * 0.27, 9);
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.position.y =
      (cam === 2
        ? 1.78
        : cam
          ? 4.8
          : ride && inCar()
            ? 3.21
            : ride
              ? 2.46
              : T.MathUtils.lerp(
                  2.87 - petView * 1.18,
                  inCar() ? 3.21 : 2.46,
                  vehicleView,
                ) -
                blend * 0.51) +
      impact * Math.sin(clock * 70);
    camera.lookAt(
      player
        .clone()
        .addScaledVector(
          back,
          -(cam === 2 ? 10 : cam ? 9 : 7 - 5.82 * blend - 5.8 * fallView),
        )
        .setY(
          cam === 2
            ? 1.29
            : cam
              ? 0.58
              : 0.88 -
                petView * 2.13 -
                fallView * 0.36 +
                0.92 *
                  Math.max(
                    0,
                    1 -
                      Math.abs(
                        Math.hypot(player.x - 2551, player.z + 1759) - 19,
                      ) /
                        18,
                  ),
        ),
    );
    if (cabin && (ride || seatMotion)) {
      const rise = high * (ride ? 1 : Math.max(vehicleView, blend * 0.58));
      camera.position.y += rise * 1.42;
      camera.rotateX(-rise * 0.026);
    }
    camera.position.y += baseHeight;
    camera.position.y = Math.max(
      camera.position.y,
      elevation(camera.position.x, camera.position.z) + 1.1,
    );
    if (ride && drive.lift) {
      camera.position.y += drive.lift * (cam === 2 ? 0.76 : 0.36);
      camera.rotateX(drive.lift * (cam === 2 ? 0.35 : 0.055));
    }
    camera.rotateX(tilt);
    if (ride && !inCar() && cam !== 2) camera.rotateZ(-drive.lean * 0.09);
    if (scenic && arrival) {
      const [, x, z, r, type] = arrival;
      const view = scenicViews[type],
        h = view?.height ?? 23;
      const dist = (r + h * 0.88) * (camera.aspect < 1 ? 1.65 : 1.06);
      const yaw =
        (type === "campus"
          ? Math.atan2(player.x - x, player.z - z) + 0.28
          : (view?.yaw ?? 0.45)) + look;
      const rise =
        type === "campus" ? h * 0.9 + r * 0.35 : h * (view?.rise ?? 0.86);
      const base = elevation(x, z);
      camera.position.set(
        x + Math.sin(yaw) * dist,
        base + rise + h * tilt * 0.52,
        z + Math.cos(yaw) * dist,
      );
      camera.lookAt(x, base + h * (view?.target ?? 0.36), z);
    }
    if (import.meta.env.DEV && aerial) {
      camera.position.set(player.x, baseHeight + aerial, player.z + aerial / 3);
      camera.lookAt(player.x, baseHeight, player.z);
    }
    sky(player, heading, period, ride, quality === "Lite");
    world.decorate(player, quality);
    const since = Math.max(0, clock - crowdTime);
    crowdTime = clock;
    const hazards = traffic
      .filter((o) => o.car.visible)
      .flatMap(({ car, spec }) => {
        // Long vehicles are covered by three circles along their length.
        const s = Math.sin(car.rotation.y) * spec.halfLength * 0.66,
          c = Math.cos(car.rotation.y) * spec.halfLength * 0.66;
        return [-1, 0, 1].map((k) => ({
          x: car.position.x + k * s,
          z: car.position.z + k * c,
          r: spec.halfWidth + 0.9,
        }));
      });
    hazards.push(
      { x: player.x, z: player.z, r: ride ? 2.1 : 0.85 },
      { x: bikeRoot.position.x, z: bikeRoot.position.z, r: 1.3 },
      { x: sedan.position.x, z: sedan.position.z, r: 2.2 },
    );
    crowd.update(
      since,
      player,
      quality,
      world.loaded,
      hazards,
      (x, z) => world.blocked(x, z),
      false,
    );
    renderer.render(scene, camera);
    $("speech").hidden = true;
    if (speaker && chatUntil > clock && speaker.g.visible) {
      const pos = speaker.g.position
        .clone()
        .add(new V(0, 2.35, 0))
        .project(camera);
      if (pos.z < 1 && pos.z > 0 && Math.abs(pos.x) < 1) {
        $("speech").hidden = false;
        $("speech").style.left =
          T.MathUtils.clamp(50 + pos.x * 50, 24, 76) + "%";
        $("speech").style.top =
          T.MathUtils.clamp(50 - pos.y * 50, 32, 74) + "%";
      } else {
        $("speech").hidden = false;
        $("speech").style.left = "50%";
        $("speech").style.top = "32%";
      }
    }
    sound.engine(
      Math.abs(speed),
      ride &&
        (!fleetActive()?.spec.saddle || !!fleetActive()?.spec.poweredBike),
      inCar() && !fleetActive()?.spec.poweredBike,
      held.has(" "),
    );
    const meter = $("stuntMeter");
    const move = ride && !exiting && stuntKind(currentSpec());
    meter.hidden = !move || (!drive.distance && !stuntHeld());
    if (!meter.hidden) {
      const label = drive.distance
        ? move + "  " + Math.floor(drive.distance) + " m"
        : move === "Wheelie"
          ? "Accelerate · 15 km/h"
          : "Steer · 20 km/h";
      if (meter.textContent !== label) meter.textContent = label;
    }
    if (!ride) $("energy").style.width = foot.energy + "%";
    let j = jobs[job],
      dist = distance();
    let projected = target()
      .clone()
      .setY(pavement(target()) + 1.3)
      .project(camera);
    let off = projected.z > 1 || Math.abs(projected.x) > 0.92;
    $("pin").style.left =
      (off
        ? Math.sin(
            Math.atan2(target().x - player.x, player.z - target().z) - a,
          ) > 0
          ? 91
          : 9
        : 50 + projected.x * 50) + "%";
    $("pin").style.top =
      (off ? 57 : Math.min(70, Math.max(39, 50 - projected.y * 50))) + "%";
    $("pin").hidden = waypoint === roam || dist < (hike ? 3 : reach());
    $("distance").textContent =
      dist < 1000 ? Math.round(dist) + " m" : (dist / 1000).toFixed(1) + " km";
    labelNearby(
      player,
      camera,
      scenic || !$("speech").hidden || !!transfer,
      $("pin").hidden
        ? -1000
        : (parseFloat($("pin").style.left) * innerWidth) / 100,
      (parseFloat($("pin").style.top) * innerHeight) / 100,
    );
    if (hike?.stairs) {
      const progress = T.MathUtils.clamp((-2801.4 - player.x) / 90, 0, 1);
      $("task").textContent =
        Math.floor(progress * 365) +
        " / 365 steps · " +
        Math.floor(36 * progress) +
        " m up";
      $("ascent").style.transform = "scaleX(" + progress + ")";
    } else
      $("task").textContent = hike
        ? hike.name + " · " + hike.index + "/" + (hike.points.length - 1)
        : waypoint === roam
          ? ride
            ? "Explore Kathmandu"
            : "Explore on foot · J for heritage"
          : waypoint
            ? westIndex >= 0
              ? westIndex +
                1 +
                "/" +
                westStops.length +
                " · " +
                westStops[westIndex][0]
              : "Reach the marker"
            : job === 3 && step
              ? "Hits " +
                hits +
                "/3 · HP " +
                hp +
                " · " +
                Math.ceil(remaining) +
                "s"
              : j.steps[step] +
                (step ? " · " + Math.ceil(remaining) + "s" : "");
    $("travelMode").hidden = $("vehicleButton").hidden = onBridge > 0;
    const closest = !ride && !onBridge && nearestVehicle();
    const mode =
      transfer?.phase === "lift"
        ? "Lifting bike…"
        : fallen
          ? "Getting up"
          : waiting
            ? "Cancel stop"
            : transfer
              ? transfer.phase === "walk"
                ? "Cancel walk"
                : transfer.exchange
                  ? transfer.leaving
                    ? "Driver returning…"
                    : "Taking over…"
                  : transfer.leaving
                    ? transfer.car
                      ? "Getting out…"
                      : "Getting off…"
                    : transfer.car
                      ? "Getting in…"
                      : "Mounting…"
              : ride
                ? exiting
                  ? "Braking…"
                  : "Walk"
                : hike
                  ? "Hiking"
                  : closest === bikeRoot
                    ? "Ride bike"
                    : closest === sedan
                      ? "Drive " + carName
                      : closest
                        ? (fleetVehicle(closest)?.flow.taken
                            ? "Drive "
                            : "Take ") +
                          (fleetVehicle(closest)?.spec.name ?? "vehicle")
                        : "Call bike";
    if ($("modeName").textContent !== mode) {
      $("modeName").textContent = mode;
      $("vehicleButton").setAttribute("aria-label", mode);
    }
    const dog = availableDog(),
      person = nearestPerson();
    $("action").textContent =
      scenic || transfer
        ? ""
        : fallenPerson()
          ? "E · Help up"
          : !waypoint && dist < reach()
            ? "E · " +
              ((job === 3 || job >= 5) && ride ? "Get off" : j.actions[step])
            : !ride && animals.nearbyMonkey(player)
              ? "E · Give fruit"
              : nearStudents()
                ? "E · School students"
                : !ride && besideWheels(player)
                  ? "E · Turn prayer wheels"
                  : dog
                    ? "E · " + dog.name
                    : !ride && nearbySite()
                      ? "E · Inspect landmark"
                      : (nearVendor() ?? -1) >= 0
                        ? "E · Order food"
                        : !ride && nearStop(player)
                          ? "E · Bus destinations"
                          : person
                            ? "E · " + person.profile.name
                            : "";
    let v = Math.round(Math.abs(speed) * 3.6);
    $("speed").hidden = scenic || !ride;
    if (arrival && waypoint === roam) {
      $("title").textContent = scenic ? arrival[0] : "Free Ride";
      if (scenic) $("task").textContent = "Move to explore · Drag to orbit";
    }
    $("value").textContent = String(v);
    $("gear").textContent =
      v < 1 ? "N" : speed < 0 ? "R" : String(Math.ceil(v / 22));
    if (ride && lastDial !== v) {
      speedometer(canvas("dial"), v);
      lastDial = v;
    }
    if (clock >= nextMap || locationTime < 0) {
      $("tileLabel").textContent = districtAt(player.x, player.z)?.id ?? "";
      nextMap = clock + (low ? 0.1 : 0.05);
      map.draw(
        canvas("mini"),
        player,
        a,
        target(),
        false,
        ride ? undefined : motor.position,
        waypoint !== roam,
        hike?.points.slice(hike.index),
        !ride,
      );
    }
    if (clock > locationTime) {
      const line = waypoint === roam || hike ? [] : map.routes.line;
      let turnText = "";
      for (let i = 1; i < line.length; i++) {
        const prev = line[i - 2] ?? player,
          node = line[i - 1],
          after = line[i];
        const d = player.distanceTo(node);
        if (d > 140) break;
        if (d < 5 || node.distanceTo(after) < 2) continue;
        const yaw =
          Math.atan2(after.x - node.x, node.z - after.z) -
          Math.atan2(node.x - prev.x, prev.z - node.z);
        const diff = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        if (Math.abs(diff) > 0.52 && Math.abs(diff) < 2.8) {
          turnText =
            (diff > 0 ? "↱ Right" : "↰ Left") + " in " + Math.round(d) + " m";
          break;
        }
      }
      if (ride && waypoint && waypoint !== roam && !line.length && !hike)
        turnText = "No road route · Enter to walk";
      $("cue").textContent = dist > 15 ? turnText : "";

      locationTime = clock + 0.6;
      let { p } = map.near(player, true);
      $("roadName").textContent =
        p.distanceTo(player) < 28 ? "Ring Road" : "Kathmandu Valley";
      const nearest = places.reduce((a, b) =>
        Math.hypot(player.x - a[1], player.z - a[2]) <
        Math.hypot(player.x - b[1], player.z - b[2])
          ? a
          : b,
      );
      const district = districtAt(player.x, player.z);
      $("place").textContent =
        district &&
        Math.hypot(player.x - nearest[1], player.z - nearest[2]) > 95
          ? district.name
          : nearest[0];
    }
  }
  refresh();
  const manual = import.meta.env.DEV && location.search.includes("test");
  let aerial = 0;
  // Distance to the first wall along a heading, up to 24 metres.
  function clearAhead(a: number) {
    for (let d = 1; d < 24; d++)
      if (
        world.blocked(
          player.x + Math.sin(a) * d,
          player.z - Math.cos(a) * d,
          0.3,
        )
      )
        return d;
    return 24;
  }
  let bootArea = true,
    waitingSince = performance.now();
  let last = performance.now(),
    debt = 0,
    frames = 0,
    slow = 0;
  function frame(t: number) {
    requestAnimationFrame(frame);
    fpsFrames++;
    if (t - fpsSince > 500) {
      $("fps").hidden = !showFps;
      $("fps").textContent =
        Math.round((fpsFrames * 1000) / (t - fpsSince)) +
        " FPS · " +
        quality +
        " · " +
        renderer.info.render.calls +
        " draws";
      fpsSince = t;
      fpsFrames = 0;
    }
    let dt = Math.min(0.12, (t - last) / 1000);
    last = t;
    if (paused) {
      if (speakView && !manual && t - lastPose > 65) {
        lastPose = t;
        speakView(t / 1000);
      }
      return;
    }
    if (
      autoQuality &&
      quality === "Eco" &&
      frames > 60 &&
      frames < 210 &&
      ecoRatio === 1
    ) {
      if (dt > 0.043) slow++;
      if (slow > 56) {
        ecoRatio = 0.78;
        resize();
        slow = 0;
      }
    }
    if (autoQuality && !low && frames > 30 && frames < 200) {
      if (dt > 0.04) slow++;
      if (slow > 60) {
        slow = 0;
        setTier("Eco");
      }
    }
    world.update(player, low, quality === "Lite");
    const streamed = world.tick();
    // Traffic near the outer edge may have entered a newly loaded block.
    if (streamed)
      for (const o of traffic) {
        if (
          o.car.visible &&
          motor !== o.car &&
          !o.reaction &&
          world.vehicleBlocked(parkedBody(o.car))
        ) {
          if (waiting === o) waiting = undefined;
          resetCar(o);
        }
      }
    const loading = [...world.want].some(
      ([k, near]) => near && !world.loaded.get(k)?.full,
    );
    if (
      (frames === 0 || bootArea) &&
      loading &&
      performance.now() - waitingSince < 7000
    )
      return;
    if (
      bootArea &&
      arrival &&
      arrival[4] !== "campus" &&
      arrival[4] !== "stupa" &&
      arrival[4] !== "park" &&
      arrival[4] !== "boudha"
    ) {
      const site = arrival;
      const [, x, z, r] = site;
      // Check clearance against the loaded footprints, including the approach to the monument.
      let score = -1;
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 48; i++) {
          const a = (i * pi) / 24 + (site[4] === "five" ? -0.3474 : 0),
            dx = Math.sin(a),
            dz = Math.cos(a),
            d = r * 1.21 + 7 + j * 4;
          const px = x + dx * d,
            pz = z + dz * d;
          if (world.blocked(px, pz)) continue;
          let clear = 0;
          for (let t = -1; t <= 6; t++) {
            if (
              [-1, 0, 1].some((u) =>
                world.blocked(px - dx * t + dz * u, pz - dz * t - dx * u),
              )
            )
              break;
            clear++;
          }
          let rank = clear * 10 - j - Math.min(i, 48 - i) * 0.08;
          if (rank > score) {
            score = rank;
            player.set(px, 0, pz);
            heading = -a;
          }
        }
      motor.position.copy(player);
      motor.rotation.y = -heading;
      locationTime = -1;

      foot.reset(heading);
    }
    if (bootArea && !loading) {
      // A fast travel point can overlap a building in a newly streamed tile.
      for (const origin of ride ? [player] : [player, motor.position]) {
        const vehicle = ride || origin !== player ? motor : undefined;
        if (
          !(vehicle
            ? world.vehicleBlocked(body(origin, heading, sizeOf(motor)))
            : world.blocked(origin.x, origin.z, 0.3))
        )
          continue;
        for (let radius = 0.75; radius <= 24; radius += 0.75) {
          const free = nearbyGround(origin, heading, radius, vehicle);
          if (
            free &&
            (origin === player ||
              clearance(
                body(player, heading, pedestrian),
                body(free, heading, sizeOf(motor)),
              ) > 0.5)
          ) {
            origin.copy(free);
            origin.y = origin === player ? 0 : pavement(origin);
            break;
          }
        }
      }
    }
    // Real road widths arrive with the map tiles. Settle the bike again.
    if (bootArea && !loading && !ride && motor === bikeRoot) {
      const kerb = kerbside(player, heading);
      if (
        kerb &&
        !world.vehicleBlocked(body(kerb.spot, kerb.yaw, sizeOf(motor)))
      ) {
        motor.position.copy(kerb.spot);
        motor.position.y = pavement(kerb.spot);
        motor.rotation.set(gradeAt(kerb.spot, kerb.yaw), -kerb.yaw, 0, "YXZ");
      }
    }
    // Arriving nose to a wall is no view. Turn to the nearest open side.
    if (bootArea && !loading && openView && !ride && clearAhead(heading) < 7) {
      let best = clearAhead(heading),
        turnTo = 0;
      for (let i = 1; i <= 8; i++)
        for (const side of [1, -1]) {
          const turn = (side * i * pi) / 8;
          const room = clearAhead(heading + turn) - i * 0.7;
          if (room > best + 2) {
            best = room;
            turnTo = turn;
          }
        }
      heading += turnTo;
      foot.reset(heading);
    }
    bootArea = false;
    if (!manual) debt += dt;
    while (debt >= 1 / 60 && !paused) {
      tick(1 / 60);
      debt -= 1 / 60;
    }
    if (!world.loaded.size && world.want.size) return;
    if (manual && frames > 0) return;
    render();
    if (frames++ === 0) $("loading").hidden = true;
  }
  if (import.meta.env.DEV)
    Object.assign(window, {
      gameMap: map,
      testLocation: (x: number, z: number, yaw = 0, ride = false) => {
        if (!manual) return;
        motor = bikeRoot;
        select(0);
        waypoint = roam;
        warp(new V(x, 0, z), yaw, !ride);
      },
      // Overhead camera for placement checks. Zero returns to the player.
      testAerial: (height: number) => (aerial = height),
      streamFrame: () => {
        if (manual) sky(player, heading, period, ride, quality === "Lite");
      },
      // Test only. Give each vehicle the same clear stretch of Ring Road,
      // then exercise the usual Enter, pause menu and driving inputs.
      streetStart: (index: number) => {
        if (!manual) return;
        const [x, z, h] = Object.values(westCells).flatMap(
          (c) => c.scooters ?? [],
        )[index];
        const yaw = pi / 2 - h;
        motor = bikeRoot;
        warp(
          new V(x + 1.65 * Math.cos(yaw), 0, z + 1.65 * Math.sin(yaw)),
          yaw,
          true,
        );
      },
      testFall: () => {
        if (manual && ride) crash();
      },
      trafficStart: (id?: string) => {
        fallen = 0;
        if (!manual) return;
        clearTransfer();
        ride = false;
        motor = bikeRoot;
        waiting = selectedCar = undefined;
        heading = angle;
        speed = steer = tilt = look = 0;
        foot.reset(heading);
        drive.reset();
        held.clear();
        player.copy(local(-1.2, -40));
        bikeRoot.position.copy(local(-2, -1));
        sedan.position.copy(local(-6, -18));
        for (const o of traffic) {
          resetCar(o);
          o.flow.retry = clock + 40;
          if (o.lot || o.spec.id !== id) continue;
          const { p, link } = map.near(local(-1, -40), true);
          const sign = Math.cos(link.angle - heading) > 0 ? 1 : -1;
          o.flow.place(
            { link, sign },
            groundDistance(p, new V(link.x, 0, link.z)),
            [],
          );
          // Synchronize both positions before the range check on the next tick.
          const b = o.flow.box;
          o.car.position.set(b.x, elevation(b.x, b.z), b.z);
          o.flow.retry = 0;
          b.speed = 3;
        }
        refresh();
      },
      advance: (n: number, draw = true) => {
        for (let i = 0; i < n && !paused; i++) tick(1 / 60);
        if (draw) render();
      },
      inspectGame: () => ({
        scenery: localState(),
        architecture: world.details?.stats,
        crowd: crowd.stats,
        personGap: Math.min(
          100,
          ...peopleOnStreet().map((b) =>
            clearance(
              body(player, heading, ride ? sizeOf(motor) : pedestrian),
              b,
            ),
          ),
        ),
        residents: locals.map((l) => [
          l.profile.name,
          l.g.userData.model,
          l.g.visible,
          l.g.position.toArray(),
        ]),
        driverModels: [
          ...new Set(traffic.map((o) => o.driver.g.userData.model)),
        ],
        pets: animals.dogs.map((d) => d.root.userData.model),
        nearbyAnimals: animals.pets
          .filter((d) => d.root.visible)
          .map((d) => ({
            model: d.root.userData.model,
            chase: d.chase > clock,
            happy: d.happy > clock,
            x: d.root.position.x,
            z: d.root.position.z,
            home: groundDistance(d.home, d.root.position),
          })),
        offering: animals.fruit.visible,
        students: animals.school?.root.visible
          ? animals.school.root.position.toArray()
          : null,
        fallenResidents: locals.filter((l) => l.g.visible && l.down > clock)
          .length,
        shadowTilt: Math.max(
          ...locals
            .filter((l) => l.g.visible)
            .map(
              (l) =>
                1 -
                new V(0, 1, 0)
                  .applyQuaternion(contacts.get(l.g)!.quaternion)
                  .applyQuaternion(l.g.quaternion).y,
            ),
          0,
        ),
        quality,
        character: (rider.visible ? rider : walker.g)
          .getObjectByName("Bhattay")
          ?.name.toLowerCase(),
        district: districtAt(player.x, player.z)?.id,
        ready: !bootArea,
        routeNodes: map.routes.line.length,
        pending: world.pending.size,
        loadedKeys: [...world.loaded.keys()],
        renderFrame: renderer.info.render.frame,
        resolution: [renderer.domElement.width, renderer.domElement.height],
        blocked: world.blocked(player.x, player.z),
        wallHit:
          ride && world.vehicleBlocked(body(player, heading, sizeOf(motor))),
        trafficWalls: traffic
          .filter(
            (o) =>
              o.car.visible &&
              o.car !== motor &&
              world.vehicleBlocked(parkedBody(o.car)),
          )
          .map((o) => o.spec.id),
        ride,
        transfer: transfer?.phase ?? null,
        progress: transfer?.progress,
        leaving: transfer?.leaving,
        door: transfer ? doorMotion(transfer) : 0,
        waiting: !!waiting,
        exchange: transfer?.exchange,
        fleet: traffic.findIndex((o) => o.car === motor),
        scooterRig:
          fleetActive()?.spec.id === "scooter"
            ? ["Body", "FrontWheel", "RearWheel", "Fork"].every(
                (name) => !!motor.getObjectByName(name),
              )
            : false,
        helmet: gearFor(motor)?.helmet.userData.state ?? null,
        bikeHelmet: bikeGear?.helmet.userData.state,
        scooterHelmet: scooterSlot.gear?.helmet.userData.state,
        helmetVisible: gearFor(motor)?.helmet.visible,
        helmetPosition: gearFor(motor)?.helmet.position.toArray(),
        topiVisible: walker.g.userData.topi?.visible,
        nearby: traffic.findIndex((o) => o.car === nearestVehicle()),
        traffic: traffic.map((o) => ({
          x: o.car.position.x,
          z: o.car.position.z,
          yaw: -o.car.rotation.y,
          visible: o.car.visible,
          model: o.spec.id,
          lot: o.lot,
          personal: o === scooterSlot,
          street: o.street,
          length: o.spec.halfLength * 2,
          width: o.spec.halfWidth * 2,
          driver: o.driver.g.visible,
          taken: o.flow.taken,
          speed: o.flow.box.speed,
          braking: o.flow.braking,
          returning: !!o.reaction?.retaliate,
          owner: o.reaction?.point.toArray(),
          ownerRun: o.reaction?.distance,
        })),
        vehicle: [motor.position.x, motor.position.z],
        actor: walker.g.position.toArray(),
        energy: foot.energy,
        height: foot.height,
        level: pavement(player) + onBridge,
        visited: visited.size,
        fallen,
        bikeDown: dropped.has(motor),
        bikeRoll: motor.rotation.z,
        recovering,
        hike: hike?.index,
        westIndex,
        car: inCar(),
        period,
        heading,
        lean: drive.lean,
        lift: drive.lift,
        drift: drive.drift,
        slip: drive.slip,
        stuntDistance: drive.distance,
        money,
        hp,
        paused,
        x: player.x,
        z: player.z,
        job,
        step,
        speed,
        frames,
        dist: distance(),
        draw: renderer.info.render.calls,
        tris: renderer.info.render.triangles,
        tiles: world.loaded.size,
        low,
      }),
    });
  requestAnimationFrame(frame);
}
boot().catch((e) => {
  console.error(e.stack);
  $("loading").textContent = "Could not start. Check WebGL 2 and reload.";
});
