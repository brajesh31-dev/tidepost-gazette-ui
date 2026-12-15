# Photo Crop Loss

Estimate the pixel rectangle and discarded area for a requested aspect ratio.

Load `./photo-crop-loss.js`, then use `<tidepost-photo-crop-loss>`.

## Integration

`width` and `height` are integer source pixels; `ratioW` and `ratioH` describe the target aspect. `anchor` is `start`, `center`, or `end`; a pixel-aligned crop can differ slightly from the ideal aspect. No actual file is uploaded, viewed or saved.

Set the partial `inputs` object to change values as a group, and read `result` for a copied calculation. Valid native input emits composed `tidepost-photo-crop` with the result in `detail`. An invalid draft retains the previous accepted calculation.
