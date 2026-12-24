// Validates every site file: schema, file name = id, folder = country, unique ids and names.
import Ajv from 'ajv/dist/2020.js'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, basename, dirname } from 'node:path'

const schema = JSON.parse(readFileSync('schema/site.schema.json', 'utf8'))
const validate = new Ajv({ allErrors: true }).compile(schema)
const files = []
const walk = d => readdirSync(d).forEach(f => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') && files.push(p) })
walk('sites')

const errors = []
const ids = new Map(), names = new Map()
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
for (const file of files) {
  let site
  try { site = JSON.parse(readFileSync(file, 'utf8')) } catch (e) { errors.push(`${file}: invalid JSON (${e.message})`); continue }
  if (!validate(site)) { for (const e of validate.errors) errors.push(`${file}: ${e.instancePath || '/'} ${e.message}`); continue }
  if (basename(file, '.json') !== site.id) errors.push(`${file}: file name must be ${site.id}.json`)
  if (basename(dirname(file)) !== site.country.toLowerCase()) errors.push(`${file}: must be in sites/${site.country.toLowerCase()}/`)
  if (!site.id.startsWith(site.country.toLowerCase() + '-')) errors.push(`${file}: id must start with ${site.country.toLowerCase()}-`)
  if (ids.has(site.id)) errors.push(`${file}: duplicate id, also in ${ids.get(site.id)}`)
  ids.set(site.id, file)
  for (const n of [site.name, ...(site.alt_names ?? [])]) {
    const key = `${site.country}:${norm(n)}`
    if (names.has(key) && names.get(key) !== site.id) errors.push(`${file}: name "${n}" already used by ${names.get(key)}; add it to that site's alt_names instead`)
    names.set(key, site.id)
  }
}
if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s) in ${files.length} site(s).`); process.exit(1) }
console.log(`${files.length} site(s) valid.`)
