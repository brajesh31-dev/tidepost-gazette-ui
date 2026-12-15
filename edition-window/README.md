# Edition Window

Convert an edition window between explicit fixed UTC offsets.

Load `./edition-window.js`, then use `<tidepost-edition-window>`.

## Integration

`opens` and `closes` are ordered local datetimes, at most 14 days apart. `zoneOffset` and `readerOffset` are explicit signed offsets such as +05:30. Supply the actual offset for the date; DST is not inferred.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-window` with the result in `detail`. An invalid draft retains the previous accepted calculation.
