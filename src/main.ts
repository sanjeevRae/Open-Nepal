import { cargo, flock, foodCart, shadowPaint } from "./market";
import { Drive } from "./motion";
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
  let [keys, paths, outline] = await data("index");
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
  const lighting = ["Late afternoon", "Midday", "Twilight"];
  let period = Number(localStorage.getItem("lighting")) || 0;
  if (!lighting[period]) period = 0;
  function changeLight() {
    period = (period + 1) % lighting.length;
    localStorage.setItem("lighting", String(period));
    msg(lighting[period]);
  }
  const drive = new Drive();
  const streets: typeof places = await data("streets");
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
  const bikeModel = bike();
  motor.add(bikeModel, rider, passenger);
  scene.add(walker.g);
  const bag = cargo(bikeRoot);
  const animateMarket = [
    flock(scene),
    foodCart(scene, false, -86),
    foodCart(scene, true, -33),
  ];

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
  const shade = new T.Mesh(new T.CircleGeometry(1, 24), shadowPaint);
  shade.geometry.rotateX(-pi / 2);
  shade.scale.set(0.88, 1, 1.73);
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
    // Slow down for a rider or walker crossing the lane ahead.
    const dx = player.x - car.position.x,
      dz = player.z - car.position.z;
    const sin = Math.sin(car.rotation.y),
      cos = Math.cos(car.rotation.y);
    const ahead = -dx * sin - dz * cos;
    const inLane = Math.abs(dx * cos - dz * sin) < (inCar() ? 2.1 : 1.55);
    const desired =
      inLane && ahead > 0
        ? T.MathUtils.clamp((ahead - 3.7) * 1.3, 0, o.pace)
        : o.pace;
    state.pace = T.MathUtils.damp(
      state.pace ?? o.pace,
      desired,
      desired < o.pace ? 8 : 2,
      dt,
    );
    state.t += state.sign * dt * state.pace;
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
      [
        "#b44623",
        "#41608b",
        "#c79644",
        "#944051",
        "#267d66",
        "#d84b35",
        "#8b7647",
      ][i % 7],
      i,
    );
    scene.add(npc.g);
    let home = local((i % 2 ? 1 : -1) * (8.9 + rng() * 1.3), -10 - i * 6.2);
    npc.g.scale.setScalar(0.78 + (i % 4) * 0.047);
    return {
      ...npc,
      i,
      home,
      origin: home.clone(),
      angle,
      placed: true,
      dodge: 0,
      greeted: 0,
    };
  });
  const npc = human(false, false, "#ffc33c");
  scene.add(npc.g);
  for (const a of [walker, npc, ...locals]) {
    const shadow = shade.clone();
    shadow.scale.set(0.6, 1, 0.48);
    a.g.add(shadow);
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
    if (job === 3 || job === 0 || job === 4) {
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
  let chatUntil = 0,
    speaker: (typeof locals)[number] | undefined;
  function greet() {
    const near = locals
      .filter((l) => l.g.visible)
      .sort(
        (a, b) =>
          a.g.position.distanceToSquared(player) -
          b.g.position.distanceToSquared(player),
      )[0];
    if (!near || near.g.position.distanceTo(player) > 16) {
      msg("Move closer to a pedestrian");
      return;
    }
    speaker = near;
    chatUntil = clock + 4;
    near.greeted = chatUntil;
    $("speech").textContent = [
      "नमस्कार दाइ! Good to see you!",
      "कता जानुहुन्छ? Where are you headed?",
      "चिया खानुस्! Join us for tea.",
    ][near.i % 3];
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
            [
              "Greet",
              () => {
                resume();
                greet();
              },
            ],
            [
              "Start Chiya Round",
              () => {
                select(4);
                restart();
              },
            ],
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
          "Maya · दुई कप चिया! Two stops. Take it easy on the turns.",
        ][job],
      );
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
    drive.reset();
    motor.rotation.x = 0;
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
      drive.reset();
      motor.rotation.x = motor.rotation.z = 0;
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
  function warp(p: V, a: number) {
    $("toast").textContent = "";
    speaker = undefined;
    chatUntil = 0;
    bootArea = true;
    waitingSince = performance.now();
    locationTime = -1;
    drive.reset();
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
      "<p>Start a free ride on a mapped road near a landmark.</p>",
      [
        ...places.map(([name, x, z]): [string, () => void] => [
          name,
          () => {
            select(0);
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
      const results = streets
        .filter(([n]) => n.toLowerCase().includes(q))
        .slice(0, 6);
      if (!results.length)
        choices.textContent = "No matching street in this map.";
      for (const [name, x, z] of results) {
        const b = document.createElement("button");
        b.textContent = name;
        b.onclick = () => {
          select(job);
          waypoint = map.near(new V(x, 0, z)).p;
          refresh();
          resume();
          msg(name);
        };
        choices.append(b);
      }
    };
    $("content").append(search, choices);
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
    map.draw(canvas("city"), player, 0, target(), true);
    $("city").onclick = (e) => {
      const r = $("city").getBoundingClientRect(),
        pt = new V(
          ((e.clientX - r.left) / r.width - 0.5) * 11000,
          0,
          ((e.clientY - r.top) / r.height - 0.5) * 11000,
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
      "<p>Bhattay Dai · Kathmandu<br>WASD or arrows to move, Space to brake, V to change vehicle, F to get in or walk, E to interact, H to honk. N greets a pedestrian. Drag to look around. Tab opens the map. T changes the lighting.</p>",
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
        [
          "Greet a pedestrian",
          () => {
            resume();
            greet();
          },
        ],
        ["Choose job", jobsPanel],
        ["Reset on road", reset],
        [
          "Lighting · " + lighting[period],
          () => {
            changeLight();
            resume();
          },
        ],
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
    held.add(k);
    if (k == "n") greet();
    if (k == "tab") city();
    if (k == "f") dismount();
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
      sound.beep(397, 0.32, "square");
      sound.beep(496, 0.32, "square");
    }
  }
  const key = (k: string) =>
    ({ arrowup: "w", arrowdown: "s", arrowright: "d", arrowleft: "a" })[k] ?? k;
  onkeydown = (e) => {
    if (e.target instanceof HTMLInputElement && e.key !== "Escape") return;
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
      // On a phone, hold brake to stay stopped. Press again to reverse.
      const control = k === "s" && ride && speed > 0.1 ? " " : k;
      press(control);
      b.onlostpointercapture = () => held.delete(control);
    };
  }
  let drag = false;
  $("game").onpointerdown = (e) => {
    drag = true;
    $("game").setPointerCapture(e.pointerId);
  };
  $("game").onpointermove = (e) => {
    if (drag) look -= e.movementX * 0.006;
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
    const lastSpeed = speed;
    speed += T.MathUtils.clamp(desired - speed, -acc * dt, acc * dt);
    heading += ride
      ? drive.update(dt, speed, lastSpeed, steer, inCar(), held.has(" "))
      : steer * dt * 2.7;
    if (!drag) look *= Math.exp(-dt * 4);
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
      msg("Edge of the Ring Road area");
      reset();
    } else if (hit || world.blocked(next.x, next.z)) {
      if (Math.abs(speed) > 4) {
        impact = 0.18;
        sound.beep(79, 0.23, "sawtooth");
      }
      speed *= -0.18;
    } else player.copy(next);
    for (let o of traffic) moveCar(o, dt);
    for (let l of locals) {
      let dist = l.g.position.distanceTo(player);
      if (!l.g.visible || dist > 9) continue;
      if (ride && Math.abs(speed) > 4 && dist < 4 && clock > chatUntil) {
        speaker = l;
        chatUntil = clock + 2.8;
        $("speech").textContent = "बिस्तारै दाइ! Slow down, dai!";
      }
      l.dodge = T.MathUtils.damp(
        l.dodge,
        dist < 3.4 ? (l.i % 2 ? 1 : -1) * 1.25 : 0,
        5,
        dt,
      );
      if (ride && dist < 1.6 && speed > 1)
        speed = Math.max(0.5, speed - 36 * dt);
    }
    if (waypoint && distance() < 8) interact();
  }
  function walk(a: ReturnType<typeof human>, phase: number, m: number) {
    a.limbs.forEach(
      (l, i) =>
        (l.rotation.x = Math.sin(phase) * m * (i === 0 || i === 3 ? 1 : -1)),
    );
  }
  function render() {
    for (let animate of animateMarket) animate(clock, player);
    bag.visible =
      !!step &&
      !waypoint &&
      (job === 0 || job === 4) &&
      ride &&
      !inCar() &&
      cam !== 2;
    walker.g.visible = !ride && cam !== 2;
    rider.visible = ride && !inCar() && cam !== 2;
    sedan.visible = !ride || !inCar() || cam !== 2;
    passenger.visible =
      ride && !inCar() && job === 1 && step === 1 && !waypoint;
    if (ride) {
      motor.position.copy(player);
      if (!inCar()) {
        for (const wheel of bikeModel.userData.wheels)
          wheel.rotation.z = -drive.travel / 0.344;
        rider.rotation.x = drive.pitch * 0.65;
        rider.position.y =
          Math.sin(drive.travel * 2.8) *
          0.009 *
          Math.min(1, Math.abs(speed) * 0.1);
      }
      motor.rotation.order = "YXZ";
      motor.rotation.x = drive.pitch * 0.35;
      motor.rotation.y = -heading;
      motor.rotation.z = drive.lean;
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
      l.g.visible = l.home.distanceTo(player) < (low ? 54 : 86);
      if (!l.g.visible) continue;
      const phase = clock * 0.41 + l.i;
      let move = Math.sin(phase) * 3;
      l.g.position.copy(l.home);
      l.g.position.z += move * Math.cos(l.angle);
      l.g.position.x -= move * Math.sin(l.angle);
      l.g.position.x += Math.cos(l.angle) * l.dodge;
      l.g.position.z += Math.sin(l.angle) * l.dodge;
      l.g.position.y = l.placed ? 0.14 : 0.02;
      l.g.rotation.y = -l.angle + (Math.cos(clock * 0.41 + l.i) > 0 ? pi : 0);
      if (!l.placed && world.blocked(l.g.position.x, l.g.position.z))
        l.g.visible = false;
      const stride = Math.abs(Math.cos(phase));
      l.g.position.y += 0.028 * stride * Math.abs(Math.sin(move * 4));
      walk(l, move * 4, 0.41 * stride);
      if (clock < l.greeted) {
        l.g.rotation.y = Math.atan2(
          l.g.position.x - player.x,
          l.g.position.z - player.z,
        );
        l.limbs[0].rotation.x = 2.48 + 0.25 * Math.sin(clock * 8);
      }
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
    const a = heading + look + (ride && cam !== 2 ? -drive.yaw * 0.105 : 0),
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
    const fov =
      (camera.aspect < 1 ? 71 : 58) + Math.min(Math.abs(speed) * 0.27, 9);
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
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
    if (ride && !inCar() && cam !== 2) camera.rotateZ(-drive.lean * 0.09);
    sky(player, heading, period, ride);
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
    sound.engine(Math.abs(speed), ride);
    let j = jobs[job],
      dist = distance();
    let projected = target().clone().setY(1.3).project(camera);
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
    $("pin").hidden = dist < 7;
    $("distance").textContent =
      dist < 1000 ? Math.round(dist) + " m" : (dist / 1000).toFixed(1) + " km";
    $("task").textContent = waypoint
      ? "Reach the marker"
      : job === 3 && step
        ? "Hits " + hits + "/3 · HP " + hp + " · " + Math.ceil(remaining) + "s"
        : j.steps[step] + (step ? " · " + Math.ceil(remaining) + "s" : "");
    $("action").textContent =
      !waypoint && dist < (job === 3 ? 3.7 : 7)
        ? "E · " + (job === 3 && ride ? "Get off" : j.actions[step])
        : locals.some((n) => n.g.visible && n.g.position.distanceTo(player) < 4)
          ? "E · Talk"
          : "";
    let v = Math.round(Math.abs(speed) * 3.6);
    $("speed").hidden = !ride;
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
      const line = map.routes.line;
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
      $("cue").textContent = dist > 15 ? turnText : "";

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
    if (!low && frames > 100 && frames < 220) {
      if (dt > 0.04) slow++;
      if (slow > 95) {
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
    bootArea = false;
    if (!manual) debt += dt;
    while (debt >= 1 / 60 && !paused) {
      tick(1 / 60);
      debt -= 1 / 60;
    }
    if (!world.loaded.size) return;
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
        ride,
        car: inCar(),
        period,
        heading,
        lean: drive.lean,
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
