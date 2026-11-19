import { CSS } from './theme.mjs'
import { measured } from './palette.mjs'
import { BASE } from './self-card.mjs'
import {
  COLLECTIONS,
  EDGE_KINDS,
  GRAFTS,
  ISOTOPES,
  LIVE,
  MENDEL,
  REPO,
  SEEDS,
  SNAPSHOT,
  STATS,
  bomFor,
  byId,
  edges,
  membersOf,
} from './roy.mjs'

/** A site path, mounted. Nothing internal is written root-absolute. */
const at = (path = '') => `${BASE}${path}`

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export const ROUTES = [
  { path: '', title: 'What does it mean to rotate and make noise?', nav: 'Home' },
  { path: 'collections', title: 'Collections', nav: 'Collections' },
  { path: 'bom', title: 'Bill of materials', nav: 'Bill of materials' },
  { path: 'lineage', title: 'Lineage', nav: 'Lineage' },
  { path: 'isotope/roundel', title: 'The roundel isotope', nav: 'Isotope' },
]

const nav = (current) =>
  ROUTES.filter((route) => route.path)
    .map(
      (route) =>
        `<a href="${at(`${route.path}/`)}"${current === route.path ? ' aria-current="page"' : ''}>${esc(route.nav)}</a>`,
    )
    .join('')

const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <circle cx="16" cy="16" r="13" fill="none" stroke="var(--le-line)" stroke-width="2"/>
  <circle cx="16" cy="16" r="2.4" fill="var(--le-berry)"/>
  <path d="M16 3v4" stroke="var(--le-line)" stroke-width="2"/>
  <path d="M16 25v4" stroke="var(--le-line)" stroke-width="2"/>
  <path d="M25 9.5l-3.4 2" stroke="var(--le-line)" stroke-width="2"/>
  <path d="M10.4 20.5l-3.4 2" stroke="var(--le-line)" stroke-width="2"/>
  <circle cx="16" cy="3" r="1.6" fill="var(--le-berry-ink)"/>
</svg>`

export function layout({ title, description, current, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · le.roy</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#12201A">
<meta name="application-name" content="le.roy">
<link rel="icon" type="image/svg+xml" href="${at('favicon.svg')}">
<link rel="apple-touch-icon" href="${at('icons/apple-touch-icon.png')}">
<link rel="manifest" href="${at('manifest.json')}">
<link rel="canonical" href="${LIVE}/${current ? `${current}/` : ''}">
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
<header class="masthead">
  <a class="brand" href="${at()}"${current === '' ? ' aria-current="page"' : ''} aria-label="le.roy — rotate and make noise">
    ${MARK}
    <span class="brand__name">le<span class="brand__dot">.</span>roy</span>
    <span class="brand__sub">rotate · announce · refuse</span>
  </a>
  <nav class="nav" aria-label="Sections">${nav(current)}</nav>
</header>
<main class="main">${body}</main>
<footer class="footer">
  <p><b>le.roy</b> — seeds as manifestations of the 42i system. Snapshot ${SNAPSHOT}.</p>
  <nav aria-label="Elsewhere">
    <a href="https://james-gibson.github.io/le.gume/">le.gume</a>
    <a href="https://james-gibson.github.io/le.plot/">le.plot</a>
    <a href="https://james-gibson.github.io/le.stalk/">le.stalk</a>
    <a href="https://james-gibson.github.io/le.seo/">le.seo</a>
    <a href="${at('seed.json')}">seed.json</a>
    <a href="${at('llms.txt')}">llms.txt</a>
    <a href="https://github.com/${REPO}">source</a>
  </nav>
</footer>
</div>
</body>
</html>
`
}

// --- home -----------------------------------------------------------------

