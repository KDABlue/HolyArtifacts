// Categorical hues, chosen to sit brightly on the purple/black surface and to
// stay separable for colour-vision-deficient viewers. Colour is never the only
// channel: charts also encode identity through position, size, direct labels,
// and an always-present legend.
//
//   Holy       -> gold    (celestial light)
//   Other      -> teal
//   Witchcraft -> magenta (occult)
export const AXIS_COLOR = {
  holy: '#e8b34a',
  other: '#38d6c4',
  occult: '#e15ecb',
}

// Folk/trinket items fall back to their dominant axis colour in charts; the
// slate is only used for the gallery's category chip.
export const CATEGORY_COLOR = {
  abrahamic: '#e8b34a',
  other: '#38d6c4',
  occult: '#e15ecb',
  folk: '#9aa0c0',
}

export const LEGENDARY = '#f4e0a1'

export function axisColor(axisKey) {
  return AXIS_COLOR[axisKey] || CATEGORY_COLOR.folk
}
