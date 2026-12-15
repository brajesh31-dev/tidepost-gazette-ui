# Headline Line Proof

Arrange existing copy into approximate lines without writing or altering the words.

Load `./headline-proof.js`, then use `<tidepost-headline-proof>`.

## Integration

`headline` is supplied copy; `measure` is a grapheme-cell budget (8–60); `lineLimit` is 1–12. A word wider than the budget is shown rather than split or deleted. Font metrics and complex typography require separate typesetting review.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-headline` with the result in `detail`. An invalid draft retains the previous accepted calculation.