export function home() {
  const body = `<div class="page">
<p class="eyebrow">a seed about rotation</p>
<h1>What does it mean to<br><span class="accent">rotate and make noise?</span></h1>
<p class="lede">Every le.gume seed is a point in the 42i plane, made visible. Two axes decide what a
surface is: does it <em>rotate</em> — wobble so a reading cannot pin it — and how far does it
<em>announce</em>? This seed states both, so a build can disagree with a claim about a surface.</p>

<ul class="stats" aria-label="Model at a glance">
  <li><b>${STATS.seeds}</b> seeds</li>
  <li><b>${STATS.collections}</b> collections</li>
  <li><b>${STATS.rotating}</b> rotating</li>
  <li><b>${STATS.broadcasting}</b> broadcasting</li>
  <li><b>${STATS.isotopes}</b> isotopes</li>
  <li><b>${STATS.edges}</b> edges</li>
  <li><b>${STATS.grafts}</b> grafts</li>
</ul>

<div class="answers">
  <div class="answer">
    <h3>Rotation is the expensive axis</h3>
    <p>A fixed surface is a target; a moving one is a signal. The cost of mapping a rotating surface
    is the whole point. <a href="${at('collections/')}">Four collections, evaluated</a>.</p>
  </div>
  <div class="answer">
    <h3>Broadcast is the honest axis</h3>
    <p>How far a seed announces is how far a misread can travel. A silent seed can only be wrong
    quietly. <a href="${at('bom/')}">Each seed's axes, with the sources visible</a>.</p>
  </div>
  <div class="answer">
    <h3>Lineage is typed edges; a graft needs a reason</h3>
    <p>Cut-from, ships, composes. An edge that crosses lineage is a graft and must carry a claim.
    <a href="${at('lineage/')}">The graph, and the crossings</a>.</p>
  </div>
</div>

<h2>The finding this seed ships with</h2>
<p>${STATS.seeds} seeds, and exactly <b>${STATS.rotating}</b> of them rotates. That is not an accident:
it is the shape of the gap. A surface that never wobbles is one a reader can pin to a single answer,
and a surface that never announces is one nobody can catch being wrong. The fix is not to make every
seed rotate — it is to <em>state</em> the axis, so that a seed which claims security by obscurity can
be told, at build time, that it has not actually moved.</p>

<h2>Why a roundel</h2>
<p>A roundel is a disc that turns, and a heraldic roundel is a field the eye can read from any side —
rotate it and it still names the same thing. That is the claim this seed tests. Rotation is the
surface's way of refusing a fixed reading; broadcast is its way of refusing a quiet failure. The two
axes are the family's answer to "what is on your mind", answered politely: <em>state what moves and
state what carries</em>, then let the build disagree.</p>
<p>It is also the seed that proves its own point: it is cut from the starter, and its
<a href="${at('lineage/')}#mendel">Mendel table</a> says exactly what it kept and dropped.</p>

<h2>What this costs</h2>
<ul>
  <li><b>A model is a promise to keep it current.</b> The seed data is vendored from le.plot at the
  snapshot date; a new seed is invisible here until this file is edited, and the guard cannot tell
  the difference between "no new seeds" and "nobody looked".</li>
  <li><b>One rotation is thin evidence.</b> Exactly one seed rotates today. That is honest but
  under-proven: the axis is stated, and the proof of it is elsewhere.</li>
  <li><b>No pans.</b> The palette gate measures ink against ground; it does not measure the field
  behind it, and a build cannot see whether the page reads well.</li>
</ul>
</div>`
  return layout({
    title: 'What does it mean to rotate and make noise?',
    description:
      'Seeds as manifestations of the 42i system: whether each surface rotates and how far it announces, stated so a build can disagree.',
    current: '',
    body,
  })
}

// --- collections ----------------------------------------------------------

export function collections() {
  const blocks = COLLECTIONS.map((collection) => {
    const members = membersOf(collection)
    const chips = members.length
      ? members
          .map((seed) => `<span class="chip">${esc(seed.id)}</span>`)
          .join('')
      : '<span class="chip chip--empty">nothing yet — and that is stated, not hidden</span>'
    return `<section class="collection" aria-labelledby="c-${collection.id}">
  <div class="collection__head">
    <h2 id="c-${collection.id}">${esc(collection.title)}</h2>
    <span class="collection__count">${members.length} of ${SEEDS.length}</span>
  </div>
  <p class="collection__rule"><code>${esc(collection.rule)}</code></p>
  <dl class="collection__meta">
    <div><b>owner</b> · ${esc(collection.owner)}</div>
    <div><b>purpose</b> · ${esc(collection.purpose)}</div>
  </dl>
  <p class="collection__rule">${esc(collection.why)}</p>
  <div class="collection__members">${chips}</div>
</section>`
  }).join('\n')

  const body = `<div class="page">
<p class="eyebrow">collections</p>
<h1>A collection is a question<br><span class="accent">you can re-ask.</span></h1>
<p class="lede">A folder is where a file is. A collection is a predicate, an owner, a purpose and a
snapshot — so the member list can change without anybody editing a list.</p>

<p>This matters because "is this surface rotating" and "is this surface announcing" are the two
questions a security claim has to answer, and neither is a list. Calling both "the seeds" hides the
only interesting question, which is <em>who decides what is in it, and what happens when they are
wrong?</em></p>

<p>Each block below prints the rule as code and then the members the rule actually selects. If the
two disagree, the build fails before the page does. That is the whole trick: a collection is not a
document that describes a set; it is a function that produces one.</p>

${blocks}

<h2>What is not a collection</h2>
<ul>
  <li><b>"All my repositories."</b> No admission rule, no purpose, no owner — a directory listing
  with a possessive pronoun.</li>
  <li><b>A tag.</b> Tags are many-to-many and weightless: everything can have every tag, and no tag
  has to justify a member. A collection has to say why a seed is in it.</li>
  <li><b>The plot.</b> le.plot is a <em>registry</em>: it owns rows and their claims, and it is one
  collection's owner, not the collection itself.</li>
  <li><b>A honeypot.</b> A fake node left for a red team is a <em>surface</em>, not a collection: it
  is one address, not a predicate over the family.</li>
</ul>

<h2>Why the owner matters</h2>
<p>Without an owner, a collection drifts by accretion: something gets added because it was nearby.
With one, removal is a decision somebody can be asked about. The quiet collection below has a
purpose rather than a verdict — a seed that is only wrong quietly is not wrong, it is unobservable,
and the point of naming it is to make that difference a fact rather than a shrug.</p>
</div>`
  return layout({
    title: 'Collections are predicates with owners',
    description:
      'Four collections evaluated against the family: the rotating, the noisy, the quoted and the quiet.',
    current: 'collections',
    body,
  })
}

