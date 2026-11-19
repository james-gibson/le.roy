# le.roy

Seeds as manifestations of the 42i system: whether each surface rotates and how far it announces.

Live: https://james-gibson.github.io/le.roy/

Three questions, answered as things a build can check rather than as prose:

- **Does the surface rotate?** Rotation is the expensive axis. A fixed surface is a target; a
  moving one is a signal. The model states, per seed, whether it wobbles.
- **How far does it announce?** Broadcast is the honest axis. A seed whose span is `local`, `mesh`
  or `wide` announces that far — and a silent seed can only be wrong quietly.
- **What connects seeds across lineage?** Three typed edges. An edge that crosses lineage is a graft
  and must carry a claim.

The seed introduces **roundel**, an isotope for rotating a surface and announcing it far and wide.
It ships five refusals: a lineage cycle, an unknown parent, a graft without a claim, an isotope with
no carrier, and a collection that quietly matches nothing.

## Build

```sh
npm run build    # icons, pages, card, manifest
npm run check    # the isotope, executed against the model and broken fixtures
npm run verify   # the publish guard
npm run isotope  # re-derive the isotope id with the canon
```

No dependencies: one generator, one model, one guard.
