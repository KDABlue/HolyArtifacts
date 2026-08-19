// ---------------------------------------------------------------------------
// The holiness vector space.
//
// Every artifact carries a vector v = { holy, other, occult }, each in 0..10:
//   holy   - sanctity within its home Abrahamic faith
//   other  - reverence across the world's other religions
//   occult - potency in witchcraft & the occult
//
// Its raw "size" is the Euclidean magnitude. But magnitude alone rewards being
// spread out: (6,6,6) has magnitude 10.39, beating the Holy Grail's (10,0,0)
// at 10.00 -- which is nonsense. So we scale magnitude by PURITY, a measure of
// how concentrated the holiness is in a single tradition.
//
//   AdjustedPower = magnitude x purity
//
//   (10,0,0) -> 10.00     (8,2,2) -> 4.24     (6,6,6) -> 3.46
//
// Reaching Legendary requires being BOTH maxed AND pure -- so each tradition
// has exactly one apex relic.
// ---------------------------------------------------------------------------

export const AXES = [
  { key: 'holy',   label: 'Holy',         short: 'H', blurb: 'Sanctity within its home Abrahamic faith' },
  { key: 'other',  label: 'Other Faiths', short: 'O', blurb: "Reverence across the world's other religions" },
  { key: 'occult', label: 'Witchcraft',   short: 'W', blurb: 'Potency in witchcraft & the occult' },
]

export function magnitude(v) {
  return Math.sqrt(v.holy * v.holy + v.other * v.other + v.occult * v.occult)
}

export function total(v) {
  return v.holy + v.other + v.occult
}

// Herfindahl concentration of the three shares, in [1/3, 1].
//   1.000 -> all power in a single tradition (perfectly focused)
//   0.333 -> evenly split three ways        (perfectly diluted)
export function purity(v) {
  const s = total(v)
  if (s <= 0) return 0
  const sq = v.holy * v.holy + v.other * v.other + v.occult * v.occult
  return sq / (s * s)
}

// The headline metric: magnitude scaled by purity  (= ||v||^3 / (sum v)^2).
export function power(v) {
  return magnitude(v) * purity(v)
}

// Dominant tradition, used for colour. Ties resolve to the earlier axis.
export function dominantAxis(v) {
  let best = AXES[0].key
  let bestVal = -Infinity
  for (const ax of AXES) {
    if (v[ax.key] > bestVal) { bestVal = v[ax.key]; best = ax.key }
  }
  return best
}

// ---- Tiers ---------------------------------------------------------------
// Numeric tier 1..10 = ceil(power). Named tiers band it every 3, with
// Legendary reserved for the 10s:
//   1-3 Trinket   4-6 Blessed   7-9 Hallowed   10 Legendary
export const TIERS = {
  inert:     { key: 'inert',     name: 'Inert',     range: '0'   },
  trinket:   { key: 'trinket',   name: 'Trinket',   range: '1-3' },
  blessed:   { key: 'blessed',   name: 'Blessed',   range: '4-6' },
  hallowed:  { key: 'hallowed',  name: 'Hallowed',  range: '7-9' },
  legendary: { key: 'legendary', name: 'Legendary', range: '10'  },
}

export function tierNumber(p) {
  if (!(p > 0)) return 0
  return Math.min(10, Math.max(1, Math.ceil(p)))
}

export function tierOf(p) {
  const n = tierNumber(p)
  let meta
  if (n === 0) meta = TIERS.inert
  else if (n <= 3) meta = TIERS.trinket
  else if (n <= 6) meta = TIERS.blessed
  else if (n <= 9) meta = TIERS.hallowed
  else meta = TIERS.legendary
  return { ...meta, number: n }
}

// Attach every derived stat to an artifact. Everything downstream reads these.
export function analyze(artifact) {
  const v = artifact.v
  const mag = magnitude(v)
  const pur = purity(v)
  const pow = power(v)
  return {
    ...artifact,
    v,
    mag,
    purity: pur,
    power: pow,
    tot: total(v),
    tier: tierOf(pow),
    dominant: dominantAxis(v),
  }
}

// Category metadata (used for grouping / filtering the gallery).
export const CATEGORIES = [
  { key: 'abrahamic', name: 'Abrahamic' },
  { key: 'other',     name: 'Other Faiths' },
  { key: 'occult',    name: 'Witchcraft' },
  { key: 'folk',      name: 'Folk & Trinkets' },
]
