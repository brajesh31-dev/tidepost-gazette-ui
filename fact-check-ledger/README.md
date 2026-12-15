# Fact-Check Ledger

Track current citation status and surface critical open claims.

Load `./fact-check-ledger.js`, then use `<tidepost-fact-check-ledger>`.

## Integration

`claims` accepts `label | critical/normal | pending/cited/disputed | evidence reference or -` per line. A cited row requires a reference; this tool does not open, assess or verify the evidence.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-fact-checks` with the result in `detail`. An invalid draft retains the previous accepted calculation.
