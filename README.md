# Sales Pipeline Steroid

![Sales Pipeline Steroid](assets/hero.svg)

**Deals, stages, probability-weighted forecast and the bottleneck choking your quarter — without a CRM seat fee.**

Free forever · MIT · one HTML file · local-first · no sign-up, no CDN, no tracking.

## The problem

Pipeline truth hides in a bloated CRM — or worse, in your head — so forecasts are vibes and bottlenecks stay invisible.

## The result

Every deal, stage and probability in one view: weighted forecast, conversion snapshot, tightest step, CSV out.

## Try it (30 seconds)

1. Download `index.html` (or clone this repo).
2. Open it in any modern browser — phone or desktop. That's it.
3. Click **Load sample data**, poke the numbers, then enter your own.
4. Export JSON to back up or move devices; import it back anytime.

No install, no build step, no account. Your data lives only in your browser's `localStorage`.

## What's inside

- Stage pipeline: Lead to Won/Lost with default probabilities
- Probability-weighted forecast + open pipeline
- Conversion snapshot and bottleneck call-out
- Win rate and average deal size
- One-click CSV export for spreadsheets/CRM import
- Sample data, JSON import/export, localStorage

## Honest limits

A local planning tool, not a CRM: no sync, sharing, reminders or email tracking. Forecasts are only as honest as your probabilities; conversion is a current-stage snapshot, not cohort history.

## Run the tests

```bash
node tests/test.js
```

Pure logic lives between `//PURE_START` and `//PURE_END` in `index.html`; the test extracts and verifies it directly — no dependencies.

## Licence

MIT — free for personal and commercial use. See [LICENSE](LICENSE).
