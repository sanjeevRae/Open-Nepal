# Valley build verification

Run from the project directory using the servers and Chromium setup in README.md. Browser checks used headless Chromium with software WebGL. The scripts exercise selected locations. They do not certify real-world accuracy or device performance.

| Check | Observed during development |
| --- | --- |
| npm run build | TypeScript and Vite production build passed |
| npm test | Car acceleration and braking, dismount and remount, delivery and reward, timeout, retry, sparring and touch movement passed |
| node landmarks.mjs | Daylight, dusk and map captures. Nine clear arrivals and forward walking after dismount at Boudhanath, Nyatapola, Dharahara, Shahid Gate, Pashupatinath, Swayambhunath, Krishna Mandir, Kasthamandap and Changu Narayan |
| node smoke.mjs | Production start, switching vehicles, map, Koteshwor, Chabahil, acceleration and portrait viewport passed in the earlier valley build |
| node map-test.mjs | Production touch map, local scale, search, coordinate link generation and acceleration passed with institution layer. External imagery availability was not tested |
| node institutions.mjs | Durbar High School, St. Xavier’s College, Patan Hospital and Tribhuvan University. Checks location tolerance, clear spawn and dismount |
| python tools/check_release.py ARCHIVE RAW_TILE_DIRECTORY | Checks ZIP entries, relief length, tile keys, bundle addressing, campus bounds and geometry, height array alignment, attribute indices, traffic markers, surface texture files, street records, building tag references and equality with prepared tile and campus data when a raw directory is provided |

The merged build also passed the districts, stories, residents and exploration scripts described in README.md. The Chiya Round regression was resolved by setting the initial heading to the authored market alignment.

Captures in qa-output include market.jpg, dusk.jpg, Boudhanath.jpg, Nyatapola.jpg, Swayambhunath.jpg, Durbar.jpg, Patan.jpg and Tribhuvan.jpg. The first landmark checks exposed obstructed approach points and clipped temples. The revised version checks clearance after tile loading and uses an orbit camera before movement. Tribhuvan University's campus overview targets its science departments because the bounding-box centre is open land.


## Streets and squares

The landmark check also validates the Google Earth target and the separate Street View approach coordinates at Nyatapola. Screenshots in qa-output include Nyatapola.jpg, Shahid.jpg, Dharahara.jpg, Krishna.jpg and Kasthamandap.jpg. The initial review found a house covering the steps at Dharahara and vegetation obstructing Shahid Gate. The renderer now excludes explicit building=no records and keeps the gate clear of random tree placement. Review the external destinations independently for imagery coverage.

Poly Haven texture credits, material names and the source extract hash are listed in public/licenses/map.txt. The textures under public/surfaces pair each diffuse WebP with an OpenGL normal map. No architectural reference photos are distributed.

Run `node squares-check.mjs [URL]` after `npm run build`. The default target is http://localhost:4173/. The check compares the served script name to the local build, accelerates from the market and tests travel, dismounting and walking at Shahid Gate and Nyatapola. It captures both views with mobile touch controls and checks that the street detail data and ground materials were requested successfully. It does not access a Google account or test panorama coverage.

## Patan

With the development server on port 5173, run `node patan.mjs`. This selects each of the six street stops and three heritage stops via the map, checks arrival clearance, rides at least ten metres at each road start and tests dismounting and walking at each landmark. Review qa-output/patan-*.jpg for camera framing, pond reflections and lighting. These short tests cover the starts and do not establish that every road is passable.

After building, run `node squares-check.mjs https://sanjeevrae.github.io/Open-Nepal/ --patan` for a mobile browser check at the pond and two temples on the published version. Substitute a local preview URL to check a build before publication.

## Swayambhu

Run `node swayambhu.mjs` with the development server on port 5173. The test uses the travel menu, dismounts at Buddha Park and Swayambhunath, checks the prayer wheel action, walks inside Harati Shrine and through the eastern gate, then completes the stair climb and checks its reward. Inspect qa-output/sway-*.jpg for framing, visibility and surface problems.

After building, run `node squares-check.mjs http://127.0.0.1:4173/ --swayambhu` against the preview or supply the public game URL. This checks the release script, touch navigation to both scenic views, dismounting, walking and material requests.

## Phase 1 · Kathmandu grid

With the first two reference archives available, the game uses their complete 32 × 32 coordinate inventory and bundled OSM data. Screenshots remain outside the game. The production build succeeded with Vite's bundle size warning.

