/**
 * The model: the family as manifestations of the 42i system.
 *
 * Every le.gume seed is a point in the 42i plane, made visible: its rung is the
 * distance from nominal, its rotation is whether the surface wobbles (expensive
 * to map), and its span is how far it announces (observable, or wrong quietly).
 * "Rotate and make noise" is the axis a seed is measured on.
 */

export const SNAPSHOT = '2026-11-18'
export const SLUG = 'le.roy'
export const LIVE = 'https://james-gibson.github.io/le.roy'
export const REPO = 'james-gibson/le.roy'

/**
 * A seed is a manifestation of the 42i system. `rung` is the distance band from
 * le.plot's registry; `rotates` and `span` are le.roy's own observation of the
 * two axes. Every seed is cut from le.gume except le.gume itself.
 */
export const SEEDS = [
  { id: 'le.gume', role: 'starter', cutFrom: null, rung: 2, rotates: false, span: 'wide', via: 'plot', note: 'the starter; announces everything it ships' },
  { id: 'le.go', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'mesh', via: 'plot', note: 'the 42i system explained through citations' },
  { id: 'le.gume-energy', role: 'seed', cutFrom: 'le.gume', rung: 0, rotates: false, span: 'local', via: 'plot', note: 'a household solar record; quiet by design' },
  { id: 'le.gume-shell', role: 'seed', cutFrom: 'le.gume', rung: 3, rotates: false, span: 'mesh', via: 'plot', note: 'the operated shell; many pickles, no wobble' },
  { id: 'le.railhead', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'local', via: 'plot', note: 'a sandbox; the cream-on-cream finding is its noise' },
  { id: 'that-train-dashboard', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'local', via: 'plot', note: 'a research dashboard; quiet unless asked' },
  { id: 'le.ad', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'wide', via: 'card', note: 'the empty desk; announces its emptiness' },
  { id: 'le.seo', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'wide', via: 'card', note: 'the pitch; the loudest seed, on purpose' },
  { id: 'le.stalk', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: false, span: 'wide', via: 'card', note: 'the seed about seeds; publishes its own bill' },
  { id: 'le.roy', role: 'seed', cutFrom: 'le.gume', rung: 1, rotates: true, span: 'wide', via: 'this seed', ships: ['roundel'], note: 'rotate and make noise: the one that wobbles' },
]

/** The procedure: rotate a surface and announce it far and wide. */
export const ISOTOPES = [
  {
    name: 'roundel',
    home: `${LIVE}/isotope/roundel/`,
    problem: 'rotate a surface and announce it far and wide',
    builtFrom: ['silverskin'],
    slots: ['surface', 'span', 'cadence'],
  },
]

/** A collection is a predicate with an owner, a purpose and a snapshot. */
export const COLLECTIONS = [
  {
    id: 'rotating',
    title: 'the rotating',
    rule: 'a seed whose surface wobbles',
    predicate: (seed) => seed.rotates === true,
    owner: 'the procedure',
    purpose: 'what is expensive to map',
    why: 'a fixed surface is a target; a moving one is a signal',
  },
  {
    id: 'broadcasting',
    title: 'the noisy',
    rule: 'a seed whose span is mesh or wide',
    predicate: (seed) => seed.span === 'mesh' || seed.span === 'wide',
    owner: 'the mirror',
    purpose: 'what a misread cannot hide behind',
    why: 'a silent seed can only be wrong quietly',
  },
  {
    id: 'quoted',
    title: 'the quoted',
    rule: 'a seed that publishes a card',
    predicate: (seed) => seed.via === 'card' || seed.via === 'this seed',
    owner: 'the seed',
    purpose: 'what a pitch site can quote instead of writing copy',
    why: 'the card is the seed speaking for itself',
  },
  {
    id: 'quiet',
    title: 'the quiet',
    rule: 'a seed whose span is local',
    predicate: (seed) => seed.span === 'local',
    owner: 'the registry',
    purpose: 'the seeds a mirror cannot reach',
    why: 'local is not wrong; it is unobservable',
    mayBeEmpty: true,
  },
]

/** Typed edges. */
export const EDGE_KINDS = {
  cutFrom: 'a seed cut from another — vertical, within lineage',
  ships: 'a seed carries an isotope — the procedure has a carrier',
  composes: 'an isotope built from another — the genotype of the genotype',
}

export const GRAFTS = []

/** The crossing this seed has first-hand knowledge of. */
export const MENDEL = [
  {
    child: 'le.roy',
    parent: 'le.gume',
    note: 'keeps the discipline, drops the framework, adds the rotation model',
    traits: [
      { trait: 'build spine', verdict: 'kept' },
      { trait: 'publish guard', verdict: 'kept', detail: 'same job, no bundler' },
      { trait: 'content model', verdict: 'lost', detail: 'the model is code; the pages are rendered from it' },
      { trait: 'jsx spine', verdict: 'lost', detail: 'one generator, no framework' },
      { trait: 'rotation axis', verdict: 'added', detail: 'a seed either rotates or it is mappable' },
      { trait: 'broadcast axis', verdict: 'added', detail: 'a seed either announces or it is wrong quietly' },
      { trait: 'roundel isotope', verdict: 'added', detail: 'rotate and make noise, as a procedure' },
    ],
  },
]