// --- BOM ------------------------------------------------------------------

export function bom() {
  const blocks = SEEDS.map((seed) => {
    const layers = bomFor(seed)
      .map((layer) => {
        const rows = layer.entries
          .map((entry) => `<dt>${esc(entry.name)}</dt><dd>${esc(entry.value)}</dd>`)
          .join('')
        return `<div class="layer">
  <h3>${esc(layer.layer)} <span class="tag tag--verified">${esc(layer.source)}</span></h3>
  <dl>${rows}</dl>
</div>`
      })
      .join('')
    return `<section class="bom" aria-labelledby="b-${esc(seed.id)}">
  <div class="bom__head"><h2 id="b-${esc(seed.id)}">${esc(seed.id)}</h2><span class="muted small">${esc(seed.role)}</span></div>
  <div class="bom__layers">${layers}</div>
</section>`
  }).join('\n')

  const body = `<div class="page">
<p class="eyebrow">bill of materials</p>
<h1>What a surface is made of,<br><span class="accent">axis by axis.</span></h1>
<p class="lede">npm tells you what you imported. A bill of materials tells you what you are made
of — including the parts nobody ships as a package: the distance from nominal, the rotation, the
broadcast.</p>

<p>Three axes, because they fail differently. <b>Distance</b>: how far the seed sits from nominal,
its rung. <b>Rotation</b>: whether the surface wobbles, and so is expensive to map. <b>Broadcast</b>:
how far it announces, and so how far a misread can travel. <b>Artifacts</b> carries the note the
registry or the seed left about itself.</p>

<p>Every entry says where it came from. <code>plot</code> means the claim is vendored from the
registry, <code>card</code> means the seed published it, <code>this seed</code> means le.roy
observed it. A seed that cannot state its rotation is not left blank — its axis is a claim about
what is unobserved, and the blank is the claim.</p>

<div class="table-wrap">
<table>
<thead><tr><th>layer</th><th>the question it answers</th><th>why it cannot be merged</th></tr></thead>
<tbody>
<tr><td><code>distance</code></td><td>how far is this from nominal?</td><td>changes when the registry re-rates it; a claim about position</td></tr>
<tr><td><code>rotation</code></td><td>does this surface wobble?</td><td>changes when a surface stops being fixed; the expensive axis</td></tr>
<tr><td><code>broadcast</code></td><td>how far does this announce?</td><td>changes when a seed goes wide; the honest axis</td></tr>
</tbody>
</table>
</div>

${blocks}

<h2>What the axes say</h2>
<p>${STATS.rotating} of ${STATS.seeds} surfaces rotates, and ${STATS.broadcasting} announce at mesh or wide.
A seed that neither rotates nor broadcasts is one a red team can map and a blue team cannot hear.
That is not a verdict on those seeds — it is the shape of the exposure, and this page states it
rather than smoothing it over.</p>

<h2>What a BOM is not</h2>
<ul>
  <li><b>Not a lockfile.</b> A lockfile is exact and unreadable; a BOM is coarse and arguable. You
  need both, and they answer different questions.</li>
  <li><b>Not a licence list.</b> Licences are one column of one layer — the legal one — and a bill
  that only lists licences tells you nothing about what runs.</li>
  <li><b>Not a promise of freshness.</b> Every entry carries a date and a source; a BOM without
  either is a memory.</li>
</ul>
</div>`
  return layout({
    title: 'A bill of materials in three axes',
    description:
      'Distance, rotation and broadcast for every seed in the family, each entry tagged with the source it came from.',
    current: 'bom',
    body,
  })
}

