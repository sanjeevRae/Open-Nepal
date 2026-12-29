import osmium, json, sys

types = {
    "building": "temple stupa shrine pagoda school college university hospital",
    "historic": "monument memorial",
    "man_made": "stupa",
    "highway": "street_lamp",
    "amenity": "place_of_worship school college university hospital clinic",
    "tourism": "museum attraction",
    "place": "town suburb neighbourhood city",
    "artwork_type": "statue sculpture bust",
    "memorial": "statue bust",
    "historic_statue": "yes",
}
q = osmium.filter.TagFilter(*[(k, v) for k, l in types.items() for v in l.split()])
points = []
campuses = []
for obj in (
    osmium.FileProcessor(sys.argv[1], osmium.osm.NODE | osmium.osm.WAY)
    .with_locations()
    .with_filter(q)
):
    ns = [obj] if obj.is_node() else obj.nodes
    if (
        not ns
        or not ns[0].location.valid()
        or not (85.21 < ns[0].lon < 85.48 and 27.56 < ns[0].lat < 27.81)
    ):
        continue
    c = [
        ((n.lon - 85.32) * 98600, (27.70 - n.lat) * 110800)
        for n in ns
        if n.location.valid()
    ]
    if len(c) > 1 and c[0] == c[-1]:
        c.pop()
    x, z = [round((min(a) + max(a)) / 2, 1) for a in zip(*c)]
    if not (-10500 < x < 15500 and -11500 < z < 14500):
        continue
    t = obj.tags
    kind = t.get("amenity") or t.get("building")
    if kind in ("school", "college", "university", "hospital", "clinic"):
        name = t.get("name:en") or t.get("name", "")
        campuses.append(
            [
                kind,
                name,
                x,
                z,
                [round(v * 2) for pt in c for v in pt] if len(c) >= 3 else [],
            ]
        )
        continue
    points.append(
        [
            x,
            z,
            round(max(max(a) - min(a) for a in zip(*c)), 1),
            t.get("name:en") or t.get("name", ""),
            *[
                t.get(k, "")
                for k in [*list(types)[:7], "religion", "artwork_type", "memorial"]
            ],
        ]
    )
json.dump(points, open("/tmp/points.json", "w"), ensure_ascii=False)

json.dump(campuses, open("/tmp/campuses.json", "w"), ensure_ascii=False)
