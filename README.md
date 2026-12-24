# Subsites

An open dive-site database and file format for divers and dive-log apps: one small JSON file per site, checked automatically, aligned with OpenStreetMap's diving tags. Started for [Sublog](https://github.com/tyrann/sublog), usable by any app.

- **Format:** [`SPEC.md`](SPEC.md) and [`schema/site.schema.json`](schema/site.schema.json).
- **Sites:** [`sites/`](sites/), one folder per country.
- **Check:** `npm install && npm run validate`.

## Add or fix a site

1. Copy an existing file, e.g. [`sites/ch/ch-ile-de-la-harpe.json`](sites/ch/ch-ile-de-la-harpe.json).
2. Give it a new `id` (never reuse or rename an existing one) and fill in at least `name`, `location`, `country` and `water`.
3. Another spelling of an existing site? Add it to that site's `alt_names` instead of creating a new file.
4. Run `npm run validate`, then open a pull request. A maintainer checks the location before merging.

No personal data: no diver names, no private property access codes.

## License

The data, the format and the tools are dedicated to the public domain under [CC0 1.0](LICENSE): anyone may copy, change and reuse them, including in commercial apps and in OpenStreetMap, without asking. By contributing you agree to release your contribution under CC0. Only add data you have the right to give away.
