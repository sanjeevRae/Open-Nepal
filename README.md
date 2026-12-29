# Open Nepal

A single-player Three.js / TypeScript driving prototype. Play as Bhattay Dai, collect a momo order, deliver it while it is hot, then take a passenger or carry medicine. Earn rupees, try a sparring challenge or set a custom destination. Job selection resets your position near the pickup. Only cash persists locally.

## Run

Use Node 22.12+ or 24. Run `npm ci` and `npm run dev`. Use `npm run build` for strict type checking and a static release in dist. Run `npm run preview` to serve it locally. Requires WebGL 2 and DecompressionStream. No game server, API keys or player requests to map services. Serve via HTTP, with .bin as ordinary binary files and no extra gzip header for the internal compression.

- WASD / arrows to drive, reverse or walk. Space brakes. Slow down at a gold waypoint and press E to interact. The bike assists braking near pickups.
- F exits or enters the nearest parked vehicle. V changes between a bike and a hatchback when stopped. C cycles chase, wide and first person. Drag to look. R resets on a nearby road. H honks and M toggles audio.
- Tab opens the map. Pick a destination, travel to a district or choose a job. Escape pauses. Sound starts disabled. The pause menu has a quality switch.
- On touch screens hold the steering and throttle arrows, use the down arrow to brake and reverse, tap the bike to get on/off and tap the prompt to interact. Change vehicles in Pause. Landscape recommended.

## Data & credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The adapted database is in public/map. See tools/sources for osmnepaldata GitHub repository numbers, archive names and SHA256 hashes. The Kathmandu and Lalitpur archives are dated September 2023. They are historical, incomplete extracts. This is a game, not navigation software.

To rebuild from scratch use a fresh private cache outside the checkout. Install Python packages ijson, shapely (2.x), numpy and Pillow. Run `python tools/extract.py ../osm-cache`, then `python tools/tiles.py ../osm-cache`. Only load pickle caches you generated yourself. Use `python tools/sky.py` for the procedural skyline and `python tools/materials.py` for the plaster, stone, asphalt and wetness maps. Rebuilding map data is optional.

Each .bin is gzip-compressed JSON. index.bin contains tile keys, an overview of connected road and river segments and the buffered boundary. A tile contains road segments, house polygons, river segments and park polygons. Paths use interleaved integer X/Z pairs in half metres east and south of 85.32 E, 27.70 N. Lines start with an estimated width in metres. Shared road vertices survive simplification. Buildings use exterior outlines. The NH39 / H16 segments define the buffered perimeter including some surrounding blocks. The game streams 240 m tiles and batches meshes at runtime. Road widths, building heights, facades, trees, people, landmarks and traffic are illustrative. The starting market and roadside shrine are fictional set dressing. The skyline is synthetic and the drivable surface is flat. No paid assets or voice service. Fonts, icons, Three.js and map notices are in public/licenses.

## Design and release plan

1. Current slice: interactive Swayambhu market, bike and car handling, walking, local jobs, traffic on Ring Road, simple NPC dialogue, map streaming, warp and recovery. Fixed 60 Hz kinematic movement uses footprint tests and simplified vehicle contacts. Gold pins mark goals. The map and minimap use a shortest-path tree where streets connect. Routing ignores one-way rules, grades and obstacles. A custom courtyard replaces the generic extrusion at the Chabahil Stupa footprint. Choose the map, Travel to district, then Chabahil. Timers and sparring health trigger retry. Job choice allows replay.
2. Road fidelity: check NH39 gaps, divided carriageways, bridge elevations, service lanes, hydrology and junction topology against a new OSM export. Import licensed elevation data. Add map matching and left-driving route guidance. Verify a continuous circuit in both directions.
3. Art: collect licensed street and architectural references with local review. Replace generic facades, synthetic skyline, placeholder landmark approximations and modular characters with surveyed meshes, PBR materials, LODs, animation clips and custom signage. Prioritize Swayambhu, Patan, Kalanki and Koteshwor. Add statues and accurate shrine grounds. Bake lighting and optimize texture atlases.
4. Simulation: add swept collisions, suspension, grade-aware braking, lane following, pedestrian crossings and interactive interiors. Expand stories, localized dialogue, progression and opt-in Nepali voice recordings. Current ambient actors have simple paths and no autonomous decision-making.
5. Reliability: test physical Android and iOS devices and integrated GPUs. Target sustained 30 fps mobile and 60 fps desktop, monitor memory during long drives, move mesh compilation to workers and tune tile budgets. Add offline caching, accessibility options, controller support and saved positions. Recheck map and asset notices each release.

## Verification

Run `npm test` with the dev server on 5173 and `node smoke.mjs` with the preview server on 4173. Both use Playwright and a local Chromium executable (override CHROME). The first uses deterministic dev-only stepping with keyboard and touch input for the vehicle switch, dismount, delivery, reward, pause, timeout, retry, sparring and map checks. The second uses the production clock, visits Koteshwor and Chabahil, changes screen dimensions, verifies acceleration and saves captures to qa-output. Chromium software WebGL checks do not predict phone frame rates. Pathao and medicine jobs, other browsers, all intersections and a full loop still need playtesting.

## Static hosting

The public source branch is main. Publish only the contents of dist to gh-pages at its root with .nojekyll, using GitHub Pages branch deployment. Verify the HTTPS entry, index.bin and a tile plus the browser smoke test before announcing a release. No billing service is required.
