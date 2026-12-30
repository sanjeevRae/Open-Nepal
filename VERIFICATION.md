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
