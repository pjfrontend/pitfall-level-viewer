# Pitfall! & LFSR Explorer

How does a 4 KB Atari 2600 cartridge hold 255 jungle screens? It doesn't. It
holds **one byte** and a rule for turning that byte into the next one.

This project takes that trick apart:

* **Explorer** - walk all 255 screens of *Pitfall!* and watch the byte behind
  each one light up, bit by bit.
* **LFSR Lab** - push an 8, 16 or 32 bit linear feedback shift register
  forward and back, see the taps, and check the period.
* **How it works** - a written walkthrough of the whole idea, with tables
  generated from the same code the app runs.

**Live demo:** <https://philjonas.github.io/pitfall-level-viewer/>

## The idea in 60 seconds

1. Screen 1 is the byte `0xC4`.
2. To walk right, XOR bits 7, 5, 4 and 3 into one new bit, shift the byte left,
   and drop the new bit in at the bottom. That is screen 2. Repeat.
3. These taps are *maximal length*: the byte visits every non-zero value
   exactly once, then loops. So there are exactly **255** screens, and walking
   off the end puts you back at screen 1.
4. The step is reversible, so walking left is the inverse step. Nothing is
   stored either way.
5. The byte *is* the level: bits 7-6 pick the trees, bits 5-3 the pit, bits 2-0
   the object on the path.

The full version, with diagrams of the bits, is on the **How it works** page.

## Getting started

Requires [Node.js](https://nodejs.org/) 18+ and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

| Script            | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `pnpm dev`        | Start the dev server                                |
| `pnpm build`      | Typecheck, then build the site into `docs/`         |
| `pnpm preview`    | Serve the production build locally                  |
| `pnpm test`       | Run the test suite once                             |
| `pnpm test:watch` | Re-run tests on change                              |

GitHub Pages serves this repo from `docs/`, so run `pnpm build` and commit the
result to publish.

## Project structure

```
src/
  components/   AtariButton, BitStrip, KeyValue, NavBar, NumberDisplay,
                ScreenDisplay, StageDataPanel (each with its own .css)
  containers/   App shell and routes
  helpers/      Lfsr (generic 8/16/32 bit LFSR), PitfallAlgo, ScreenAnalyser,
                CanvasHelpers, NumberFormatter
  images/       Sprite layers, inlined as base64 PNGs
  pages/        ExplorerPage, LfsrLabPage, HowItWorksPage
  state/        MobX store and shared constants
test/           Mirrors src/ one to one (test/helpers/Lfsr.test.ts tests
                src/helpers/Lfsr.ts, and so on)
docs/           Built site for GitHub Pages
```

`src/helpers/Lfsr.ts` is the single source of truth for the shift register. It
is the TypeScript successor of the standalone `lfsr` project, and Pitfall's
`left_random` / `right_random` are thin wrappers around it.

## Further reading

* [Integer Math in JavaScript](https://james.darpinian.com/blog/integer-math-in-javascript)
* [MDN: Unsigned right shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift)
* [LFSR tap table (PDF)](https://datacipy.cz/lfsr_table.pdf)
* [Demystifying the LFSR](https://www.moria.us/articles/demystifying-the-lfsr/)
* [Pitfall LFSR analysis - Evoniuk](https://evoniuk.github.io/posts/pitfall.html)
* [Pitfall LFSR analysis - MeatFighter](https://meatfighter.com/pitfall/)
* [Pitfall reverse engineering - Samiam (1)](https://www.samiam.org/blog/20130608.html)
* [Pitfall reverse engineering - Samiam (2)](https://www.samiam.org/blog/20130616.html)

## Contributing

Issues and pull requests are welcome.

## License

MIT, as stated in the original READMEs. Note that neither repository currently
contains a `LICENSE` file; add one so the terms are actually in the repo.
