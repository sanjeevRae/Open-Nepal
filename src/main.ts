import { registerFacilities, facilities } from "./campus";
import { loadRelief, elevation } from "./relief";
import { directory as gazetteer, loadSites, sites } from "./heritage";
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
  HandHeart,
  Swords,
  Flag,
} from "lucide";
import {
  V,
  G,
  pi,
  bike,
  hatch,
  human,
  vehicle,
  group,
  ball,
  random,
} from "./art";
import { local, angle } from "./street";
import { data, World, environment, places, contains } from "./world";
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
      HandHeart,
      Swords,
      Flag,
    },
  });
async function boot() {
  const [[keys, paths, outline], points, campuses] = await Promise.all([
    data("index"),
    data("places"),
    data("campuses"),
    loadRelief(),
  ]);
  loadSites(points);
  let boundary = outline.map((v: number) => v / 2);
  await Promise.all([
    document.fonts.load("800 32px Barlow"),
    document.fonts.load('700 32px "Noto Sans Devanagari"', "नेपाल"),
  ]);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(59, 1, 0.08, 980),
    renderer = new T.WebGLRenderer({
      canvas: canvas("game"),
      antialias: true,
      powerPreference: "high-performance",
    });
  let low = matchMedia("(pointer:coarse)").matches || innerWidth < 720,
    quality = low ? "Eco" : "High";
  renderer.toneMapping = T.AgXToneMapping;
  renderer.toneMappingExposure = 1.27;
  renderer.shadowMap.type = T.PCFShadowMap;
  function resize() {
    renderer.shadowMap.enabled = !low;
    renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : 1.5));
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = camera.aspect < 1 ? 72 : 59;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener("resize", resize);
  const map = new MapView(paths),
    world = new World(scene, new Set(keys)),
    sky = environment(scene);
  registerFacilities(campuses, map);
  const player = local(-2, -1),
    bikeRoot = group(scene),
    rider = human(true, true).g,
    walker = human(false, true),
    passenger = human(true, false, "#f09922").g;
  const sedan = hatch();
  scene.add(sedan);
  sedan.position.copy(local(-6, -18));
  sedan.rotation.y = -angle;
  let motor = bikeRoot;
  const inCar = () => motor === sedan;
  motor.add(bike(), rider, passenger);
  scene.add(walker.g);
  passenger.position.set(0, 0.02, 0.47);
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
    impact = 0;
  motor.position.copy(player);
  motor.rotation.y = -heading;
  const shade = new T.Mesh(
    new T.CircleGeometry(1, 24),
    new T.MeshBasicMaterial({
      color: 0x181222,
      transparent: true,
      opacity: 0.54,
    }),
  );
  shade.geometry.rotateX(-pi / 2);
  shade.scale.set(0.47, 1, 1.27);
  shade.position.y = 0.043;
  motor.add(shade);
  const under = shade.clone();
  under.scale.set(1.18, 1, 2.34);
  sedan.add(under);
  const rng = random(77),
    traffic = Array.from({ length: 10 }, (_, i) => {
      const car = vehicle(
        i % 4 === 0,
        ["#fceecf", "#eeae31", "#eb5441", "#f5f5eb", "#53ae9a"][i % 5],
      );
      scene.add(car);
      let blob = shade.clone();
      blob.scale.set(1.25, 1, i % 4 === 0 ? 3.2 : 2.37);
      car.add(blob);
      return {
        car,
        dir: i % 2 ? 1 : -1,
        pace: 6 + rng() * 5,
        dist: i == 0 ? -74 : i == 1 ? 53 : (i % 2 ? -1 : 1) * (80 + i * 19),
      };
    });
  let road = map.links.filter((l) => l.w === 16);
  function moveCar(o: (typeof traffic)[number], dt: number) {
    let { car, dir } = o;
    if (!car.userData.path || car.position.distanceTo(player) > 265) {
      let center = player
        .clone()
        .add(
          new V(Math.sin(heading), 0, -Math.cos(heading)).multiplyScalar(
            o.dist,
          ),
        );
      let seg = map.near(center, true);
      if (seg.p.distanceTo(player) > 240 || seg.p.distanceTo(player) < 14) {
        car.visible = false;
        return;
      }
      car.userData.path = seg.link;
      car.userData.sign =
        (Math.cos(seg.link.angle - heading) > 0 ? 1 : -1) * dir;
      car.userData.t = seg.p.distanceTo(new V(seg.link.x, 0, seg.link.z));
    }
    car.visible = true;
    let state = car.userData,
      l = state.path;
    state.t += state.sign * dt * o.pace;
    if (state.t < 0 || state.t > l.len) {
      let x = state.sign > 0 ? l.X : l.x,
        z = state.sign > 0 ? l.Z : l.z;
      let next = road.find(
        (a) =>
          a !== l && ((a.x === x && a.z === z) || (a.X === x && a.Z === z)),
      );
      if (!next) {
        state.sign *= -1;
        state.t = Math.max(0, Math.min(l.len, state.t));
      } else {
        state.path = l = next;
        state.sign = l.x === x && l.z === z ? 1 : -1;
        state.t = state.sign > 0 ? 0 : l.len;
      }
    }
    let dirAngle = l.angle + (state.sign < 0 ? pi : 0);
    car.position.set(
      l.x + Math.sin(l.angle) * state.t - 5.65 * Math.cos(dirAngle),
      0,
      l.z - Math.cos(l.angle) * state.t - 5.65 * Math.sin(dirAngle),
    );
    car.rotation.y = -dirAngle;
  }
  let locals = Array.from({ length: 18 }, (_, i) => {
    let npc = human(
      false,
      false,
      ["#e94726", "#3269a1", "#ecae34", "#ef5490", "#26a178"][i % 5],
    );
    scene.add(npc.g);
    let home = local((i % 2 ? 1 : -1) * (8.9 + rng() * 1.3), -10 - i * 6.2);
    return { ...npc, i, home, origin: home.clone(), angle, placed: true };
  });
  const npc = human(false, false, "#ffc33c");
  scene.add(npc.g);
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
  ];
  let money = Number(localStorage.getItem("rs") ?? 500),
    job = 0,
    step = 0,
    remaining = 0,
    hits = 0,
    hp = 3,
    nextHit = 0,
    waypoint: V | null = null;
  const target = () => waypoint ?? jobs[job].points[step];
  const distance = () => player.distanceTo(target());
  const modal = $("panel") as HTMLDialogElement;
  let msgUntil = 0,
    locationTime = -1;
  function msg(t: string) {
    $("toast").textContent = t;
    msgUntil = clock + 3.2;
  }
  function refresh() {
    let j = jobs[job];
    $("title").textContent = waypoint ? "Free Ride" : j.name;
    $("symbol").innerHTML =
      '<i data-lucide="' + (waypoint ? "flag" : j.icon) + '"></i>';
    $("audio").innerHTML =
      '<i data-lucide="' + (sound.on ? "volume-2" : "volume-x") + '"></i>';
    $("money").textContent = money.toLocaleString("en-US");
    $("ride").textContent = ride ? "Get off" : "Ride";
    npc.g.visible = !waypoint;
    passenger.visible = job === 1 && step === 1 && !waypoint;
    npc.g.position.copy(target());
    npc.g.position.x -= 0.86;
    marker.position.copy(target());
    marker.position.y = 0.063;
    icons();
  }
  function select(i: number) {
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
    const a = jobs[j].points[0];
    let { link } = map.near(a, true),
      dir = link.angle;
    if (Math.cos(dir) < 0) dir += pi;
    warp(new V(a.x - Math.sin(dir) * 9, 0, a.z + Math.cos(dir) * 9), dir);
  }
  function win() {
    const j = jobs[job];
    money += j.reward;
    localStorage.setItem("rs", String(money));
    sound.beep(890, 0.42);
    select((job + 1) % jobs.length);
    if (job === 3 || job === 0) {
      waypoint = local(-2, -1);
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
              waypoint = local(-2, -1);
              refresh();
              resume();
            },
          ],
        ],
      );
    } else msg("Job complete  •  + Rs. " + j.reward);
  }
  function interact() {
    if (waypoint && distance() < 9) {
      select(job);
      msg("Destination reached");
      return;
    }
    if (waypoint || distance() > (job === 3 ? 3.7 : 7)) {
      let person = locals.find(
        (a) => a.g.visible && a.g.position.distanceTo(player) < 4,
      );
      if (person)
        panel(
          ["Aarav", "Maya", "Rajan"][person.i % 3],
          "<p>" +
            [
              "नमस्ते भट्टे दाइ!<br>Namaste, Bhattay Dai! Looking for work?",
              "तातो म:म तयार छ!<br>The best momos are just up the road. Can you deliver an order?",
              "बायाँबाट जानुस् दाइ!<br>Keep left, dai! Need help finding your way around?",
            ][person.i % 3] +
            "</p>",
          [
            ["Ask about work", jobsPanel],
            ["Ask for directions", city],
            ["Leave", resume],
          ],
        );
      return;
    }
    if (Math.abs(speed) > 2) {
      msg("Slow down to stop");
      return;
    }
    if (job === 1 && !ride) {
      msg("Bring your bike to the passenger");
      return;
    }
    if (job === 3 && ride) {
      dismount();
      return;
    }
    if (step === 0) {
      step = 1;
      remaining = jobs[job].time;
      nextHit = clock + 3;
      refresh();
      sound.beep();
      msg(
        [
          "Hot momos! Deliver before time runs out.",
          "Passenger aboard. Ride safely!",
          "Aama is waiting for her medicine.",
          "Punch, then move away before the counter!",
        ][job],
      );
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
    if (Math.abs(speed) > 2 || (job === 1 && step && !waypoint)) {
      msg("Stop without a passenger to change vehicles");
      return;
    }
    let other = inCar() ? bikeRoot : sedan;
    if (!ride) {
      motor =
        player.distanceTo(other.position) < player.distanceTo(motor.position)
          ? other
          : motor;
      dismount();
      return;
    }
    let park = other.position.clone(),
      dir = other.rotation.y;
    other.position.copy(player);
    other.rotation.y = -heading;
    motor.position.copy(park);
    motor.rotation.y = dir;
    motor.rotation.z = 0;
    motor = other;
    cam = 0;
    refresh();
    msg(inCar() ? "Hatchback · Drive with WASD" : "Bhattay Dai’s bike");
  }
  function dismount() {
    if (ride) {
      if (Math.abs(speed) > 2) {
        msg("Stop the bike first");
        return;
      }
      if (job === 1 && step && !waypoint) {
        msg("Drop off your passenger first");
        return;
      }
      speed = 0;
      ride = false;
      let gap = inCar() ? 1.68 : 1.14;
      let jump = new V(Math.cos(heading) * gap, 0, Math.sin(heading) * gap);
      const landing = player.clone().sub(jump);
      if (world.blocked(landing.x, landing.z)) player.add(jump);
      else player.copy(landing);
    } else if (
      Math.min(
        player.distanceTo(bikeRoot.position),
        player.distanceTo(sedan.position),
      ) < 3.6
    ) {
      motor =
        player.distanceTo(bikeRoot.position) < player.distanceTo(sedan.position)
          ? bikeRoot
          : sedan;
      ride = true;
      player.copy(motor.position);
      heading = -motor.rotation.y;
    } else {
      msg("Move closer to your bike or reset with R");
      return;
    }
    refresh();
  }
  const held = new Set<string>();
  function resume() {
    if (modal.open) modal.close();
    paused = false;
    held.clear();
  }
  function panel(title: string, body: string, options: [string, () => void][]) {
    paused = true;
    held.clear();
    sound.engine(0, false);
    $("content").innerHTML = "<h2>" + title + "</h2>" + body;
    for (let [label, fn] of options) {
      let b = document.createElement("button");
      b.textContent = label;
      b.onclick = fn;
      $("content").append(b);
    }
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  let arrival: (typeof sites)[number] | undefined;
  let scenic = false,
    tilt = 0,
    evening = false;
  function settle() {
    const site = arrival;
    if (!site || site[4] === "campus") {
      if (world.blocked(player.x, player.z)) {
        for (let r = 1; r <= 45; r++)
          for (let j = 0; j < 24; j++) {
            const x = player.x + r * Math.sin((j * pi) / 12),
              z = player.z + r * Math.cos((j * pi) / 12);
            if (
              !world.blocked(x, z) &&
              !world.blocked(x + Math.sin(heading), z - Math.cos(heading))
            ) {
              player.set(x, 0, z);
              motor.position.copy(player);
              return;
            }
          }
      }
      return;
    }
    const [, x, z, r] = site;
    // Check clearance against the loaded footprints, including the approach to the monument.
    let score = -1;
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 48; i++) {
        const a = (i * pi) / 24,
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
  }
  function warp(p: V, a: number) {
    arrival = undefined;
    scenic = false;
    tilt = 0;
    $("toast").textContent = "";
    bootArea = true;
    waitingSince = performance.now();
    locationTime = -1;
    player.copy(p);
    speed = 0;
    heading = a;
    ride = true;
    look = steer = 0;
    motor.position.copy(p);
    motor.rotation.y = -a;
    traffic.forEach((t) => (t.car.userData = {}));
    resume();
    refresh();
    world.update(player, low);
  }
  function reset() {
    let { p, link } = map.near(player);
    warp(p, link.angle + (Math.cos(link.angle - heading) > 0 ? 0 : pi));
  }
  function jobsPanel() {
    panel(
      "Choose a job",
      "<p>Bhattay Dai • Choosing a job restarts it near the pickup. Stop at the gold marker and press E or tap the prompt.</p>",
      [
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
      "<p>Choose a district or landmark. Drag to orbit a landmark and move to return to the street.</p>",
      [
        ...[
          ...places.slice(15, 25),
          ...places.slice(0, 15),
          ...places.slice(25),
        ].map(([name, x, z]): [string, () => void] => [
          name,
          () => {
            select(0);
            const site = sites.find(([n]) => n === name);
            if (site) {
              waypoint = local(-2, -1);
              warp(new V(x, 0, z + site[3] + 10), 0);
              arrival = site;
              scenic = true;
              cam = 0;
              msg("");
              return;
            }
            if (name === "Chabahil") {
              waypoint = local(-2, -1);
              warp(new V(2569, 0, -1757), -1.44);
              msg("Chabahil Stupa · चारुमती विहार");
              return;
            }
            const { link, p } = map.near(
              new V(x, 0, z),
              places.findIndex((p) => p[0] === name) < 10,
            );
            waypoint = local(-2, -1);
            warp(p, link.angle);
            msg("Free ride · " + name);
          },
        ]),
        ["Back", city],
      ],
    );
  }
  function city() {
    panel(
      "Kathmandu",
      '<canvas id="city" width="880" height="880"></canvas><p>Tap a road to set a destination and end the current job. Gold lines follow mapped streets where connected. The pin marks your destination.</p>',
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
    const destinations = [15, 16, 17, 18, 19, 20, 21, 3];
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
    const draw = () => map.draw(canvas("city"), player, 0, target(), true);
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
      for (const [name, x, z, kind] of all
        .filter(([n, , , k]) => k === q || n.toLowerCase().includes(q))
        .sort(
          (a, b) =>
            Number(b[0].toLowerCase() === q) -
              Number(a[0].toLowerCase() === q) ||
            Math.hypot(a[1] - player.x, a[2] - player.z) -
              Math.hypot(b[1] - player.x, b[2] - player.z),
        )
        .slice(0, 12)) {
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
        if (!kind) results.append(b);
        else {
          const row = document.createElement("div");
          row.className = "facility";
          const visit = document.createElement("button");
          visit.textContent = "Visit";
          visit.setAttribute("aria-label", "Visit " + name);
          visit.onclick = () => {
            select(0);
            const { p } = map.near(new V(x, 0, z));
            waypoint = local(-2, -1);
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
          row.append(b, visit);
          results.append(row);
        }
      }
      if (!results.children.length) results.textContent = "No matching place";
    };
    for (const [name, span] of [
      ["Valley", 26000],
      ["District", 6800],
      ["Local", 1800],
    ] as const) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => {
        map.span = span;
        if (span === 26000) map.center.set(2500, 0, 1500);
        else map.center.copy(player);
        draw();
      };
      tools.append(b);
    }
    directory.before(tools);
    const lat = (27.7 - player.z / 110800).toFixed(6),
      lon = (85.32 + player.x / 98600).toFixed(6);
    const links = document.createElement("div");
    links.id = "compare";
    for (const [label, url] of [
      [
        "Google Maps",
        "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lon,
      ],
      [
        "Street View",
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
          lat +
          "," +
          lon +
          "&heading=" +
          (((((heading * 180) / pi) % 360) + 360) % 360),
      ],
      [
        "Google Earth",
        "https://earth.google.com/web/@" +
          lat +
          "," +
          lon +
          ",1350a,450d,55y,0h,60t,0r",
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
      select(job);
      waypoint = map.near(pt).p;
      refresh();
      resume();
      msg("Destination set");
    };
  }
  function pause() {
    panel(
      "Open Nepal",
      "<p>Bhattay Dai · Kathmandu<br>WASD or arrows to move, Space to brake, V to change vehicle, F to get in or walk, E to interact, H to honk. Drag to look around. Tab opens the map.</p>",
      [
        ["Resume", resume],
        [
          ride
            ? inCar()
              ? "Switch to bike"
              : "Switch to car"
            : "Enter nearby vehicle",
          () => {
            resume();
            switchVehicle();
          },
        ],
        ["City map", city],
        ["Choose job", jobsPanel],
        ["Reset on road", reset],
        [
          evening ? "Switch to daylight" : "Switch to dusk",
          () => {
            evening = !evening;
            resume();
          },
        ],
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
          "Graphics: " + quality,
          () => {
            low = !low;
            quality = low ? "Eco" : "High";
            resize();
            pause();
          },
        ],
      ],
    );
  }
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
    if ("wasdfvce".includes(k)) scenic = false;
    held.add(k);
    if (k == "tab") city();
    if (k == "f") dismount();
    if (k == "e") interact();
    if (k == "v") switchVehicle();
    if (k == "r") reset();
    if (k == "c") {
      tilt = 0;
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
      sound.beep(397, 0.32, "square");
      sound.beep(496, 0.32, "square");
    }
  }
  const key = (k: string) =>
    ({ arrowup: "w", arrowdown: "s", arrowright: "d", arrowleft: "a" })[k] ?? k;
  onkeydown = (e) => {
    let k = key(e.key.toLowerCase());
    if (k === "escape" || (k === "tab" && !paused) || (k === " " && !paused))
      e.preventDefault();
    if (!e.repeat) press(k);
  };
  onkeyup = (e) => held.delete(key(e.key.toLowerCase()));
  onblur = () => {
    held.clear();
    if (!paused) pause();
  };
  $("job").onclick = jobsPanel;
  $("radar").onclick = city;
  $("pause").onclick = pause;
  $("camera").onclick = () => press("c");
  $("audio").onclick = () => press("m");
  $("action").onclick = interact;
  for (let b of document.querySelectorAll<HTMLElement>("[data-key]")) {
    let k = b.dataset.key!;
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      press(k);
    };
    b.onlostpointercapture = () => held.delete(k);
  }
  let drag = false;
  $("game").onpointerdown = (e) => {
    drag = true;
    $("game").setPointerCapture(e.pointerId);
  };
  $("game").onpointermove = (e) => {
    if (drag) {
      look -= e.movementX * 0.006;
      tilt = T.MathUtils.clamp(tilt + e.movementY * 0.005, -0.65, 1.07);
    }
  };
  $("game").onlostpointercapture = () => (drag = false);
  function tick(dt: number) {
    clock += dt;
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
          impact = 0.13;
          sound.beep(65);
          if (!hp) {
            fail();
            return;
          }
        }
      }
    }
    if (held.has("w") || held.has("s")) scenic = false;
    const turn = +held.has("d") - +held.has("a"),
      gas = +held.has("w") - +held.has("s");
    steer += (turn - steer) * (1 - Math.exp(-dt * 10));
    let desired = held.has(" ")
      ? 0
      : gas * (ride ? (gas > 0 ? (inCar() ? 33 : 32) : 7) : 5);
    const assist =
      ride &&
      !waypoint &&
      gas >= 0 &&
      speed >= 0 &&
      distance() < 31 &&
      Math.abs(
        Math.atan2(
          Math.sin(
            Math.atan2(target().x - player.x, player.z - target().z) - heading,
          ),
          Math.cos(
            Math.atan2(target().x - player.x, player.z - target().z) - heading,
          ),
        ),
      ) < 1.6;
    if (assist)
      desired = Math.min(
        desired,
        Math.max(0, (distance() - (job === 3 ? 2 : 4.8)) * 1.46),
      );
    let acc =
      assist && speed > desired
        ? 26
        : ride
          ? held.has(" ")
            ? 23
            : gas * speed < 0
              ? 16
              : gas
                ? 9
                : 5
          : 26;
    speed += T.MathUtils.clamp(desired - speed, -acc * dt, acc * dt);
    heading +=
      steer *
      dt *
      (ride ? (inCar() ? 1.24 : 1.6) / (1 + Math.abs(speed) * 0.048) : 2.7) *
      (ride && speed < -0.2 ? -1 : 1);
    if (!drag && !scenic) {
      look *= Math.exp(-dt * 4);
      if (Math.abs(speed) > 0.4) tilt *= Math.exp(-dt * 4);
    }
    impact = Math.max(0, impact - dt);
    let next = player
      .clone()
      .addScaledVector(
        new V(Math.sin(heading), 0, -Math.cos(heading)),
        speed * dt,
      );
    let parked = inCar() ? bikeRoot : sedan;
    let parkedHit =
      ride &&
      parked.position.distanceTo(next) < 1.72 &&
      parked.position.distanceTo(next) < parked.position.distanceTo(player);
    let hit =
      parkedHit ||
      traffic.some(
        (o) =>
          o.car.visible &&
          o.car.position.distanceTo(next) < 1.66 &&
          o.car.position.distanceTo(next) < o.car.position.distanceTo(player),
      );
    if (!contains(boundary, next.x, next.z)) {
      speed = 0;
      msg("Valley boundary");
      reset();
    } else if (hit || world.blocked(next.x, next.z)) {
      if (Math.abs(speed) > 4) {
        impact = 0.18;
        sound.beep(79, 0.23, "sawtooth");
      }
      speed *= -0.18;
    } else player.copy(next);
    for (let o of traffic) moveCar(o, dt);
    if (waypoint && distance() < 8) interact();
  }
  function walk(a: ReturnType<typeof human>, phase: number, m: number) {
    const stride = Math.sin(phase) * m;
    a.torso.rotation.y = stride * 0.26;
    a.torso.rotation.x = -m * 0.13;
    a.torso.position.y = 0.92 + Math.cos(phase * 2) * m * 0.048;
    a.limbs.forEach((limb, i) => {
      const leg = i % 2 === 1,
        side = i < 2 ? 1 : -1;
      const swing = Math.max(0, -Math.cos(phase) * side);
      limb.rotation.x = leg
        ? -side * stride + 0.31 * swing * m
        : side * stride * 0.82 - 0.15;
      a.joints[i].rotation.x = leg
        ? -0.075 - 1.26 * swing * m
        : 0.24 + m * (0.65 - side * stride * 0.35);
    });
  }
  function render() {
    walker.g.visible = !ride && cam !== 2;
    rider.visible = ride && !inCar() && cam !== 2;
    sedan.visible = !ride || !inCar() || cam !== 2;
    passenger.visible =
      ride && !inCar() && job === 1 && step === 1 && !waypoint;
    if (ride) {
      motor.position.copy(player);
      motor.rotation.y = -heading;
      motor.rotation.z =
        (inCar() ? 0.12 : 1) * -steer * Math.min(0.29, Math.abs(speed) * 0.016);
    } else {
      walker.g.position.copy(player);
      walker.g.rotation.y = -heading;
      walk(walker, clock * 10, Math.min(0.64, Math.abs(speed) * 0.18));
      if (punch > clock) walker.limbs[0].rotation.x = 1.56;
    }
    for (let l of locals) {
      if (player.distanceTo(l.origin) < 124) {
        l.home.copy(l.origin);
        l.angle = angle;
        l.placed = true;
      } else if (l.home.distanceTo(player) > 155) {
        let a = l.i * 2.4,
          r = 48 + ((l.i * 13) % 56);
        let { p, link } = map.near(
          player.clone().add(new V(Math.sin(a) * r, 0, Math.cos(a) * r)),
        );
        l.angle = link.angle;
        l.home = p.addScaledVector(
          new V(Math.cos(l.angle), 0, Math.sin(l.angle)),
          (link.w / 2 + 0.54) * (l.i % 2 ? -1 : 1),
        );
        l.placed = false;
      }
      l.g.visible = l.home.distanceTo(player) < 125;
      if (!l.g.visible) continue;
      let move = Math.sin(clock * 0.41 + l.i) * 3;
      l.g.position.copy(l.home);
      l.g.position.z += move * Math.cos(l.angle);
      l.g.position.x -= move * Math.sin(l.angle);
      l.g.position.y = l.placed ? 0.14 : 0.02;
      l.g.rotation.y = -l.angle + (Math.cos(clock * 0.41 + l.i) > 0 ? pi : 0);
      if (!l.placed && world.blocked(l.g.position.x, l.g.position.z))
        l.g.visible = false;
      walk(l, clock * 5 + l.i, 0.38);
    }
    npc.g.lookAt(player);
    npc.g.rotation.y += pi;
    if (job === 3 && step) {
      npc.limbs[0].rotation.x = nextHit - clock < 0.51 ? 1.4 : 0.6;
      npc.g.rotation.x = punch > clock ? 0.34 : 0;
    } else {
      npc.limbs[0].rotation.x = 0;
      npc.g.rotation.x = 0;
    }
    const a =
        heading + look + (ride && cam !== 2 ? motor.rotation.z * 0.31 : 0),
      d =
        cam === 2
          ? -0.32
          : (cam ? 9.7 : ride && inCar() ? 7 : 5.85) *
            (ride ? 1 : 0.82) *
            (camera.aspect < 1 ? 1.25 : 1);
    let back = new V(-Math.sin(a), 0, Math.cos(a)),
      range = d;
    for (let i = 1; i <= d; i += 0.4)
      if (world.blocked(player.x + back.x * i, player.z + back.z * i)) {
        range = i - 0.42;
        break;
      }
    camera.position.copy(player).addScaledVector(back, range);
    camera.position.y =
      (cam === 2 ? 1.78 : cam ? 4.8 : ride && inCar() ? 3.21 : 2.87) +
      impact * Math.sin(clock * 70);
    camera.lookAt(
      player
        .clone()
        .addScaledVector(back, -(cam === 2 ? 10 : cam ? 9 : 7))
        .setY(
          cam === 2
            ? 1.29
            : cam
              ? 0.58
              : 0.88 +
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
    if (ride && !inCar() && cam !== 2)
      camera.rotateZ(-motor.rotation.z * 0.116);
    const rise = elevation(player.x, player.z);
    camera.position.y += rise;
    camera.rotateX(tilt);
    if (scenic && arrival) {
      const [, x, z, r, type] = arrival;
      const h =
        type === "five"
          ? 35
          : type === "boudha"
            ? 39
            : type === "stupa"
              ? 29
              : 23;
      const dist = (r + h * 0.88) * (camera.aspect < 1 ? 1.65 : 1.06);
      const yaw =
          (type === "campus"
            ? Math.atan2(player.x - x, player.z - z) + 0.28
            : type === "stupa"
              ? -0.35
              : 0.45) + look,
        base = elevation(x, z);
      camera.position.set(
        x + Math.sin(yaw) * dist,
        base +
          (type === "campus" ? h * 0.9 + r * 0.35 : h * 0.86) +
          h * tilt * 0.52,
        z + Math.cos(yaw) * dist,
      );
      camera.lookAt(x, base + h * 0.36, z);
    }
    sky(player, evening);
    const moving = [
      walker.g,
      bikeRoot,
      sedan,
      npc.g,
      marker,
      ...locals.map((o) => o.g),
      ...traffic.map((o) => o.car),
    ];
    for (const { position: p } of moving) p.y += elevation(p.x, p.z);
    renderer.render(scene, camera);
    for (const { position: p } of moving) p.y -= elevation(p.x, p.z);
    sound.engine(Math.abs(speed), ride);
    let j = jobs[job],
      dist = distance();
    let projected = target()
      .clone()
      .setY(1.3 + elevation(target().x, target().z))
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
    $("pin").hidden = scenic || dist < 7;
    $("distance").textContent =
      dist < 1000 ? Math.round(dist) + " m" : (dist / 1000).toFixed(1) + " km";
    $("task").textContent = scenic
      ? "Move to explore · Drag to orbit"
      : waypoint
        ? "Reach the marker"
        : job === 3 && step
          ? "Hits " +
            hits +
            "/3 · HP " +
            hp +
            " · " +
            Math.ceil(remaining) +
            "s"
          : j.steps[step] + (step ? " · " + Math.ceil(remaining) + "s" : "");
    $("action").textContent = scenic
      ? ""
      : !waypoint && dist < (job === 3 ? 3.7 : 7)
        ? "E · " + (job === 3 && ride ? "Get off" : j.actions[step])
        : locals.some((n) => n.g.visible && n.g.position.distanceTo(player) < 4)
          ? "E · Talk"
          : "";
    let v = Math.round(Math.abs(speed) * 3.6);
    $("speed").hidden = scenic || !ride;
    if (scenic && arrival) $("title").textContent = arrival[0];
    else if (waypoint) $("title").textContent = "Free Ride";
    $("value").textContent = String(v);
    $("gear").textContent =
      v < 1 ? "N" : speed < 0 ? "R" : String(Math.ceil(v / 22));
    speedometer(canvas("dial"), v);
    map.draw(
      canvas("mini"),
      player,
      a,
      target(),
      false,
      ride ? undefined : motor.position,
    );
    if (clock > locationTime) {
      locationTime = clock + 0.6;
      let { p } = map.near(player, true);
      $("roadName").textContent =
        p.distanceTo(player) < 28 ? "Ring Road" : "Kathmandu Valley";
      $("place").textContent = places.reduce((a, b) =>
        Math.hypot(player.x - a[1], player.z - a[2]) <
        Math.hypot(player.x - b[1], player.z - b[2])
          ? a
          : b,
      )[0];
    }
  }
  refresh();
  const manual = import.meta.env.DEV && location.search.includes("test");
  let bootArea = true,
    waitingSince = performance.now();
  let last = performance.now(),
    debt = 0,
    frames = 0,
    slow = 0;
  function frame(t: number) {
    requestAnimationFrame(frame);
    let dt = Math.min(0.12, (t - last) / 1000);
    last = t;
    if (paused) return;
    if (!low && frames > 5 && frames < 95) {
      if (dt > 0.04) slow++;
      if (slow > 22) {
        low = true;
        quality = "Eco";
        resize();
      }
    }
    world.update(player, low);
    world.tick();
    const loading = [...world.want].some(
      ([k, near]) => near && !world.loaded.has(k),
    );
    if (
      (frames === 0 || bootArea) &&
      loading &&
      performance.now() - waitingSince < 7000
    )
      return;
    if (bootArea) settle();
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
      advance: (n: number) => {
        for (let i = 0; i < n && !paused; i++) tick(1 / 60);
        render();
      },
      inspectGame: () => ({
        ready: !bootArea,
        blocked: world.blocked(player.x, player.z),
        ride,
        car: inCar(),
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
