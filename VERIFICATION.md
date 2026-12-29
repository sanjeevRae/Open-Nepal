# Valley build verification

Run from the project directory using the servers and Chromium setup in README.md. Browser checks used headless Chromium with software WebGL. The scripts exercise selected locations. They do not certify real-world accuracy or device performance.

| Check | Observed during development |
| --- | --- |
| npm run build | TypeScript and Vite production build passed |
| npm test | Car acceleration and braking, dismount and remount, delivery and reward, timeout, retry, sparring and touch movement passed |
| node landmarks.mjs | Daylight, dusk and map captures. Seven clear arrivals and forward walking after dismount at Boudhanath, Nyatapola, Pashupatinath, Swayambhunath, Krishna Mandir, Kasthamandap and Changu Narayan |
| node smoke.mjs | Production start, switching vehicles, map, Koteshwor, Chabahil, acceleration and portrait viewport passed in the earlier valley build |
| node map-test.mjs | Production touch map, local scale, search, coordinate link generation and acceleration passed with institution layer. External imagery availability was not tested |
| node institutions.mjs | Durbar High School, St. Xavier’s College, Patan Hospital and Tribhuvan University. Checks location tolerance, clear spawn and dismount |
| python tools/check_release.py ARCHIVE RAW_TILE_DIRECTORY | Checks ZIP entries, relief length, tile keys, bundle addressing, campus bounds and geometry, height array alignment, street records, building tag references and equality with prepared tile and campus data when a raw directory is provided |

The merged build also passed the districts, stories, residents and exploration scripts described in README.md. The Chiya Round regression was resolved by setting the initial heading to the authored market alignment.

Captures in qa-output include market.jpg, dusk.jpg, Boudhanath.jpg, Nyatapola.jpg, Swayambhunath.jpg, Durbar.jpg, Patan.jpg and Tribhuvan.jpg. The first landmark checks exposed obstructed approach points and clipped temples. The revised version checks clearance after tile loading and uses an orbit camera before movement. Tribhuvan University's campus overview targets its science departments because the bounding-box centre is open land.
