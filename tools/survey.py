"""Extract source way attributes and traffic nodes for tools/detail.py."""

import sys
import osmium, gzip, json, collections

c = collections.Counter()
with gzip.open(sys.argv[2], "wt", compresslevel=1) as f:
    for obj in osmium.FileProcessor(
        sys.argv[1], osmium.osm.NODE | osmium.osm.WAY
    ).with_locations():
        if obj.is_node():
            if not obj.tags or not (
                "highway" in obj.tags
                or "historic" in obj.tags
                or "artwork_type" in obj.tags
            ):
                continue
            ns = [obj]
        else:
            ns = obj.nodes
        if (
            not ns
            or not ns[0].location.valid()
            or not (85.21 < ns[0].lon < 85.48 and 27.56 < ns[0].lat < 27.81)
        ):
            continue
        pts = [
            (round((n.lon - 85.32) * 98600, 3), round((27.70 - n.lat) * 110800, 3))
            for n in ns
            if n.location.valid()
        ]
        t = dict(obj.tags)
        if (
            "highway" in t
            or "building" in t
            or "historic" in t
            or "artwork_type" in t
            or "amenity" in t
            or "barrier" in t
            or "man_made" in t
            or "building:part" in t
        ):
            print(json.dumps([obj.id, t, pts], separators=(",", ":")), file=f)
            c.update(t.keys())
print(c.most_common(100))
