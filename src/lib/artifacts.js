// 30 starter relics, scaling from Legendary apex artifacts down to silly
// trinkets. Vectors are tuned so power (magnitude x purity) lands each one in a
// sensible tier -- a pure, maxed relic reaches Legendary; anything commonly
// found lying around a church stays well below tier 6.
//
// v = { holy, other, occult }, each 0..10.

export const DEFAULT_ARTIFACTS = [
  // -- Abrahamic --------------------------------------------------------------
  { id: 'holy-grail',          name: 'Holy Grail',           emoji: '\u{1F3C6}', category: 'abrahamic', v: { holy: 10, other: 0, occult: 0 }, blurb: 'The cup of the Last Supper. Grants life eternal; terrible at holding coffee.' },
  { id: 'ark-of-the-covenant', name: 'Ark of the Covenant',  emoji: '\u{1F4E6}', category: 'abrahamic', v: { holy: 10, other: 1, occult: 0 }, blurb: 'Do not open. Do not peek inside. Do not use as an ottoman.' },
  { id: 'popes-robe',          name: "The Pope's Robe",      emoji: '\u{1F9E5}', category: 'abrahamic', v: { holy: 9,  other: 1, occult: 0 }, blurb: 'Woven from two millennia of authority and genuinely excellent tailoring.' },
  { id: 'spear-of-destiny',    name: 'Spear of Destiny',     emoji: '\u{1F5E1}️', category: 'abrahamic', v: { holy: 9, other: 1, occult: 1 }, blurb: 'Pierced a god. Now mostly pierces museum insurance premiums.' },
  { id: 'shroud-of-turin',     name: 'Shroud of Turin',      emoji: '\u{1F5BC}️', category: 'abrahamic', v: { holy: 8, other: 0, occult: 1 }, blurb: 'A burial cloth with a suspiciously good self-portrait.' },
  { id: 'cathedral-bell',      name: 'Cathedral Bell',       emoji: '\u{1F514}', category: 'abrahamic', v: { holy: 6,  other: 0, occult: 1 }, blurb: 'Rings for the faithful, the wedded, and the extremely late.' },
  { id: 'holy-water-vial',     name: 'Vial of Holy Water',   emoji: '\u{1F4A7}', category: 'abrahamic', v: { holy: 5,  other: 0, occult: 1 }, blurb: 'Blessed, bottled, and mildly inconvenient to the undead.' },
  { id: 'church-candle',       name: 'Church Candle',        emoji: '\u{1F56F}️', category: 'abrahamic', v: { holy: 2, other: 0, occult: 0 }, blurb: 'One prayer, one flame, one fire-code violation waiting to happen.' },

  // -- Other Faiths -----------------------------------------------------------
  { id: 'mjolnir',        name: 'Mjölnir',            emoji: '\u{1F528}', category: 'other', v: { holy: 0, other: 10, occult: 0 }, blurb: "Thor's hammer. Worthy lifters only; everyone else gets a hernia." },
  { id: 'vajra',          name: 'Vajra',                   emoji: '⚡',     category: 'other', v: { holy: 1, other: 9,  occult: 0 }, blurb: 'The indestructible thunderbolt of the gods. Also a superb paperweight.' },
  { id: 'kusanagi',       name: 'Kusanagi-no-Tsurugi',     emoji: '⚔️', category: 'other', v: { holy: 0, other: 8, occult: 1 }, blurb: 'The grass-cutting sword of Japan. Has been lost at sea more than once.' },
  { id: 'trishula',       name: 'Trishula',                emoji: '\u{1F531}', category: 'other', v: { holy: 1, other: 9,  occult: 2 }, blurb: "Shiva's trident: creation, preservation, and destruction on a stick." },
  { id: 'ankh',           name: 'Ankh',                    emoji: '☥',     category: 'other', v: { holy: 0, other: 7,  occult: 2 }, blurb: 'The Egyptian key of life. Unlocks the afterlife; not your front door.' },
  { id: 'prayer-wheel',   name: 'Prayer Wheel',            emoji: '☸️', category: 'other', v: { holy: 0, other: 5, occult: 1 }, blurb: 'Spin for merit. Cardio for the soul, none whatsoever for the body.' },
  { id: 'scarab-amulet',  name: 'Scarab Amulet',           emoji: '\u{1FAB2}', category: 'other', v: { holy: 0, other: 4,  occult: 3 }, blurb: 'A sacred beetle of rebirth. Rolls dung; rolls destiny.' },
  { id: 'maneki-neko',    name: 'Maneki-neko',             emoji: '\u{1F431}', category: 'other', v: { holy: 0, other: 3,  occult: 2 }, blurb: 'The beckoning cat. Waves in fortune, waves off productivity.' },

  // -- Witchcraft / Occult ----------------------------------------------------
  { id: 'necronomicon',   name: 'The Necronomicon',        emoji: '\u{1F4D5}', category: 'occult', v: { holy: 0, other: 0,  occult: 10 }, blurb: 'The book of the dead. Ten out of ten; do not read aloud.' },
  { id: 'witchs-cauldron', name: "Witch's Cauldron",       emoji: '\u{1F957}', category: 'occult', v: { holy: 0, other: 1,  occult: 9 },  blurb: 'Double, double, toil and trouble -- and surprisingly good stew.' },
  { id: 'crystal-ball',   name: 'Crystal Ball',            emoji: '\u{1F52E}', category: 'occult', v: { holy: 0, other: 1,  occult: 8 },  blurb: 'Sees every possible future except the one where you clean it.' },
  { id: 'ouija-board',    name: 'Ouija Board',             emoji: '\u{1F47B}', category: 'occult', v: { holy: 1, other: 1,  occult: 8 },  blurb: 'A polite way to hand strangers your address from beyond.' },
  { id: 'voodoo-doll',    name: 'Voodoo Doll',             emoji: '\u{1FAC6}', category: 'occult', v: { holy: 0, other: 2,  occult: 7 },  blurb: 'Some assembly -- and some enemy -- required.' },
  { id: 'black-cat',      name: 'Black Cat',               emoji: '\u{1F408}‍⬛', category: 'occult', v: { holy: 0, other: 1, occult: 5 }, blurb: 'Crosses paths, curses days, ignores you completely.' },
  { id: 'broomstick',     name: 'Broomstick',              emoji: '\u{1F9F9}', category: 'occult', v: { holy: 0, other: 1,  occult: 4 },  blurb: 'Sweeps floors by day, sweeps skies by night.' },
  { id: 'salt-circle',    name: 'Salt Circle',             emoji: '\u{1F9C2}', category: 'occult', v: { holy: 0, other: 0,  occult: 3 },  blurb: 'Keeps demons out and, unfortunately, keeps you in.' },

  // -- Folk & Trinkets --------------------------------------------------------
  { id: 'horseshoe',       name: 'Lucky Horseshoe',        emoji: '\u{1F9F2}', category: 'folk', v: { holy: 1, other: 2, occult: 2 }, blurb: 'Luck, iron, and a 50/50 chance you hung it upside down.' },
  { id: 'four-leaf-clover', name: 'Four-Leaf Clover',      emoji: '\u{1F340}', category: 'folk', v: { holy: 1, other: 1, occult: 2 }, blurb: 'A one-in-ten-thousand mutation doing its absolute best.' },
  { id: 'rabbits-foot',    name: "Rabbit's Foot",          emoji: '\u{1F407}', category: 'folk', v: { holy: 0, other: 1, occult: 3 }, blurb: 'Deeply, deeply unlucky for exactly one rabbit.' },
  { id: 'lucky-penny',     name: 'Lucky Penny',            emoji: '\u{1FA99}', category: 'folk', v: { holy: 1, other: 1, occult: 1 }, blurb: "See a penny, pick it up; all day you'll have one cent." },
  { id: 'garden-gnome',    name: 'Garden Gnome',           emoji: '\u{1F344}', category: 'folk', v: { holy: 0, other: 1, occult: 2 }, blurb: 'Guards the petunias with unblinking ceramic menace.' },
  { id: 'rubber-duck',     name: 'Rubber Duck',            emoji: '\u{1F986}', category: 'folk', v: { holy: 0, other: 0, occult: 1 }, blurb: 'Debugs code, blesses baths, judges you in silence.' },
]
