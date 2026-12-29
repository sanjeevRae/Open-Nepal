# Open Nepal

A single-player Three.js / TypeScript driving prototype. Play as Bhattay Dai, collect a momo order, deliver it while it is hot, then take a passenger or carry medicine. Earn rupees, try a sparring challenge or set a custom destination. Job selection resets your position near the pickup. Only cash persists locally.

## Run

Use Node 22.12+ or 24. Run `npm ci` and `npm run dev`. Use `npm run build` for strict type checking and a static release in dist. Run `npm run preview` to serve it locally. Requires WebGL 2 and DecompressionStream. No game server, API keys or player requests to map services. Serve via HTTP, with .bin as ordinary binary files and no extra gzip header for the internal compression.

- WASD / arrows to drive, reverse or walk. Space brakes. Slow down at a gold waypoint and press E to interact. The bike assists braking near pickups.
- F exits or enters the nearest parked vehicle. V changes between a bike and a hatchback when stopped. C cycles chase, wide and first person. Drag to look. R resets on a nearby road. H honks and M toggles audio.
- Tab opens the map. Pick a destination, travel to a district or choose a job. Escape pauses. Sound starts disabled. The pause menu has a quality switch.
- On touch screens hold the steering and throttle arrows, use the down arrow to brake and reverse, tap the bike to get on/off and tap the prompt to interact. Change vehicles in Pause. Landscape recommended.

## Kathmandu Valley edition

Press Tab or tap the minimap. Travel to district opens the landmark list. Drag to orbit on arrival and move to return to street level. The pause panel offers dusk lighting and a return to the landmark camera while nearby. The search box and quick links set routes, ending the current job. Select School, College, University, Hospital or Clinic to see nearby results. Choose Route to drive there or Visit to travel to a nearby road. Blue map shapes indicate education and green shapes indicate health facilities in the District and Local views. Valley, District and Local change map scale. The separate Google Maps, Street View and Earth links open the current projected location externally. Coverage and positional accuracy vary.

### Geography and art

The 26 km square is centred 2.5 km east and 1.5 km south of 85.32 E, 27.70 N. It includes Kathmandu, Patan, Kirtipur and Bhaktapur. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The distributed adapted database is in public/map. Source hashes, terrain, material and license details are in public/licenses/map.txt. The three Asphalt 02 maps from Poly Haven are CC0. The four facade patterns in faces.webp are original AI-generated tile artwork. Meshes and site reconstructions are original approximations.

The database includes 445,393 building footprints, 18,752 tagged heights or levels, 439,832 road and path segments, 15,554 watercourse segments and 3,293 open-space or water polygons. The renderer makes substitutions at the fictional starting market and at selected heritage sites. Search includes 2,256 named places plus 3,602 named education and health records, including duplicates. Geographic coverage is bounded, omits relation-only shapes and depends on the completeness of OSM tags. Sites outside the window, interiors, full conservation detail, exact sculptures and faithful replicas of individual facades are beyond this build. Many structures use repeated textures and estimated heights. Statues use representative designs. The road graph ignores one-way restrictions and grade separation. Some roads may overlap structures or waterways. This game is unsuitable for navigation.

Distinct landmark geometry includes Nyatapola's five plinths and paired guardians, Boudhanath's stepped base, Swayambhunath's nearby shikhara towers, the gilded Pashupatinath roof and Krishna Mandir's stone arcades. Architectural reading included [Nyatapola](https://en.wikipedia.org/wiki/Nyatapola_Temple), [Pashupatinath](https://en.wikipedia.org/wiki/Pashupatinath_Temple), [Swayambhunath](https://en.wikipedia.org/wiki/Swayambhunath), [Patan Durbar Square](https://en.wikipedia.org/wiki/Patan_Durbar_Square) and [Boudhanath](https://en.wikipedia.org/wiki/Boudhanath). No third-party game assets or Google geometry are used.

### Rebuilding data

From this folder, with Python packages osmium, shapely, numpy and scipy installed, provide a Geofabrik Nepal PBF and the compressed AWS elevation tile named in the credits. Use a fresh scratch directory for raw tiles. The following optional pipeline replaces the bundled map. Use a clean checkout without stale output files.

```
python tools/valley.py /tmp/nepal.pbf /tmp/valley
python tools/points.py /tmp/nepal.pbf
python tools/pack.py /tmp/valley
python tools/relief.py /tmp/dem.gz
```

The old extract.py and tiles.py scripts target the previous format. Do not run them against the bundled map. Each .bin is gzip-compressed JSON. The index holds occupied tile IDs, simplified paths with shared vertices preserved and the boundary. Files keyed by floor(tile index / 4) contain up to sixteen 240 m tiles. Each tile stores roads, buildings, rivers, open areas and a parallel building height array in decimetres (zero for unknown). Line records prepend width and area records prepend a water flag except for buildings. Coordinates are interleaved X/Z half-metres east and south. places.bin uses metres. campuses.bin contains 8,185 OSM amenity or building records including 7,038 outlines. Record fields are category, name, centre X and Z in metres and outline coordinates in half-metres. These include individual structures within a campus. Roadside signs and arrival points are estimated. relief.f32 is a 676 × 676 little-endian floating-point elevation grid with 40 m spacing. The game applies 48% vertical scale during preparation and levels the starting market. No remote lookup is needed to play.

### Verification

Run npm test, node institutions.mjs and node landmarks.mjs with npm run dev on 5173. Run node map-test.mjs and node smoke.mjs with npm run preview on 4173 after building. Each uses Playwright with local Chromium (override CHROME). Screenshots go to qa-output. The scenarios check keyboard and touch, switching vehicles, jobs, retry, sparring, seven landmark arrivals, walking, dusk lighting, the map and portrait layout. Software WebGL can be slow. The tests do not cover every street, district, phone or browser.