- The grid sweep loaded nearby geometry and checked every start. All 1,024 had ground, a loaded local cell, and clearance for the first second of walking and forward vehicle acceleration. It also checked collision bucket cleanup. It uses a separate scene in the browser with the game's loading and movement code. Rendering, traffic and player input were checked on a smaller sample.
- The in-game route solver connected 967 starts to I19 by road and 981 with paths enabled. The remaining 43 have open-ground starts. The test checks paths on the game's undirected graph. It does not establish a safe or legal real-world route.
- Headless Chromium at 1120 × 760 and touch emulation at 390 × 844 covered travel, searches, changing vehicles, a return trip, switching between a walking and unavailable driving route, and graphics switching. The desktop run crossed F06 to E06 in 52.0 game metres. The existing job and control suite passed. The zipped release passed the city search, location link, map scale and acceleration test on loopback.
- The 27.395 km ring simulation passed at 4 m/s for a bike and hatchback with zero building-footprint conflicts. Peak centreline offsets were 3.04 and 4.77 m respectively. This was a separate steering simulation without traffic, props or rendering.
- At I19 in the production build, three 12-frame timing windows using Chromium software WebGL at a 640 × 430 viewport gave median rates of 3.55 FPS in Eco (640 × 430 buffer, 101 calls, 135,472 triangles) and 5.00 FPS in Lite (384 × 258, 93 calls, 106,196 triangles). The longest sampled intervals were 700 ms and 400 ms. The software renderer was slow in both modes. These short measurements cannot predict physical GPU or phone performance.

## West Kathmandu preview

- A production build passed TypeScript checks and Vite bundling. Vite warned about the size of the main JavaScript chunk (1.15 MB, 340 kB gzip).
- The desktop street test compared six identical grid starts and exercised all ten named west stops on foot and in a vehicle. Five used the hatchback and five used the motorbike. The touch-emulated 390 × 845 test covered walking at Kalimati Market and driving at Balaju. Both used headless Chromium and SwiftShader.
- The driving centreline originally crossed three simplified buildings, on the legs leaving Machha Pokhari, Banasthali and Museum Marg. After trimming the three footprints back to the road, all 17,408 centreline samples across 8,638 m passed the static collision test. The graph found routes on foot and by road for all nine legs. This checks the centreline at 0.5 m or closer. It does not simulate traffic or cornering.
- The 1,024-start sweep passed again. It found 967 starts with a road route to I19, 981 with a walking route and 43 open-ground starts. The original gameplay regression suite passed. The Swayambhu test also checked dismounting, turning the prayer wheels, entering Harati Shrine, ascending from the gate and receiving the reward.
- The extracted production ZIP ran on loopback with its Python 3 launcher. The west tour opened, the vehicle accelerated and the navigation target read Lekhnath Sadak. The summit offered landmark inspection and the market loaded in free roam. No browser errors were reported.
- The production K12 benchmark on SwiftShader at 640 × 430 returned 2.29, 2.56 and 2.09 FPS over three 12-frame windows, each with 99 draw calls and 180,603 triangles per frame. This machine renders in software. Hardware GPU speed and physical mobile devices remain untested.

The 33 tiles with new west street objects, candidates or stops are still in progress. The 833 candidate storefronts exclude some buildings at runtime, including schools. The 76 stalls and 42 carts are illustrative placements inside Kalimati Market. The remaining 991 tiles are outside this street pass. Twelve screenshots were reviewed for visual reference. Several pictured streets differ from the grid starts, including K12 (Lekhnath Sadak), M11 (Chamati Marg) and R10 (Simana Marg). The grid starts are preserved. J13 and O09 were missing from the supplied archives.

## Southern streets and the third archive

- All 1,266 ZIP entries passed the archive integrity check. Of 326 tile folders, 285 had usable street screenshots, 37 were marked for review and 4 were marked as possible out-of-game locations. The V16–AF32 range also has 11 tiles without folders. The earlier archives contributed 305 usable views. The resulting 590 direct samples guide the appearance of streets on the existing map.
- Rebuilding both street files from the three archives reproduced the tested data byte for byte. The placement comparison preserved all 6,566 earlier shopfronts, the earlier street objects and all 305 earlier direct profiles. The new layer contains 10,807 shopfront placements and 12,937 detailed street segments. Some candidates are excluded from rendering near special buildings.
- The full 1,024-start sweep passed streaming, position, routing, 1.5 seconds of simulated walking and one second each of motorcycle and car clearance against static geometry. There are 967 connected road starts and 981 connected foot starts relative to I19. The remaining 43 starts are on open ground. These checks do not cover every road, moving traffic or extended driving.
- In Chromium with Lite graphics, the desktop check moved on foot at W06, AA19, AF32 and Z29, rode at Z18, AD20, V16 and AA01, then returned to AA19. The 390 × 844 touch simulation moved on foot at AA19 and accelerated at AF32. The regular gameplay tests and production build passed. Vite still warns about the size of the main JavaScript chunk. Physical device performance remains unmeasured.
- The first visual comparison at AF32 exposed an older grass polygon at 12.45 m above the game datum over a road at 10.58 m. The large park in cell 23_23 now follows the terrain grid, preserving visibility of the road, the player and the motorcycle in desktop and touch views. The grid sweep now checks for a raised lawn above each start.
- At the AD20 bend the front of lot 53 in cell 4_19 entered the carriageway. The new edge keeps a 1.2 m footpath beside the surveyed 5 m road. On the adjusted geometry, 501 clearance samples passed using a 0.96 m radius, at intervals of 0.25 m along the centre and 1.15 m either side of it. The nearby starts AD20, AD21 and AE21 also cleared the collision test.
- At Z29, road-level railings came from a pedestrian bridge mapped across the highway. The game uses the mapped endpoints with an estimated six-metre deck height. Desktop tests walked up both southern stairways, crossed the deck and returned to ground level down both northern stairways. A motorcycle advanced about 18 m underneath. Test starts beside the stairs used local development controls.

