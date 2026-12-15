# Reading-Time Estimate

Compare shorter and longer reading estimates, including optional fixed media time.

Load `./reading-time.js`, then use `<tidepost-reading-time>`.

## Integration

`words` plus `slow` and `fast` words per minute produce an upward-rounded seconds interval. `mediaSeconds` is added to both bounds.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-reading` with the result in `detail`. An invalid draft retains the previous accepted calculation.
