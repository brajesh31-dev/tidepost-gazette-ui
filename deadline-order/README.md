# Deadline Order

Sort named tasks by actual UTC deadline or priority followed by deadline.

Load `./deadline-order.js`, then use `<tidepost-deadline-order>`.

## Integration

`queue` accepts `task | YYYY-MM-DDTHH:mm | priority` per line. All times including `now` are UTC; `order` is `time` or `priority`. Priorities are 1–3, where 1 is most urgent. Equal records keep their input order.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-deadlines` with the result in `detail`. An invalid draft retains the previous accepted calculation.
