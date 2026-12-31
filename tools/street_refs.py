"""Read the three private street archives by their grid IDs, never ZIP order."""

import csv
import io
import re
from pathlib import Path
from zipfile import ZipFile

# Reviewed overhead or map-only images from the older collection.
EXCLUDED = {"H11", "C05", "G07", "H09", "H12", "I09"}


def tile_index(tile):
    match = re.fullmatch(r"([A-Z]|A[A-F])(0[1-9]|[12][0-9]|3[0-2])", tile)
    if not match:
        raise ValueError(f"Invalid grid ID {tile!r}")
    row, col = match.groups()
    return (26 * (len(row) - 1) + ord(row[-1]) - ord("A")) * 32 + int(col) - 1


SOUTH = tile_index("V16")


def read_samples(paths, grid, sample):
    result = {}
    seen = set()
    if len(paths) != 3:
        raise ValueError("Supply all three tile ZIPs")
    for path in paths:
        count = 0
        with ZipFile(path) as archive:
            files = set(archive.namelist())
            if len(files) != len(archive.filelist):
                raise ValueError(f"Duplicate entries in {path}")
            # Account 1's master CSV includes unassigned tiles from other ZIPs.
            # Use actual folder membership, verified against its own index.
            (manifest,) = [p for p in files if Path(p).name == "index.csv"]
            records = csv.DictReader(
                io.StringIO(archive.read(manifest).decode("utf-8-sig"))
            )
            rows = {row["tile_id"]: row for row in records}
            for folder in sorted(p[:-8] for p in files if p.endswith("/info.txt")):
                tile = Path(folder).name
                index = tile_index(tile)
                if index in seen:
                    raise ValueError(f"Overlapping tiles at {tile}")
                seen.add(index)
                record = rows[tile]
                r, c = divmod(index, 32)
                x = (float(record["lon"]) - 85.32) * 98600
                z = (27.70 - float(record["lat"])) * 110800
                if not (
                    grid["xs"][c] <= x < grid["xs"][c + 1]
                    and grid["zs"][r] <= z < grid["zs"][r + 1]
                ):
                    raise ValueError(f"Coordinate mismatch at {tile}")
                photo = folder + "screenshot.jpg"
                if (photo in files) != (record["screenshot_status"] == "done"):
                    raise ValueError(f"Image and index disagree at {tile}")
                if photo not in files or tile in EXCLUDED:
                    continue
                with archive.open(photo) as stream:
                    result[index] = sample(stream)
                count += 1
        print(Path(path).name, count, flush=True)
    if len(seen) != 980 or len(result) != 590 or sum(i >= SOUTH for i in result) != 285:
        raise ValueError(
            f"Incomplete input, found {len(seen)} records and {len(result)} usable views"
        )
    return dict(sorted(result.items()))