// --- derivation -----------------------------------------------------------

export const byId = (id) => SEEDS.find((seed) => seed.id === id)

export function membersOf(collection, seeds = SEEDS) {
  return seeds.filter((seed) => collection.predicate(seed))
}

export function edges() {
  const list = []
  for (const seed of SEEDS) {
    if (seed.cutFrom) list.push({ kind: 'cutFrom', from: seed.id, to: seed.cutFrom })
    for (const isotope of seed.ships ?? []) list.push({ kind: 'ships', from: seed.id, to: isotope })
  }
  for (const isotope of ISOTOPES) {
    for (const parent of isotope.builtFrom) list.push({ kind: 'composes', from: isotope.name, to: parent })
  }
  for (const graft of GRAFTS) list.push({ kind: 'graft', from: graft.child, to: graft.parent, claim: graft.claim })
  return list
}

/** The bill of materials: distance, rotation, broadcast. */
export function bomFor(seed) {
  return [
    { layer: 'distance', source: seed.via, entries: [{ name: 'rung', value: String(seed.rung) }] },
    { layer: 'rotation', source: seed.via, entries: [{ name: 'rotates', value: seed.rotates ? 'yes — expensive to map' : 'no — mappable' }] },
    { layer: 'broadcast', source: seed.via, entries: [{ name: 'span', value: seed.span }] },
    { layer: 'artifacts', source: seed.via, entries: [{ name: 'note', value: seed.note }] },
  ]
}

/** Walk the cut-from edges; a cycle is not a lineage. */
export function assertAcyclic(seeds = SEEDS) {
  const parent = new Map(seeds.map((seed) => [seed.id, seed.cutFrom]).filter(([, cutFrom]) => cutFrom))
  for (const seed of seeds) {
    const seen = new Set([seed.id])
    let at = parent.get(seed.id)
    while (at) {
      if (seen.has(at)) throw new Error(`roy: "${seed.id}" is cut from itself`)
      seen.add(at)
      at = parent.get(at)
    }
  }
}

/** A graft is a cross-lineage edge and must name a claim. */
export function assertGraft(graft) {
  if (!graft.child || !graft.parent) throw new Error('roy: a graft names no child or parent')
  if (!graft.claim?.trim()) throw new Error(`roy: graft "${graft.child} → ${graft.parent}" has no claim`)
}

/** Every parent trait must be accounted for. */
export function mendelGaps(table, parentTraits) {
  const stated = new Set(table.traits.map((row) => row.trait))
  return parentTraits.filter((trait) => !stated.has(trait))
}

export function assertModel({ seeds = SEEDS, isotopes = ISOTOPES, collections = COLLECTIONS, grafts = GRAFTS } = {}) {
  const ids = new Set(seeds.map((seed) => seed.id))
  if (ids.size !== seeds.length) throw new Error('roy: two seeds share an id')
  for (const seed of seeds) {
    if (!['starter', 'seed'].includes(seed.role)) throw new Error(`roy: "${seed.id}" has no role`)
    if (!seed.via) throw new Error(`roy: "${seed.id}" has no source`)
    if (!['local', 'mesh', 'wide'].includes(seed.span)) throw new Error(`roy: "${seed.id}" has an unknown span`)
    if (!Number.isInteger(seed.rung)) throw new Error(`roy: "${seed.id}" has no rung`)
    if (seed.cutFrom && !ids.has(seed.cutFrom)) throw new Error(`roy: "${seed.id}" is cut from "${seed.cutFrom}", which is not in the model`)
  }
  assertAcyclic(seeds)
  const isotopeNames = new Set(isotopes.map((i) => i.name))
  for (const isotope of isotopes) {
    if (!seeds.some((seed) => seed.ships?.includes(isotope.name))) {
      throw new Error(`roy: "${isotope.name}" is on the shelf with no carrier`)
    }
  }
  for (const collection of collections) {
    if (!membersOf(collection, seeds).length && !collection.mayBeEmpty) {
      throw new Error(`roy: collection "${collection.id}" matches nothing`)
    }
  }
  for (const table of MENDEL) {
    if (!ids.has(table.child) || !ids.has(table.parent)) throw new Error(`roy: Mendel table for "${table.child}" names an unknown seed`)
    for (const row of table.traits) {
      if (!['kept', 'added', 'lost'].includes(row.verdict)) throw new Error(`roy: "${table.child}" trait "${row.trait}" has verdict "${row.verdict}"`)
    }
  }
  for (const graft of grafts) assertGraft(graft)
}

assertModel()

export const STATS = {
  seeds: SEEDS.length,
  rotating: membersOf(COLLECTIONS.find((c) => c.id === 'rotating')).length,
  broadcasting: membersOf(COLLECTIONS.find((c) => c.id === 'broadcasting')).length,
  quoted: membersOf(COLLECTIONS.find((c) => c.id === 'quoted')).length,
  isotopes: ISOTOPES.length,
  edges: edges().length,
  collections: COLLECTIONS.length,
  grafts: GRAFTS.length,
}
