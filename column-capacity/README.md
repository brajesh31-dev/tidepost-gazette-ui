# Column Capacity

Estimate the word budget after reserving lines for art.

Load `./column-capacity.js`, then use `<tidepost-column-capacity>`.

## Integration

`columns`, `lines`, `wordsPerLine`, `artLines`, and `copyWords` are whole values. Gross lines are columns × lines; multiply unreserved lines by estimated words per line. This is not actual font measurement.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-columns` with the result in `detail`. An invalid draft retains the previous accepted calculation.