// --- lineage --------------------------------------------------------------

export function lineage() {
  const all = edges()
  const kinds = Object.entries(EDGE_KINDS).map(([kind, note]) => {
    const rows = all
      .filter((edge) => edge.kind === kind)
      .map(
        (edge) =>
          `<tr><td><code>${esc(edge.from)}</code></td><td>${esc(kind)}</td><td><code>${esc(edge.to)}</code></td><td>${esc(edge.claim ?? '—')}</td></tr>`,
      )
      .join('')
    return `<h3>${esc(kind)} <span class="muted small">— ${note}</span></h3>
<div class="table-wrap"><table>
<thead><tr><th>from</th><th>edge</th><th>to</th><th>claim</th></tr></thead>
<tbody>${rows || '<tr><td colspan="4" class="muted">no edges of this kind</td></tr>'}</tbody>
</table></div>`
  }).join('\n')

  const mendel = MENDEL.map((table) => {
    const rows = table.traits
      .map(
        (trait) =>
          `<tr><td>${esc(trait.trait)}</td><td class="verdict verdict--${trait.verdict}">${esc(trait.verdict)}</td><td>${esc(trait.detail ?? '')}</td></tr>`,
      )
      .join('')
    return `<section class="mendel" aria-labelledby="m-${esc(table.child)}">
<h3 id="m-${esc(table.child)}">${esc(table.parent)} × capability → ${esc(table.child)}</h3>
<p class="muted small">${esc(table.note)}</p>
<div class="table-wrap"><table>
<thead><tr><th>trait</th><th>verdict</th><th>detail</th></tr></thead>
<tbody>${rows}</tbody>
</table></div>
</section>`
  }).join('\n')

  const body = `<div class="page">
<p class="eyebrow">lineage</p>
<h1>A seed inherits a shape.<br><span class="accent">Not the family's memory.</span></h1>
<p class="lede">Lineage is not dependency. A cutting keeps the shape and gets its own life; a
dependency is imported and shared. The graph below keeps the two apart by naming the verb.</p>

<p>Three edge kinds. All are vertical. Direction is the child, the carrier, or the composed isotope —
never "related to", which is the word people use when they have not decided.</p>

${kinds}

<h2 id="grafts">Grafts</h2>
<p>A graft is the edge that crosses lineage: a seed cut from outside the family. It is legal, and it
is the one edge that must carry a claim, because the child inherits a shape it did not grow from
and the family's self-similarity claim stops applying at that seam.</p>
<p>${GRAFTS.length === 0 ? 'There are <b>zero grafts</b> today. Every seed in the model is cut from le.gume, which is itself a finding: the family has not tested its own inheritance rule against a foreign rootstock, and this page cannot tell you what would happen if it did.' : `${GRAFTS.length} graft(s) recorded.`}</p>

<h2 id="mendel">Mendel tables</h2>
<p>A crossing keeps some traits, adds some, and loses some. A table that lists only additions is a
press release; a table that lists only losses is an apology. The one below is the crossing this seed
has first-hand knowledge of, with every trait the parent has accounted for.</p>

${mendel}

<h2>The Mandelbrot claim</h2>
<p>Zoom into a seed and you find a card, isotopes, a guard. Zoom into a collection and you find
seeds with cards, isotopes and guards. Zoom into an isotope and you find scenarios, slots and a
refusal. The rule is the same at every scale — <em>declare, derive, refuse</em> — and only the noun
changes. For this seed the noun is <em>rotation</em>: a surface declares whether it moves, the build
derives what that means for a reader, and the guard refuses a surface that claims to rotate but does
not.</p>

<h2>What the graph refuses</h2>
<ul>
  <li><b>A cycle.</b> A seed cut from itself, directly or through others, is not a lineage.</li>
  <li><b>An unknown parent or isotope.</b> A name is an address; one that resolves to nothing is a
  rumour with a diagram.</li>
  <li><b>A graft without a claim.</b> Crossing lineage is allowed; crossing it silently is not.</li>
  <li><b>An isotope with no carrier.</b> A procedure nobody implements is a description.</li>
  <li><b>A Mendel table that ignores a trait.</b> The parent's traits are the denominator; a table
  that lists four of eight is not a table, it is a highlight reel.</li>
</ul>
</div>`
  return layout({
    title: 'Lineage, grafts and Mendel tables',
    description:
      'Cut-from, ships and composes — the three typed edges, the zero grafts, and the crossing that was measured.',
    current: 'lineage',
    body,
  })
}

