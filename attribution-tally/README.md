# Attribution Tally

Audit editorial credits and flag entries without a usable label or source.

Load `./attribution-tally.js`, then use `<tidepost-attribution-tally>`.

## Integration

`records` accepts `item | original/agency/community/unknown | name or -` per line. A named credit is recorded, not legally cleared. Unknown sources and missing credits produce review actions.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-attribution` with the result in `detail`. An invalid draft retains the previous accepted calculation.
