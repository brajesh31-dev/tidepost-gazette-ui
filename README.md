![Tidepost Gazette waterfront edition banner](docs/tidepost-banner.svg)

# Tidepost Gazette UI
Ten browser-native newsroom planning controls, presented on a vintage cobalt-and-orange waterfront press. Stage a lead story on the moving masthead, calculate edition budgets, and keep track of review evidence. Nothing writes an article, verifies sources remotely, or publishes an edition.

## Contents
- [Try the gallery](#try-the-gallery)
- [Integrate a component](#integrate-a-component)
- [Verify and build](#verify-and-build)
- [Project guides](#project-guides)

## Try the gallery
Serve the checkout with `python3 -m http.server 4173` and visit `http://localhost:4173`. Every device works directly in the gallery; each standalone route imports only one component. In Lead Story Proof, try preparing an unverified story, then choose a verified story and apply it. The masthead moves during a proof; the edition's retained lead only changes on explicit commit.

## Integrate a component
Copy a self-contained JS module or import its named umbrella subpath. Each module also has its own locally packable manifest. These names are not claims of registry availability.

| Instrument | Integration guide | Package suffix |
| --- | --- | --- |
| [Lead Story Proof](lead-story/) | [Inputs and events](lead-story/README.md) | `-lead-story` |
| [Column Capacity](column-capacity/) | [Inputs and events](column-capacity/README.md) | `-column-capacity` |
| [Reading-Time Estimate](reading-time/) | [Inputs and events](reading-time/README.md) | `-reading-time` |
| [Deadline Order](deadline-order/) | [Inputs and events](deadline-order/README.md) | `-deadline-order` |
| [Attribution Tally](attribution-tally/) | [Inputs and events](attribution-tally/README.md) | `-attribution-tally` |
| [Coverage Checklist](coverage-checklist/) | [Inputs and events](coverage-checklist/README.md) | `-coverage-checklist` |
| [Headline Line Proof](headline-proof/) | [Inputs and events](headline-proof/README.md) | `-headline-proof` |
| [Edition Window](edition-window/) | [Inputs and events](edition-window/README.md) | `-edition-window` |
| [Fact-Check Ledger](fact-check-ledger/) | [Inputs and events](fact-check-ledger/README.md) | `-fact-check-ledger` |
| [Photo Crop Loss](photo-crop-loss/) | [Inputs and events](photo-crop-loss/README.md) | `-photo-crop-loss` |

The umbrella name is `@brajesh31-dev/tidepost-gazette-ui`. Add the table suffix for an independent package.

```html
<tidepost-lead-story id="proof"></tidepost-lead-story>
<script type="module">
  import './lead-story/lead-story.js';
  const proof = document.querySelector('#proof');
  proof.stories = [
    { id: 'pier', headline: 'East pier works begin', desk: 'Harbor', status: 'verified', words: 280 },
    { id: 'lights', headline: 'Market considers later hours', desk: 'City', status: 'draft', words: 190 }
  ];
  proof.allowance = 310;
  proof.addEventListener('tidepost-lead-commit', e => console.log(e.detail));
</script>
```

## Verify and build
Run `npm test` for model and import contracts, `npm run test:packages` for all eleven offline installs, and `CHROME_PATH=/path/to/chromium npm run test:browser` for the gallery and every standalone route. `npm run build` produces a static `dist/` stamped with the exact source commit. Repeat browser checks with `SITE_ROOT=dist`.

## Project guides
[Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Asset notice](NOTICE.md) · [MIT license](LICENSE).

## Hosted gallery and packages

[Live tools](https://brajesh31-dev.github.io/tidepost-gazette-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/tidepost-gazette-ui/releases)

Use the `@brajesh31-dev` scope with `https://npm.pkg.github.com` to install `@brajesh31-dev/tidepost-gazette-ui@1.0.0` or one instrument from the list. Configure authentication without committing credentials. Browser-only websites can serve the tagged assets.
