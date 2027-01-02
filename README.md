# Open Nepal

[Play Open Nepal on GitHub Pages](https://sanjeevrae.github.io/Open-Nepal/)

Explore Kathmandu, Lalitpur, Kirtipur and Bhaktapur as Bhattay Dai on foot or in one of 16 playable vehicle types. This single-player Three.js game has eight replayable jobs including a missing satchel, a two-stop tea delivery, a passenger ride and sparring. Select a job to travel to its starting point. Open Heritage to climb Swayambhu, hike through the forest or walk the Boudha kora. Finish a walk for Rs. 250 or inspect a landmark for a first-visit stamp and Rs. 100. Your cash, stamps, unlocked paint, topi color, introductions, quiz wins, audio preference and lighting persist in this browser.

## Walk to a place

Open **Tab** or tap the minimap. Search for a street, landmark, school, hospital or other named place and choose **Walk**. Use **More results** to see the next matches. Walk ends the current job and starts free roam at a public approach. Routes and the existing facility visits are still available. Buildings with no modeled interior stay solid.

**Pause → City sights → Narayanhiti · Garden gate** starts at the south entrance in P17. Walk around the fountain and use either side path past the steps to reach the palace in O17. Walk through the portico into the inner court or choose **Narayanhiti · Palace courtyard** to start outside the palace. The two supplied models are fitted to the mapped grounds. Openings and the covered passage are gameplay adaptations.

**P → Sudeep · Shady regular** takes you to Ring Road. Press **E** or tap his name, accept his invitation and follow him to the blue Jun Tara sign. Talk to him there to share raksi, choose chiya or leave. The first two choices reveal a tip about the garden.

With Vite running on port 5173, run `node walk-check.mjs` to test Sudeep’s invitation, the walk from the garden through the palace gate, and map search on a phone-sized screen.

## Roadside locations

Use **Pause → City sights** to visit the traffic police booth near Gaushala (Q23), the east junction at Swayambhu (P10) or the signals near Ratna Park (O16). **T** cycles the lighting. Traffic follows timed green, amber and red signals, with a one-second clearance interval between directions. Players can drive through a red light.

The additional placements in `public/map/fixtures.bin` are estimates from road widths, junctions, mapped lots and open space. They include 72 police booths, 405 signal masts, 6,124 solar streetlights and 2,231 transformer poles. At 59 booths the verge also fits a barrier and two cones. Beside 41 shelters there is room for the supplied trees and grass. The game streams these separately from original fixtures and uses the existing pool of four nearby lights at dusk. The three shelter designs have 60 cm more headroom above their original benches.

Run `python tools/fixtures.py` from the project root with the clearance tool dependencies after changing the road data or model dimensions. The generator reserves the existing market, entrances and building footprints. It never edits the houses. Timings and roadside locations have not been field surveyed.

## Wheelies and drifts

* **Motorcycles and scooters** — hold **W + X** on a straight stretch. From about 15 km/h the front lifts around the rear axle. Release **X** to settle or use **Space** to brake.
* **Cars, SUVs, buses, trucks and other enclosed vehicles** — accelerate past 20 km/h, hold **X** and steer with **A** or **D**. Straighten up and release **X** to recover grip. Long vehicles slide at a smaller angle and need more room.
* **Touch** — hold **Wheelie** or **Drift** to accelerate at the same time. Steer with your other thumb. A counter shows the distance of the current move. Mission stop assistance takes priority near a delivery.

Use **Pause → City sights** for Kamalpokhari’s south walk and pavilion, Shahid Gate, the army building at Bhadrakali, the shop houses and homes near Gwarko. Five supplied building designs replace 78 selected footprints. The pond and gate use mapped locations with adapted dimensions. The pavilion, planting and character placement are artistic choices. Vehicle and pedestrian checks cover moving traffic, parked vehicles, residents, displaced drivers and street dogs. At Shahid Gate, leave the vehicle outside the memorial island and continue on foot.

Run `node stunts-check.mjs` for the controller and swept collision tests. With Vite on port 5173, run `node stunt-road-check.mjs` for keyboard, touch and braking tests, and `node ride-check.mjs` for crashes, ownership, the flyover and pedestrian clearance.

## Streets and residents

Open **G → G29 → Walk here** for the shopfronts in Budhanilkantha. Try **C09** for courtyard planting, **E10** for a ride through Goldhunga and **Q15** for tight turns around Asan. On a phone, tap the minimap to open the grid. Choose **Pause → Meet locals** to meet Baje as Dawa, Boju as Aama, the college student as Meena and the conductor as Prakash. Walk to the summit of Swayambhunath to see the carved lions, bells, small chaityas and monkeys.

The street renderer fits instanced Blender models to nearby mapped building edges. It adds casements, balconies, shutters, shop displays, gates and rooftop features. The detail radius is 49 m in Lite, 82 m in Eco and 104 m in High, subject to a budget per frame. Eco and Lite project building shadows onto nearby roads and ground. The supplied rows of planters and trees are split at mesh boundaries so individual plants can fit selected gardens. Existing trees remain elsewhere. These are illustrative designs based on mapped lots. Facades, tenants, planting and shrine layouts are artistic approximations.

Run `blender -b --factory-startup --python-exit-code 1 --python tools/model_bays.py` from the repository root to regenerate `public/street-bays.glb`. The character and animal GLBs in `public/local` came without skeletons. The game fits the supplied surfaces to bones at load time. Folded arms, carried items and seated dog poses have limited motion. Sita and Laxmi share a model with different sari colours. The intact couple also appears in Patan.

Vehicle movement and traffic use a swept, oriented rectangle against mapped walls. The checks include the front, rear and rotating corners. Parking requires clearance for the vehicle body. Large vehicles may need a wider road. Run `node walls-check.mjs` for the geometric tests, then `node street-check.mjs` against the Vite development server to exercise portrait touch controls and streamed models.

## Personal bikes and helmets

Start on the Bullet or, on foot, choose **Pause → Park a vehicle nearby → My scooter**. **Enter** or the touch vehicle button plays the helmet and mounting sequence. On dismount, the rider steps down, lifts off the blue STUDDS helmet and puts it on the seat. The helmet is separate from Bhattay’s character model.

When a motorcycle or scooter falls, the rider gets up, walks to the handlebars and lifts the bike before mounting. Move to interrupt the walk. Go back to the fallen bike and press **Enter** to try again. Bicycles and cycle rickshaws use independently rotating rims, spokes and tyres fitted by `tools/pedal.py`.

The helmet stays with its own vehicle. Motorcycles and scooters taken from traffic, and blue scooters found parked in the street, have no player helmet. This still applies after getting off and back on. **V** continues to switch the personal Bullet and taxi when stopped.

The supplied helmet is simplified and compressed for WebGL with its original colour, surface and normal maps. See `tools/helmet.mjs` for conversion. The supplied blue scooter uses the same rig for the player and traffic. The street version shares one lower-detail mesh across parking spots. See `tools/fleet.py` for the scooter conversion. The original street model in `west.glb` is a fallback if the download fails. With Vite running on port 5173, test with `node helmet-check.mjs` and `CLASSIC=1 TOUCH=1 node helmet-check.mjs`. Use `SCOOTER=1 node fleet-release.mjs` with the preview server or a published URL.

## Driving around Kathmandu

NPCs drive the ambulance, black SUV, white SUV, red SUV, local bus, red bus, microbus, police pickup, cargo truck and Safa Tempo. They also ride the Hero motorcycle and pedal the bicycle and cycle rickshaw. Look for parked vehicles near the kerb. To try any of these 13 models, get off your current vehicle, stand in a clear area and choose **Pause → Park a vehicle nearby**. The choice stays selected until you board it or move out of range.

Press **Enter** or tap the vehicle button beside a parked vehicle to approach, open the door or mount, and take control. The **Take** prompt on an occupied vehicle signals the driver to brake, then your character walks to the driver's side and pulls them out. A driver has a 35% chance of trying to reclaim the vehicle. Drivers on foot can chase for up to six seconds. Leave a 12 m gap to get clear. Drivers cannot reclaim moving vehicles. **Enter** cancels the approach or gets you out once seated.

Drivers follow left-hand lanes and slow for traffic, crossing vehicles and the player on foot. Oriented vehicle footprints prevent cars driving through each other. Drivers leave at least 2.85 m of following space in ordinary stopped queues and pull away in sequence. A long queue or a blocked lane can still stop traffic. Nearby NPC taxis use the full taxi model. The distant taxi has separately baked vertex colours to keep its paint intact.

The fleet uses the original 12 supplied GLBs plus the Hero motorcycle. Dimensions, axles, seats and door cuts are fitted estimates. The game uses procedural animations on single-piece source models. Some door seams and contact points may be visible during entry. See `tools/fleet.py` for the conversion steps and file names. It needs the original models, NumPy, Node, sharp and gltfpack.

Run `node traffic-check.mjs` with Node 24 for vehicle spacing, crossing and approach tests. With Vite on port 5173, run `node fleet-check.mjs` for all models and `TOUCH=1 node fleet-check.mjs` for a touch sample. After a production build, run `node fleet-release.mjs` against the preview server on port 4173 or pass the published URL to compare assets and drive the white SUV.

## Bullet and inDrive taxi

Stop, then press **V** or choose **Pause → Switch to taxi**. Press **Enter** to stop and get off. On foot, **Enter** walks you to the closest vehicle within eight metres. Bhattay swings a leg over the Bullet or opens the taxi door and slides into the seat. Press **Enter** again while approaching to cancel. Movement keys or the touch stick also cancel the approach. If all vehicles are farther away, Enter calls the bike over first. On touch screens, use the vehicle button. The passenger and delivery bag use the Bullet’s rear seat. Manish’s garage changes the fuel tank paint.

The two supplied models arrived as single meshes. `tools/vehicles.py` lists the steps to prepare the three browser assets, correct the axes, split out the moving parts and retain the material maps. The Bullet’s spokes and rims rotate inside the tyres because the original tread and mudguards share geometry. The front assembly steers together. The game fits tinted glass to the sedan and brightens the existing tail lamps under braking. If a vehicle file fails to load, the game can still start with the previous vehicle.

With the dev server running on port 5173, run `node boarding-check.mjs` and `TOUCH=1 CLASSIC=1 node boarding-check.mjs` for entry and exit checks. After `npm run build`, run `npm run preview` and then `node vehicles-release.mjs`. To test a deployment, pass its URL as the first argument. This checks the bundle and model bytes, acceleration, braking, vehicle changes, exiting and re-entry on desktop and emulated touch.

## Bhattay and the older districts

Bhattay is the only player character. Old Classic saves keep their progress and load Bhattay automatically. Riding, walking and recovering from a fall use the same model. If the model fails to download, the game retries automatically and offers **Retry Bhattay** if the connection is still unavailable. The `CLASSIC=1` tests simulate a save from before this change. The supplied static mesh was simplified and fitted to a 12-bone skeleton for the existing movement solver. It has head motion but no facial animation clips. See `tools/bhattay.py` to reproduce the optimized file from the original mesh.

Bhattay walks at 1.8 m/s. Hold Shift or push the stick to its edge to sprint at 6.75 m/s. Distance travelled controls the stride. The knees follow the shoe contact points as weight rolls from heel to toe, with brief double support when walking and a flight phase when running. The jump leads with the forward knee. These motions run procedurally in Three.js. With the dev server on port 5173, run `node movement-check.mjs` to check the skinned wrists, ground contact, sprint, takeoff, landing and return to idle. The same check verifies that Bhattay returns to his normal stance after falling from the scooter, Hero motorcycle or bicycle.

### Street and monument details

Press **G** and choose **Walk** at B25 for the stone lane at Khadka Bhadrakali, P15 for Lut Chok or K08 for Buddha Chowk. Open the minimap and choose **Travel to district** for the arches and memorial busts at Shahid Gate, the stone towers of Krishna Mandir, or the carved timber screens at Nyatapola and Kasthamandap.

Try **G → W06 → Walk** for Maitri Nagar or **G → AD20 → Drive** for the Satdobato area. At **Z29** in Kaushaltar, ride under the pedestrian bridge or climb the stairs from the outer footpaths. Search **Hakha Marg** or **Yala Mula** for AA19 in Patan. On touch devices, open the minimap and choose **Explore 1,024 tiles**.

The street renderer uses 590 usable views from three supplied archives (11, 294 and 285). For 98 more tiles, it interpolates colors from at least two adjacent references. The other 336 tiles use the map and default materials. The third archive spans V16 through AF32, with 326 folders and 285 images. Missing views retain the underlying streets and buildings. The references guide entrance colors, planting, and paving for untagged lanes. Street widths, routes and building footprints come from the map data. Tagged surfaces, special buildings and authored shopfronts take priority. The placement of shops, fabrics and street furniture is illustrative. Neither the archives nor their images ship in the game.

With Python, Pillow, NumPy and Shapely 2 installed, regenerate from the packed map and original archives in order.

```sh
python tools/frontages.py account1.zip account2.zip account3.zip
python tools/streetscape.py account1.zip account2.zip account3.zip
python tools/meadows.py
node frontages-check.mjs
```

Hillside parks use the terrain’s 10 m grid to keep grass below roads. At AD20 the building beside the bend uses the same adjusted outline for drawing and collisions. The generators fit 10,807 shopfronts and 12,937 street sections to the map and identify 28,002 candidate front walls and 6,093 lane ends. The check runs without the archives. With the development server on port 5173, run `node south-check.mjs` for eight southern stops, `TOUCH=1 node south-check.mjs` for two touch arrivals, and `node grid-sweep.mjs` for all starts. After `npm run build`, `node streets-release.mjs <site-url>` compares the JavaScript, street data and GLBs with the local build and tests the public desktop and touch controls in Chromium. Set `GRAPHICS_TIER=Lite` for software rendering.

## West Kathmandu

Press **L**, or open **G → West tour**. On a touch screen use the minimap, **Explore 1,024 tiles**, then **West tour**. Pick **Walk** or **Drive** at any of ten stops. **Start 10-stop ride** takes your current vehicle to Machha Pokhari. Follow the gold navigation line through Balaju, Kimdol and Tahachal to Kalimati Market. Reaching each stop sets the next destination. Starting a different journey ends the tour. **Walk at the stupa** takes you directly to the Swayambhunath courtyard.

The western streets use 13 OSM way references and nearby major roads. The generator fits signs and shutters to street-facing building edges, leaves breaks in the kerbs for intersecting roads and fits stalls along service roads inside the mapped Kalimati market. Three conflicting footprints are trimmed back to the road edge. The road survey and buildings supply the layout. The screenshots guided the visual design of streets, overhead cables and shopfronts. Store names, stall locations and most individual facades are illustrative. The stupa’s four eye panels use an attributed photograph, with the separate licence in [swayambhu-eye.txt](public/licenses/swayambhu-eye.txt).

To regenerate the street layout, run `python tools/west.py /path/to/survey.gz` using Shapely 2 and the matching survey from `tools/survey.py`. For the original models run `blender -b -t 2 -P tools/west_models.py` with Blender 4.3. Both outputs are included. Playing requires neither tool.

With the dev server on port 5173, run `node west-check.mjs`, `TOUCH=1 node west-check.mjs` and `node west-route.mjs`. The last test streams the neighbourhood along each leg and checks the road centreline at intervals of at most 50 cm. Run `node grid-sweep.mjs` then `python tools/west_progress.py /path/to/tiles.csv` to produce a 1,024-row status file in `qa-output/west/progress.csv`. For performance measurements after a build use `TILE=K12 BENCH_LABEL=west-production node grid-perf.cjs`.

## Explore the Kathmandu grid

Press **G**, or tap the minimap and choose **Explore 1,024 tiles**. Select a square, move with the arrow keys on the grid, or search by neighbourhood or tile ID. Try I19 for Ring Road, O09 for Swayambhu, B02 for open ground and Z19 for Patan. **Walk here** parks your current vehicle nearby. **Drive here** brings it with you. **Set route** leaves you in place with directions. Each option switches the current job to free roam. Outside the grid, the surrounding valley remains accessible.

The 32 × 32 reference grid spans about 12.0 × 13.7 game km. Its boundaries use midpoints between supplied coordinates. The imagery is offset, so the game draws the map from OSM. The grid shares 2,958 existing 240 m cells. It preloads each district's bundles and builds nearby geometry in detail. It also generates terrain cover for cells without a bundle. There are 981 road starts and 43 off-road starts. A road start requires a suitable clear segment inside the tile. Some areas have paths or narrow lanes only.

From a Ring Road start the routing graph reaches 967 destinations by road. The walking graph adds 21,585 segments, including footpaths and steps, reaching another 14 starts. Dismount for walking directions to those places. The 43 open-ground destinations support direct travel with a walking or vehicle start. Their route buttons stay hidden. These counts describe graph connectivity, without one-way rules, legal access or bridge-level checks.

Open **Pause → Graphics** to cycle High, Eco and Lite. Lite reduces the 3D render resolution to 60% on each axis, doubles the terrain sampling interval and removes distant detail earlier. The HUD stays at the original resolution. A manual choice is saved on this browser. Geometry for collisions stays indexed in 32 m buckets independently of what the camera sees.

The new travel menu needs no screenshot archives. To rebuild the inventory, use Python 3 with NumPy and Shapely 2 to run `python tools/grid.py /path/to/report/tiles.csv` alongside the Phase 0 streaming.json file. Keep the grid labels and IDs stable when adding references. The generator checks each launch lane against building and water geometry. The game also checks for blocked positions after loading nearby geometry.

### Phase 1 checks

Run the dev server on port 5173, then run `npm test`, `node grid-check.mjs` and `TOUCH=1 node grid-check.mjs`. The grid suite checks each ID, coordinate, ground elevation and permanent collision mask, followed by sample journeys in Chromium. It writes screenshots and a start ledger to qa-output/grid. Run `node grid-sweep.mjs` to stream the neighbourhood around each of the 1,024 starts into a second scene, exercise walking and vehicle motion, and check routing. This checks the game geometry without submitting every location to the GPU. Run `node grid-perf.cjs` and `LITE=1 BENCH_LABEL=lite node grid-perf.cjs` after building to compare three timing windows at I19 using the production bundle on a temporary loopback server. Run `python tools/ring_check.py` with NetworkX, Shapely 2 and Node 24 for the separate steering test. It derives an undirected circuit from the packed Ring Road segments, follows it with the vehicle model at 4 m/s, and checks the resulting traces against building footprints. This simulation excludes live traffic, props, road rules and rendering.

## Street encounters

Press **P** or choose **Meet locals** from the job or pause menu. Selecting a name ends your job and takes you to the market on foot. Press **E** or tap the name beside you to talk. Each resident has a different spoken introduction and return greeting. Ask the follow-up question for another spoken response in Nepali with English context. You can also walk up to residents during play.

| Resident | What you can do |
| --- | --- |
| Aarav | Start the forest ascent at Swayambhu |
| Maya | Buy momos or pick up a delivery |
| Dawa | Hear the valley legend and go to the 365 steps |
| Sita | Choose a topi color or help find her satchel |
| Manish | Recover a broken motorcycle |
| Meena | Take two postcards at Boudha |
| Prakash | Find the garage and change your bike finish after the rescue |
| Aama | Recover stamina or start a medicine run |
| Jenish | Give him a ride |
| Laxmi | Order tea or deliver flasks |
| Pemba | Practice sparring and dodge his counter |

Use **P → School students** to meet the pair near Durbar High School. They pause when you approach. Choose **P → Monkeys** and press **E** on foot to give one fruit. Jumping or riding a bike past them can trigger a short chase. Dogs may chase a nearby bike above 25 km/h. Animals stop at a safe gap or give up and return. The Swayambhu heritage climb tracks steps and metres gained.

Find Moti and Kali around the market and Seti near Boudha. You can pet them or ask one to follow you on foot. Dogs head home if you ride away or leave them behind. Pigeons scatter as you approach and return to the ground.

## Jobs and rewards

- **Roadside Rescue** pays Rs. 600. Walk to Manish, listen to his description of the breakdown, choose tools at the workshop and help him check the bike. Completing it unlocks five bike finishes under Pause → Manish’s garage.
- **Boudha Postcards** pays Rs. 550. Meet Meena and walk to the two gold markers. Press E or tap the prompt to preview a postcard. Retake it or keep it, then bring both back to Meena. The photos come from your current viewpoint with automatic framing. Tap the two photos on the completion screen to save them before closing. Photos stay in this browser and are not uploaded.
- Ask pedestrians for a local quiz. Each of three topics pays Rs. 75 on the first correct answer. On foot, approach a fallen pedestrian to check on them and help them up.

## Run

Use Node 22.12+ or 24. Run `npm ci` and `npm run dev`. Use `npm run build` for strict type checking and a static release in dist. Run `npm run preview` to serve it locally. Requires WebGL 2 and DecompressionStream. No game server, API keys or player requests to map services. Serve via HTTP, with .bin as ordinary binary files and no extra gzip header for the internal compression.

- WASD / arrows to drive, reverse or walk. Space brakes when driving. On foot, drag to turn the camera, hold Shift to sprint and press Space to jump. Buy tea or momos at the market carts to replenish stamina. Slow down at a gold waypoint and press E to interact. The bike assists braking near pickups. Press N near a pedestrian to greet them or E when their name appears.
- Enter or the Walk button brakes and gets you off. On foot, Enter walks you to a nearby vehicle or calls your bike. Hold the accelerator through a pickup or press it again to keep driving. V switches between the Bullet and the taxi when stopped. C cycles chase, wide and first person. Drag to look. R resets on a nearby road. H honks and M toggles audio.
- J opens 19 heritage stops. Gold diamonds on the city map open nearby stops. Tab opens the map. Search 1,703 street names, pick a destination, travel to a district or choose a job. Setting a destination ends the active job. Press T to cycle through late afternoon, midday and twilight. Escape pauses. Audio unlocks on first input unless muted. The pause menu has a quality switch.
- On touch screens hold the steering and throttle arrows, hold the down arrow to brake and press it again from a stop to reverse, tap the bike to get on/off and tap the prompt to interact. Use Pause to change vehicles, adjust lighting or greet a pedestrian. On foot, push the stick to its edge to run and tap the up arrow to jump. The temple icon opens Heritage. Landscape recommended.

## Kathmandu Valley edition

Press Tab or tap the minimap. Travel to district opens the landmark list. Drag to orbit on arrival and move to return to street level. Press T to change the lighting. The search box and quick links set routes, ending the current job. Select School, College, University, Hospital or Clinic to see nearby results. Choose Route to drive there or Visit to travel to a nearby road. Blue map shapes indicate education and green shapes indicate health facilities in the District and Local views. Valley, District and Local change map scale. The separate Google Maps, Street View and Earth links open the current projected location externally. Coverage and positional accuracy vary.

### Geography and art

The 26 km square is centred 2.5 km east and 1.5 km south of 85.32 E, 27.70 N. It includes Kathmandu, Patan, Kirtipur and Bhaktapur. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The distributed adapted database is in public/map. Source hashes, terrain, material and license details are in public/licenses/map.txt. The three Asphalt 02 maps from Poly Haven are CC0. The four facade patterns in valley-fronts.webp are original AI-generated tile artwork. Meshes and site reconstructions are original approximations.

The base OpenStreetMap database includes 445,393 building footprints, 18,752 tagged heights or levels, 439,832 road and path segments, 15,554 watercourse segments and 3,293 open-space or water polygons. The renderer makes substitutions at the fictional starting market and at selected heritage sites. Search includes 2,256 named places plus 3,602 named education and health records, including duplicates. Geographic coverage is bounded, omits relation-only shapes and depends on the completeness of OSM tags. Sites outside the window, interiors, full conservation detail, exact sculptures and faithful replicas of individual facades are beyond this build. Many structures use repeated textures and estimated heights. Statues use representative designs. The road graph ignores one-way restrictions and grade separation. Some roads may overlap structures or waterways. This game is unsuitable for navigation.

Nyatapola, Changu Narayan and other valley locations complement the heritage walks. The game includes a separate layer of [Google Open Buildings v3](https://sites.research.google/gr/open-buildings/) polygons under ODbL 1.0. There are 65,349 additional footprints in 6,928 streaming cells. No Street View or Google Earth imagery is bundled.

### Valley terrain and additional buildings

Try **G → G29 → Walk here** in Budhanilkantha or **G → C09 → Drive here** in Tarakeshwar to see new buildings. The **G** travel grid shows an approximate elevation for each start. The map shading and the game terrain share a filtered 40 m grid made from 64 Tilezen Terrarium tiles. The atlas shows the uncompressed relief. Gameplay scales elevation differences to 48% and blends the central city into the original hand-built grades over 1 km.

Infill uses Google's 0.789 cutoff for 90% estimated detection precision in cell 39f. This is a regional estimate. It does not guarantee accurate outlines, heights or positions. The compiler keeps clear of mapped buildings, roads, footways, open spaces, protected sites and travel starts. It appends the remaining shapes at load time, keeping all existing building indices intact. Each row in `public/map/infill.bin` contains a height in decimetres followed by alternating X and Z coordinates in half metres. Heights are inferred from size and the buildings use the game's existing materials and collision system. The separate approaches.bin file ties 24,403 street-facing walls to nearby lanes with illustrative paving. Entries are keyed by cell and supplemental building index. Each holds a wall index, curb X and Z in half metres and half the path width in decimetres. Rebuild it whenever you replace infill.bin.

The game loads corrections from `public/map/clearance.bin` before constructing the buildings. Each cell maps original indices to replacement rings in metres. An empty ring suppresses a duplicate or an unusable remnant. Rendering and collision use the same ring at all detail levels. This preserves the base files, street indices, and the 164 custom lots. Heights and flags on the retained portions still come from the existing records. A shared wall alone does not trigger a correction.

Rebuild clearance after changing footprints, lane geometry, the West Kathmandu setbacks or the model placements. The script checks neighbouring cells and doorways and landmark approaches, and verifies the rounded output against the road corridors. The widths of through lanes, pedestrian paths and door approaches are gameplay estimates. It skips tagged bridge segments and retains the largest usable part of a split lot. With Vite on port 5173, run `node clearance-check.mjs` to walk formerly blocked streets, test remaining walls and check custom entrances. Run `node grid-sweep.mjs` for all travel starts.

**Pause → City sights** opens 31 destinations. Use **E** at a bus shelter to choose a destination or at a food stall to order. To try the Hero motorcycle on foot, select **Pause → Park a vehicle nearby** and press **Enter**. A displaced driver can flee or chase you and reclaim a stopped vehicle. After a two-wheeler fall the character stands up, walks back and remounts. Use movement controls to cancel the return. See [adding a neighbourhood model](tools/local-assets.md) for the model workflow.

### Swayambhu

Open **Map → Travel to district → Swayambhunath** to orbit the stupa. Press **Enter** to dismount and walk towards the prayer wheels. Use **E** or tap **Turn prayer wheels**. Choose **Harati Shrine** to walk in past the guardian lions. **Swayambhu East Gate** starts on foot at the entrance. For the guided climb, open **Heritage → Climb the 365 steps**. **Buddha Park** takes you to the three statues west of the hill.

The summit, gate and park adapt the two supplied Swayambhunath HTML scenes. Their models use the game's coordinates, lighting, movement and collision system. The hill keeps the original climb and forest routes. The summit and park models are scaled to the available terrain and the mapped statue footprints. This is an illustrative reconstruction.

### Patan

Open **Map → Travel to district**. Start on **Chha Baha Jagmadu Pukhu Marg** to ride along the pond, or choose Mahapal Road, Mangalbazar Marg, Okubahal · Rudrabarna Road, Sundhara Okubhal Street or Mahabouddha Marga. Press **T** twice from the initial lighting to see the streetlights at twilight. For a closer look at Mahabouddha Temple, Rudra Varna Mahavihar or the Yog Narendra Malla Column, choose the landmark directly and press **Enter** to walk.

The Patan scenery uses mapped street lines, building edges and the pond boundary. Shop names, merchandise, lamps, cable runs and trees are illustrative. The three landmark models approximate their real counterparts. Rebuild src/patan.json when changing the map tiles. The generator uses way IDs and directions from the Nepal extract listed in the credits.

### Streets and heritage squares

Open **Map → Travel to district** and choose Nyatapola Temple, Kasthamandap, Krishna Mandir, Dharahara or Shahid Gate. Drag to orbit. Press Enter to get off the bike and walk. In the arrival view, the external Google Earth link targets the site and the Street View link requests a nearby panorama looking toward it. Availability depends on Google's coverage. [Google's guidelines](https://about.google/brand-resource-center/products-and-services/geo-guidelines/) restrict using their imagery to create game geometry.

The original meshes in src/squares.ts use architectural references for [Nyatapola](https://en.wikipedia.org/wiki/Nyatapola), [Kasthamandap](https://en.wikipedia.org/wiki/Kasthamandap), [Krishna Mandir](https://en.wikipedia.org/wiki/Krishna_Mandir,_Patan), [Dharahara](https://en.wikipedia.org/wiki/Dharahara) and [Shahid Gate](https://en.wikipedia.org/wiki/Shahid_Gate). Proportions, statue design, courtyard paving and decorative details are approximations. The model of Nyatapola follows the 33.23 m reference height and its rotated OSM footprint. The OSM way for Kasthamandap (183558418) replaces an older narrow rectangle.

The 124 additional mapped open spaces in src/commons.json include Tundikhel and Khula Manch. The game splits them at tile boundaries so adjacent streets load independently.

The additional gzip JSON file public/map/detail.bin contains attributes for 89,467 road segments and 29,169 building records, 28 plaza outlines, 565 crossings, 48 signal locations and 92 oriented rectangles for religious structures. Each record is keyed by the source tile and the feature index within that tile. Road geometry and building rings must match the packed coordinates. Rebuild this file whenever you change the tile data. The schema is in src/survey.ts. Missing attributes use the legacy tags and procedural fallbacks. Signal lights are scenery. Widths change the visible road, with the scripted starting market kept at its existing width. Vehicle routing still uses road classes.

### Rebuilding data

From this folder, with Python packages osmium, shapely (2.x), numpy, scipy and Pillow installed, provide a Geofabrik Nepal PBF and the Google Open Buildings 39f gzip archive linked in public/licenses/map.txt. The terrain script downloads and caches the Terrarium PNGs. Use a fresh scratch directory for raw tiles. The following optional pipeline replaces the bundled map. Use a clean checkout without stale output files.

```
python tools/valley.py /tmp/nepal.pbf /tmp/valley
python tools/points.py /tmp/nepal.pbf
python tools/pack.py /tmp/valley
python tools/commons.py /tmp/nepal.pbf
python tools/survey.py /tmp/nepal.pbf /tmp/valley-attributes.jsonl.gz
python tools/detail.py /tmp/valley-attributes.jsonl.gz
python tools/patan.py /tmp/valley-attributes.jsonl.gz
python tools/relief.py /tmp/terrarium
mkdir -p /tmp/core-city
git archive 08a7bf1 public/map | tar -x -C /tmp/core-city
cp /tmp/core-city/public/map/streets.bin public/map/
python tools/merge_tags.py /tmp/core-city/public/map
python tools/open_buildings.py /tmp/39f_buildings.csv.gz
python tools/approaches.py
python tools/clearance.py
python tools/check_layers.py
```

Keep the legacy site models in src/sites.json. For reproducibility, use a fresh temporary directory and clear old tile bundles before repacking. The imported street names and building tags use the older city data described below.

### House kits and town crowd

The old bazaar (Basantapur, Indra Chowk, Asan) and Durbar Marg have their own house kits in `src/kits.ts`. Every part, sign and shop name is original and made in code. Footprints come from the map. Recorded heights are kept, and houses without one take a height from a mix based on measured houses in the same area. House styles, shop trades, stall positions and the crowd are illustrative, not surveyed. `src/crowd.ts` draws the crowd from the existing character models.

### Core city data and credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The adapted database is in public/map and src/sites.json. See tools/sources for osmnepaldata GitHub repository numbers, archive names and SHA256 hashes. The Kathmandu and Lalitpur archives are dated September 2023. They are historical, incomplete extracts. This is a game, not navigation software.

To regenerate the older city data, use a separate checkout at 08a7bf1 and a fresh private cache. Its tile format differs from the valley bundles. Install Python packages ijson, shapely (2.x), numpy and Pillow. Run the following in order.

```sh
python tools/extract.py ../osm-cache
python tools/tags.py ../osm-cache
python tools/tiles.py ../osm-cache
python tools/names.py ../osm-cache
python tools/heritage.py ../osm-cache
```

Only load pickle caches you generated yourself. The original texture set includes AI-generated storefronts, facades, faces, clothing and a Himalayan sky. The new resident and animal models use the textures supplied with the GLBs. The 65 local Nepali speech clips use phonetic input and Kokoro-82M (Apache 2.0, styles hm_psi, hm_omega, hf_alpha and hf_beta). The speech is synthetic and pronunciation is approximate. The dialogue text provides context beyond the spoken lines. Head motion responds to speech volume. The supplied resident scans have no facial blend shapes. Web Audio synthesizes effects at runtime. The optional `python tools/sky.py` writes a procedural alternative to sky-alternate.webp. Use `python tools/materials.py` for plaster, stone, asphalt and wetness maps. Run `python tools/wear.py` to regenerate the road wear texture. Rebuilding map data is optional.

The avatar uses a skinned garment mesh and three MakeHuman head shapes with texture variants. The walking solver adjusts knees, feet and arm swing with stride and speed. See public/licenses/people.txt for the CC0 assets. With SciPy and NumPy installed, run `python tools/figure.py ../rig` on that directory of four source files. The resulting people.bin is included. For the 40 cast and reaction clips, tools/voices.py takes a directory containing a Kokoro-82M ONNX model (model.onnx), kokoro_onnx/config.json and package/voices with the four style files (.bin). It requires NumPy, ONNX Runtime and FFmpeg.

Each map .bin is gzip-compressed JSON. index.bin contains tile keys, an overview of connected road and river segments and the buffered boundary. streets.bin contains each name and a representative point on its longest extracted segment, expressed in metres. A tile contains road segments, house polygons, river segments and park polygons. Paths use interleaved integer X/Z pairs in half metres east and south of 85.32 E, 27.70 N. Lines start with an estimated width in metres. Shared road vertices survive simplification. The fifth field is an array of heights in decimetres aligned with the building polygons. Each bundle contains up to 4 × 4 tiles of 240 m each. The 10,327 tiles are keyed by grid coordinates. The separate tags.bin maps tile keys and building indices to packed attributes. Bits 0–4 encode levels, 5–6 use and 7–8 roof shape. Projected bounding boxes matched 14,266 of 14,919 legacy records one-to-one. The remaining 653 are preserved in the source history. Styles and unrecorded heights are estimated.

The supplied `3d_nepali_buildings_showcase_generator.html` provided the Newari shop house, hill home, tiled roofs, lattice windows and three-tier pagoda designs. Their adapted geometry in `src/nepali.ts` uses the existing renderer, primitive cache and mesh batches. Look left along the opening market road for the wooden shop house and pagoda. Selected nearly rectangular lots near the heritage areas also use these designs. Boudha combines the three terraces, dome, eyes, 13 spire tiers, valances and rotating wheels from the supplied `photorealistic_3d_boudhanath_stupa.html` with the game's walkway and flags. The dome, hammered gold and harmika canvases are baked into local WebP textures. Walk up to the wall and press E or tap the prompt to turn a set of wheels. All 588 wheels share one instanced mesh.

The starting market and roadside shrine are fictional. Road widths, people, traffic, building finishes and most heights are illustrative. The 80 fitted models in src/sites.json use oriented footprint rectangles. The stupa courtyards, stairs, trails and 36 m hill profile are custom approximations. The central district stays level for the original walks and jobs. Filtered elevation blends in between 4.35 and 5.35 km from the map origin along either axis. Fonts, icons, Three.js and map notices are in public/licenses.

## Design and release plan

1. The current release supports open exploration, local jobs, voiced conversations, heritage walks, district travel and recovery. Bike crashes separate the rider and bike. Pedestrians can dodge, fall and get back up. Fixed 60 Hz movement uses a single-track steering model with grip limits, bike lean, brake pitch, footprint tests and simplified vehicle contacts. Traffic slows when a player blocks its lane. Gold pins mark goals. The map and minimap use a shortest-path tree where streets connect. Routing ignores one-way rules, grades and obstacles. A custom courtyard replaces the generic extrusion at the Chabahil Stupa footprint. Choose the map, Travel to district, then Chabahil. Timers and sparring health trigger retry. Job choice allows replay.
2. Check NH39 gaps, divided carriageways, bridge elevations, service lanes, hydrology and junction topology against a new OSM export. Check heights against local survey data. Add map matching and left-driving route guidance. Verify a continuous circuit in both directions.
3. Collect licensed street and architectural references with local review. Replace generic facades, synthetic skyline, placeholder landmark approximations and repeated body shapes with surveyed meshes, PBR materials, LODs, animation clips and custom signage. Prioritize Swayambhu, Patan, Kalanki and Koteshwor. Add statues and accurate shrine grounds. Bake lighting and optimize texture atlases.
4. Add swept collisions, suspension, grade-aware braking, lane following, pedestrian crossings and interactive interiors. Expand stories, localized dialogue, progression and opt-in Nepali voice recordings. Current ambient actors have simple paths and no autonomous decision-making.
5. Test physical Android and iOS devices and integrated GPUs. Target sustained 30 fps mobile and 60 fps desktop, monitor memory during long drives, move mesh compilation to workers and tune tile budgets. Add offline caching, accessibility options, controller support and saved positions. Recheck map and asset notices each release.

## Verification

See [valley checks](VERIFICATION.md) for the map and landmark tests. Run `node districts.mjs`, `npm test`, `node explore.mjs`, `node residents.mjs` and `node stories.mjs` with the dev server on 5173 and `node smoke.mjs` with the preview server on 4173. All use Playwright and a local Chromium executable (override CHROME). The district check tests passing a pickup, dismounting at speed, walking, recalling a bike and walking away from seven heritage arrivals. The npm test uses deterministic dev-only stepping with keyboard and touch input for the vehicle switch, dismount, delivery, reward, pause, timeout, retry, sparring, greetings, lighting, street search and two-stop tea delivery checks. The exploration check covers the satchel, a tea purchase, speech requests, jumping, stair climb, Boudha stamp persistence, the prayer wall and a bike crash. The residents check visits all 11 people with keyboard and touch controls, checks greeting requests and repeat dialogue, changes the topi and interacts with Moti. The stories check plays both new jobs, tries an incorrect kit, retakes a photo and verifies paint persistence and quiz payouts. Run `node release-check.mjs [URL]` to test driving, dialogue, touch walking and photography with real-time controls. The smoke check uses the production clock, visits Koteshwor, Chabahil and Boudha, then emulates a Pixel 5 in portrait and landscape. It verifies keyboard acceleration, touch acceleration and braking, dismount, jump input and a lighting change. Screenshots go to qa-output. Chromium software WebGL checks do not predict phone frame rates. Pathao and medicine jobs, other browsers, all intersections and a full loop still need playtesting.

## Static hosting

The public source branch is main. Publish only the contents of dist to gh-pages at its root with .nojekyll, using GitHub Pages branch deployment. Verify the HTTPS entry, index.bin and a tile plus the browser smoke test before announcing a release. No billing service is required.
