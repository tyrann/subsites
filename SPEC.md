# Subsites format, version 0.1 (draft)

An open, file-based format for dive sites: **one JSON file per site**, validated by [`schema/site.schema.json`](schema/site.schema.json). Field names follow OpenStreetMap's [`sport=scuba_diving`](https://wiki.openstreetmap.org/wiki/Tag:sport%3Dscuba_diving) tagging wherever OpenStreetMap has one, so sites can move between the two.

## Files

- Path: `sites/<country>/<id>.json`, where `<country>` is the lower-case ISO 3166-1 alpha-2 code.
- `id` = `<country>-<slug>`, lower case, `a–z`, `0–9` and `-`. Example: `ch-ile-de-la-harpe`.
- **An `id` never changes once published**, even if the site is renamed: apps store it to link dives to sites.
- Encoding UTF-8, 2-space indentation, one site per file.

## Fields

| Field | Required | Type | OpenStreetMap |
| --- | --- | --- | --- |
| `id` | yes | string | (none; OSM has no stable dive-site id) |
| `name` | yes | string, the name divers log | `name` |
| `alt_names` | no | strings: other spellings of the same site | `alt_name` |
| `location` | yes | `{ "lat", "lon" }`, WGS 84, entry point or centre | node position |
| `country` | yes | ISO 3166-1 alpha-2, upper case | `addr:country` |
| `region` | no | free text, e.g. `Lake Geneva` | — |
| `water` | yes | `sea` · `lake` · `river` · `quarry` · `cave` · `pool` | `natural=water` + `water=*` |
| `features` | no | `wreck` · `reef` · `wall` · `cave` · `slope` · `drop_off` · `plateau` · `artificial` | `historic=wreck`, `natural=reef`, `natural=cave_entrance` |
| `entry` | no | `shore` · `boat` · `pier` · `ladder` | `scuba_diving:entry` |
| `depth` | no | metres, typical depth | `scuba_diving:depth` |
| `max_depth` | no | metres | `scuba_diving:maxdepth` |
| `drift` | no | boolean | `scuba_diving:drift` |
| `hazards` | no | `surfers` · `fairway` · `harpooning` · `net` · `rockfall` · `current` · `boat_traffic` | `scuba_diving:hazard` |
| `notes` | no | short practical notes; no personal data | `description` |
| `osm` | no | matching OSM element, `node/…`, `way/…` or `relation/…` | — |
| `updated` | no | `YYYY-MM-DD` | — |

`current` and `boat_traffic` are additions; the other hazard values are OSM's.

## Duplicates

Within a country, a name or alternative name (compared without accents, case, spaces or punctuation) may belong to **one site only**. "Hermance Nord" and "Hermance nord" are the same name; a third spelling goes in `alt_names` of the existing site. Apps use `name` and `alt_names` to match the site names in a diver's log.

## Validation

`npm install && npm run validate` checks every file against the schema, the file name and folder, unique ids and unique names. The same check runs on every push and pull request.

## Versioning

The format is versioned separately from the data. New optional fields are a minor version; renaming or removing a field, or changing an `id`, is a major version.