## Streets, residents and collision boundaries

Run these checks with Node 24 and Chromium. For the browser tests, start Vite on port 5173. Test captures used software WebGL in Chromium. The phone scenario uses simulated touch input. Frame rate and thermal performance on an actual phone are unmeasured.

| Check | Coverage |
| --- | --- |
| `node walls-check.mjs` | All 16 vehicle sizes, side and end clearance, a seam between spatial cells, a narrow wall, a concave courtyard, a sweeping bus corner, AI spawning, stopping and restarting. |
| `node street-check.mjs` | 390 × 844 Eco, two simultaneous touch inputs, braking, reverse and steering in Q15. No car or active traffic overlap with walls in 1,001 frames. Also checks the cast, garden and building instances in G29 and streamed artwork at the Swayambhu summit. |
| `node residents.mjs` | All 11 resident conversations, return greetings, audio requests, Moti interaction and following. |
| `node traffic-check.mjs` and `node boarding-path-check.mjs` | 449,280 following and intersection checks, 768 boarding routes, 1,344 parked approaches and 84 obstructed approaches. |
| `node fleet-check.mjs` | Lite desktop captures of parked vehicles, takeovers, drive-away and four owner recoveries. |
| `node grid-sweep.mjs` | 1,024 starting locations with streamed terrain and collision geometry. Motorcycle and taxi checks use oriented dimensions. An open start does not guarantee that every vehicle can fit every lane. |

Eco street views at 1140 × 700 covered C09, G29, E10 and F30. High views at 848 × 520 covered Bhadrakali, Swayambhunath and G29, including twilight. The new 16-part street kit uses distance-limited instances. Reducing the triangles for distant summit objects brought the High eastern approach capture from 2,059,379 triangles to 1,545,795 with the closest lion kept at full detail.

During testing, an SUV blocked the Chiya Round route. The mapped road centre drifted as much as 3.4 m relative to the fixed market kerbs. Routing, lane placement, paving and connecting roads now use the same four adjusted junctions. Automatic parking avoids the delivery side of the market. The original job routes and cash assertions in `qa.mjs` are unchanged.

The corrected Chiya Round passed all three stops, finishing 4.84 m from the final marker. The same run passed delivery, retry, sparring, remount, touch input, steering and braking.

## Wheelies, drifting and city sights

Headless Chromium with software WebGL exercised the Bullet, scooter, taxi and local bus at 1120 × 630. Touch emulation at 390 × 844 covered the scooter and local bus using the on-screen stunt and steering buttons together. The checks confirmed lift or slip, distance accumulation, clearance and recovery under braking. The touch counter and button were checked against the rider area, speedometer and credits. Physical phone performance remains unmeasured.

- `node stunts-check.mjs` covers all 16 vehicle definitions including non-powered vehicles, braking, reverse, countersteering, rear swing and fast crossings. The geometric traffic, wall and boarding tests also passed.
- `node stunt-road-check.mjs` exercises the controls and seat transitions. `node street-check.mjs` covers forward and reverse touch driving around Q15, with no wall intersections recorded in that run.
- `node ride-check.mjs` tests an impact, remount, driver recovery, flyover travel and an approach to a moving resident. The closest measured gap between the taxi and the resident was 0.108 m.
- The travel sweep checked 1,024 starts on foot and in two vehicles. It found driving connections at 967 starts and walking connections at 981. The sweep tests initial movement and route availability. It cannot guarantee every journey through every part of a tile.
- `node clearance-check.mjs` checks the protected lots, remaining walls and approaches, including the pond and gate. For the six new arrivals run `SIGHTS_ONLY=1 SHOTS=1 ONLY=20,21,22,23,24,25 node neighborhoods-check.mjs` against Vite.
