# Adding a neighbourhood model

The models in `public/local/` and the Hero motorcycle are optimized copies of
project-supplied GLBs. Keep the full-resolution sources outside the repository.
The current street scenes have one textured mesh per file and no skeleton.
Use the character pipeline for animated rigs.

1. In a scratch directory, put the original GLBs in `raw/`. Install
   `npm install --no-save gltfpack@1.3 sharp` there. Add the original file
   name without the extension and a short model ID to `tools/local-models.json`.
2. Run `node /path/to/tools/local-models.mjs ID` from the scratch directory.
   Remove the corresponding cached `slim/ID.glb` before rebuilding a changed
   source. The script resizes the three embedded images and keeps UV seams.
   Check the source image order before converting another kind of model.
   The Narayanhiti, Kamalpokhari, pavilion and gate profiles in `local-models.mjs` compress the
   display bases vertically to match the street. Each profile maps normalised source
   heights to metres. Keep the minimum offset and height range in sync with the site.
3. Measure the bounding box, direction and base height. Add the model in
   `src/neighborhoods.ts`. Positions are metres east of 85.32° E and south
   of 27.70° N. Use positive Y for height and positive Z for an unrotated
   entrance. Check exits, the camera, roads and walkable openings. A site
   replacement keeps the original journal and collision logic.
4. For repeated shopfronts, `src/local-shops.json` rows use the map tile
   and footprint index, ID, X, Z, yaw, width and depth. For road furniture,
   `src/local-streets.json` rows use the ID, X, Z and yaw. The locations
   derive from the same OpenStreetMap data as the game's tiles. Verify the
   indices again when replacing the packed map.
5. The Hero uses a separate wheel rig. Link `slim/hero.glb` as
   `hero-fine.glb` and run `python /path/to/tools/fleet.py hero`. Vehicle
   specifications and optional grip positions are in `src/fleet.ts` and
   `src/boardingPose.ts`.

With Vite on port 5173 and Chromium installed, run
`SHOTS=1 node neighborhoods-check.mjs` to inspect city sights, recovery,
food purchases, and model loading. Run `node ride-check.mjs` for a real
collision, a driver chase, and a crossing. Run `node traffic-check.mjs`
for the 60 Hz queue, approach, and intersection tests.

The two Narayanhiti assets use `tools/palace-paths.mjs` to open the gates.
The scan called `narayan hitt-1` contains the garden. The building is
`narayanhitti-2`, rotated to face the garden. The ground, gate openings
and collision rectangles share metric coordinates in `src/palace.ts`.
The original `traffic police booth traditional (1)` was renamed
`traffic police booth` in the source folder. Both names refer to booth A.

The male member of `couple.glb` is fitted separately as Sudeep at runtime.
Generate just his three new synthetic voice clips with
`python tools/voices.py MODEL_DIR local11 again11 story11`.