// --- isotope --------------------------------------------------------------

export function isotope({ id, signature, canon, tokens, parts }) {
  const seed = byId('le.roy')
  const slots = ISOTOPES.find((entry) => entry.name === 'roundel').slots
  const body = `<div class="page page--doc">
<p class="eyebrow">isotope</p>
<h1>The roundel isotope</h1>
<p class="lede">A roundel is a disc that turns, and a heraldic roundel is a field the eye can read
from any side. That is the procedure: a surface that rotates so no single reading pins it, and
announces so a misread cannot hide quietly.</p>

<h2>The identity</h2>
<pre><code>isotope    ${esc(id)}
signature  ${esc(signature)}  (hmac-sha256, key seed-42)
canon      ${esc(canon)}
source     features/roundel.feature</code></pre>
<p class="small muted">Run <code>npm run isotope</code> to re-derive it with the real canon. If the
number above is not what that command prints, the page is wrong and the build should be stopped.</p>

<h2>The instruction slots</h2>
<div class="table-wrap"><table>
<thead><tr><th>slot</th><th>fill with</th><th>what the build does</th></tr></thead>
<tbody>
<tr><td><code>surface</code></td><td>a seed row with its rung, rotation and broadcast</td><td>the subject of the table; a row without a source is refused</td></tr>
<tr><td><code>span</code></td><td>how far the surface announces — local, mesh or wide</td><td>an unknown span fails the build; a silent seed is named, not hidden</td></tr>
<tr><td><code>cadence</code></td><td>how often the surface rotates</td><td>a cadence the seed cannot state is a blank the build prints</td></tr>
</tbody>
</table></div>

<h2>The refusals</h2>
<ol>
  <li><b>A cycle in the lineage.</b> A cutting cut from itself.</li>
  <li><b>A parent or isotope that resolves to nothing.</b></li>
  <li><b>A graft without a claim.</b> Crossing lineage is a decision, not a detail.</li>
  <li><b>An isotope with no carrier.</b> A procedure nobody implements.</li>
  <li><b>A collection that matches nothing and does not say it expects to.</b> An empty result is a
  claim; a default is a bug.</li>
</ol>

<h2>Why this isotope and not a spreadsheet</h2>
<p>A spreadsheet can hold the same rows and will not refuse anything. The isotope's contribution is
the refusals: they are the difference between a document that describes the family and a model that
can disagree with it. Rotation is the axis a fixed surface cannot fake — a seed either wobbles or it
is mappable, and the build states which.</p>

<h2>Built from the existing pickles</h2>
<p>This isotope is <b>silverskin</b> (a self-documenting site that ships itself): the site shape, the
guard and the model-as-code, applied to the question of what a surface is. It is the genotype side of
the family — the procedure for reading rotation, where the roundel is the procedure for refusing a
fixed reading.</p>

<h2>Status: proposed</h2>
<p>First home is here, beside its carrier. The proposal is to file it upstream as
<code>isotope/features/roundel.feature</code> with the refusals as policy, because "a model that
refuses" is the family's own standard and this is the first isotope that applies it to the question
of whether a surface moves.</p>

<p class="small muted">Carrier: <a href="${seed ? LIVE : '#'}">${esc(seed ? seed.id : 'le.roy')}</a> · the model is
<code>src/roy.mjs</code> · the scenarios are run by <code>npm run check</code>.</p>
</div>`
  return layout({
    title: 'The roundel isotope',
    description:
      "Rotate a surface and announce it far and wide: slots for the surface, the span and the cadence, with five refusals.",
    current: 'isotope/roundel',
    body,
  })
}

export function notFound() {
  return layout({
    title: 'No row here',
    description: 'That address is not in the model.',
    current: '404',
    body: `<div class="page"><p class="eyebrow">404</p><h1>No row here.</h1>
<p>That address is not in the model. <a href="${at()}">Back to the collections</a>, or read the
<a href="${at('lineage/')}">lineage</a>.</p></div>`,
  })
}

// --- palette page? no: the guard measures; the site states. ----------------

export function paletteLine() {
  return measured()
    .filter((pair) => !pair.pass)
    .map((pair) => `${pair.fg} on ${pair.bg}: ${pair.ratio.toFixed(2)} < ${pair.min}`)
    .join(', ')
}
