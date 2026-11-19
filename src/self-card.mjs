/**
 * The seed's own card, published at /seed.json.
 *
 * Same contract as the rest of the family: a pitch site quotes this instead of
 * writing copy about the seed, and every field here is also stated on the site.
 */
/** GitHub Pages serves a project site under /<repo>/, not at the root. */
export const BASE = '/le.roy/'

export const SELF_CARD = {
  version: 1,
  id: 'le.roy',
  name: 'le.roy',
  preferred: 'le.roy',
  verb: 'rotate and make noise',
  kind: 'seed',
  live: 'https://james-gibson.github.io/le.roy',
  repo: 'james-gibson/le.roy',
  rung: 1,
  description:
    'Seeds as manifestations of the 42i system: whether each surface rotates and how far it announces, stated so a build can disagree with it.',
  pitches: {
    reader:
      'Ten seeds measured on two axes — rotation and broadcast — with the one that wobbles named, not hidden.',
    grower:
      'The model that tells you which surfaces are expensive to map and which are only ever wrong quietly.',
    maintainer:
      'A guard that refuses a lineage cycle, a graft without a claim and a collection that quietly matches nothing.',
    packager:
      'The roundel isotope: rotate a surface and announce it far and wide, with slots for surface, span and cadence.',
  },
  voices: ['reader', 'grower', 'maintainer', 'packager'],
  goals: ['try', 'verify', 'adopt'],
  ships: ['roundel'],
  builtFrom: ['silverskin'],
}

export const IDENTITY = {
  id: 'oRPiUO-bbR1ena9EZUZ9dH58F9RF-YJFZQSVGX6QBpw',
  signature: '8de23797e4f5a7f5',
  canon: '36 tokens, 8 parts',
  tokens: 36,
  parts: 8,
}
