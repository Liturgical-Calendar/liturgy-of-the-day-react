# Move off Create React App to Vite, and fix the package's shape

**Status:** draft, awaiting approval (2026-12-06).
**Size:** small change: a short design.

## Why

Create React App (`react-scripts` 5) is unmaintained. It pins `webpack-dev-server` 4, which carries six Dependabot
alerts fixed only in 5.x, and it forces a pile of `resolutions` overrides to keep the rest of its tree patched
(PR #24). It is also declared in `dependencies`, alongside the deprecated `@babel/polyfill`, so anyone installing the
component pulls the whole CRA toolchain.

## How it works today

- `src/lib/` is the component (`LiturgyOfTheDay`, six bundled locale files). `yarn build` runs plain Babel over it into
  the committed `dist/`, which is what consumers use (the package is not on npm).
- `src/App.js` + `src/index.js` + `public/index.html` are a demo page, served by `react-scripts start` (`yarn start`),
  built by `buildApp`, and served over HTTPS as `liturgyoftheday.com` with local certificates by `startProd`.
- `yarn test` runs `react-scripts test`, which finds no tests.

## Goals

- No CRA, no `webpack-dev-server`; the six alerts close, and PR #24's CRA-specific `resolutions` go away.
- The demo keeps working: a dev server, a production build, and the HTTPS `liturgyoftheday.com` variant.
- `dist/` becomes a proper library build that does not drag build tooling or a second React into consumers.
- One smoke test, so `yarn test` checks something.

## Non-goals

- Client-key auto-registration (designed separately, together with the API work).
- Changing the component's behaviour, props, markup or the API URLs it calls.
- Publishing to npm or converting to TypeScript.

## Anti-goals

- A consumer that ends up with two copies of React, or whose own i18next language the component changes.

## Approaches

- **Vite (chosen).** Default React toolchain today; dev server plus a library mode, so one tool covers both the demo and
  `dist/`.
- Parcel: also zero-config, but its library output is weaker and it is less used for React libraries.
- Plain esbuild/Rollup scripts: less tooling, but the dev server and HMR would have to be assembled by hand.

## Design

**Toolchain.** `vite` 8, `@vitejs/plugin-react`, `vitest`, `@testing-library/react`, `jsdom` as devDependencies.
Remove `react-scripts`, `@babel/polyfill`, `@babel/*`, `babel.config.json`, the unused `typescript` 4.6.3, and every
`resolutions` entry that only existed for CRA's tree. `.nvmrc` moves to Node 22 (Vite 8 needs 20.19+ or 22.12+,
Vitest 5 needs 22.12+).

**Files.** Files containing JSX are renamed `.js` → `.jsx` (Vite's default loader). `index.html` moves to the repo
root, as Vite expects, and drops its links to `manifest.json` and `favicon.ico`, which do not exist. `public/` is
removed if empty afterwards.

**Scripts** (names kept where they already exist):

| Script      | Does                                                                               |
|-------------|------------------------------------------------------------------------------------|
| `start`     | `vite`: demo dev server                                                            |
| `startProd` | `vite --mode prod`: HTTPS on `liturgyoftheday.com`, certificates from `certs/`     |
| `buildApp`  | `vite build`: demo build into `build/` (already gitignored)                        |
| `build`     | `vite build --config vite.lib.config.js`: library build into `dist/`               |
| `test`      | `vitest run`                                                                       |
| `i18n`      | `i18next-scanner` (unchanged tool, if a script for it is added)                    |

**Library build (`dist/`).** Library mode with entry `src/lib/index.js`, ES module output `dist/index.js` (keeping the
path `module` and `browser` already point at) plus `dist/index.cjs`. Locale JSON is inlined. `react`, `react-dom`,
`react/jsx-runtime`, `i18next` and `react-i18next` are external. `package.json` gains an `exports` map
(`import`/`require`) and `"sideEffects": false`.

**Dependencies.** `react` and `react-dom` (`>=18`), `i18next` (`>=26`) and `react-i18next` (`>=17`) become
`peerDependencies` (and devDependencies, for the demo and tests). `dependencies` ends up empty.

**i18next instance (needed by the anti-goal).** Today the component initialises and calls `changeLanguage` on the
*global* i18next instance at import time. Once i18next is a peer dependency, that instance is the host app's, so the
component would overwrite the host's language. The component instead creates its own instance with
`i18n.createInstance()` and passes it to `useTranslation(..., { i18n })`. Rendered output is unchanged.

**Test.** One Vitest + Testing Library smoke test: render `LiturgyOfTheDay` with `fetch` mocked to fixture responses,
assert the title and one event appear, and assert the global i18next language was not changed.

**`dist/` is still committed,** regenerated in the same PR.

## Delivery

Branch `build/vite-migration`, stacked on PR #24 (`fix/security-dependency-alerts`). Its PR targets `main` once #24 is
merged. Verified by: install, `yarn test`, `yarn build`, `yarn buildApp`, the dev server serving the demo, and
`yarn npm audit --all --recursive` showing no `webpack-dev-server` advisories.

## Left to the builder

- Whether Yarn PnP (current `nodeLinker`) works cleanly with Vite 8 and Vitest; switching to `node-modules` is
  acceptable if it does not.
- How `startProd` reads the certificate paths (a `vite.config.js` mode check or env variables).
- Fixture contents for the smoke test.
