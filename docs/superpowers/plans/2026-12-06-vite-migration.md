# Vite Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans
> to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Create React App with Vite for the demo, build `dist/` as a Vite library with peer dependencies, and
isolate the component's i18next instance.

**Architecture:** One `vite.config.js` serves and builds the demo (root `index.html` → `src/index.jsx`); a separate
`vite.lib.config.mjs` builds `src/lib/index.js` into `dist/` with React and i18next external. Vitest runs one smoke test
in jsdom.

**Tech Stack:** Vite 8, `@vitejs/plugin-react` 6, Vitest 5, `@testing-library/react`, jsdom, Yarn 4 (PnP), Node 22.

**Spec:** `docs/superpowers/specs/2026-12-06-vite-migration-design.md`

## Global Constraints

- Work in `/home/johnrdorazio/development/LiturgicalCalendar/worktrees/lotd-react-vite`, branch `build/vite-migration`
  (stacked on `fix/security-dependency-alerts`, PR #24). Use `corepack yarn` (Yarn 4.4.1 via `packageManager`).
- Node: `.nvmrc` → `22`. Vite 8 needs `^20.19.0 || >=22.12.0`; Vitest 5 needs `^22.12.0 || ^24 || >=26`.
- No change to the component's props, markup, class names, fetch URLs or date logic (non-goal). The demo `App` stays as is.
- Peer ranges: `react` `>=18`, `react-dom` `>=18`, `i18next` `>=26`, `react-i18next` `>=17`. `dependencies` ends empty.
- `dist/index.js` stays the ES entry (paths `module` and `browser` already use it); add `dist/index.cjs`.
- Source files use CRLF line endings; renames must not rewrite line endings (`git mv`, then edit).
- Commits: never `--no-verify` or `--amend`; end each message with
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and
  `Claude-Session: https://claude.ai/code/session_01MsFmrGoAVhSxqfoP7HWopu`.

## Review Focus

- Two `<LiturgyOfTheDay>` on one page with different `locale` props: each must render in its own language (the old
  global instance made the last one win). Pinned by `renders two instances in their own locales` (Task 2).
- A host app that already initialised i18next/react-i18next: its language and its react-i18next default instance must
  be untouched. Pinned by `does not touch the host i18next instance` (Task 2).
- A consumer bundling `dist/`: React must not be inlined (two Reacts break hooks). Pinned by the grep check in Task 3.
- A CommonJS consumer: `require('dist/index.cjs')` must expose `LiturgyOfTheDay`. Pinned in Task 3.
- `startProd` without `certs/` present (certs are gitignored): it must fail with a clear message, not a stack trace.
  Pinned by Task 1, Step 6.

---

### Task 1: Vite toolchain and demo

**Files:**

- Modify: `package.json` (deps, scripts, resolutions), `.nvmrc`, `yarn.lock`
- Create: `vite.config.js`, `index.html` (moved from `public/index.html`)
- Rename: `src/index.js` → `src/index.jsx`, `src/App.js` → `src/App.jsx`,
  `src/lib/components/LiturgyOfTheDay.js` → `src/lib/components/LiturgyOfTheDay.jsx`
- Modify: `src/lib/index.js` (import path, if it includes the extension), `i18next-scanner.config.js` (input globs, if
  any reference `.js` only)
- Delete: `babel.config.json`, `public/` (empty after the move)

**Interfaces:**

- Produces: scripts `start`, `startProd`, `buildApp` as in the spec table; `vite.config.js` exporting
  `defineConfig(({ mode }) => …)` with `plugins: [react()]`, `build.outDir: 'build'`.

- [ ] **Step 1:** Remove `react-scripts`, `@babel/polyfill`, `@babel/cli`, `@babel/core`, `@babel/preset-env`,
  `@babel/preset-react`, `@babel/runtime`, `typescript`; delete `babel.config.json` and the `eject`/`test` scripts. Add
  devDependencies `vite@^8.4.1`, `@vitejs/plugin-react@^6.3.1`. Move `react`, `react-dom`, `i18next`, `react-i18next`
  to devDependencies for now (Task 3 adds the peers). Set `.nvmrc` to `22`.
- [ ] **Step 2:** Delete every entry in `resolutions`, run `corepack yarn install`, then for each package PR #24 had
  overridden (`@tootallnate/once`, `resolve-url-loader`, `serialize-javascript`, `svgo`, `underscore`, `uuid`,
  `websocket-driver`) run `corepack yarn why <pkg>`. Expected: none present. Re-add an override only for a package
  that is still present and still vulnerable, and note it in the commit message.
- [ ] **Step 3:** `git mv` the three JSX files to `.jsx` and `public/index.html` to `index.html`. In `index.html`
  remove the `manifest`/`shortcut icon` links and the CRA comments, keep `<div id="root">`, add
  `<script type="module" src="/src/index.jsx"></script>` before `</body>`.
- [ ] **Step 4:** Write `vite.config.js`. For `mode === 'prod'`: `server.host = 'liturgyoftheday.com'`,
  `server.https = { cert, key }` read from `certs/server.cert` and `certs/server.key`. Scripts: `start` = `vite`,
  `startProd` = `vite --mode prod`, `buildApp` = `vite build`.
- [ ] **Step 5:** Run `corepack yarn buildApp`. Expected: `build/index.html` and `build/assets/*.js` produced, no errors.
  Run `corepack yarn start` in the background, `curl -s localhost:5173/ | grep -c 'id="root"'` → `1`, and
  `curl -s localhost:5173/src/App.jsx` → HTTP 200 with transformed JS; stop the server.
  If Yarn PnP breaks Vite resolution, set `nodeLinker: node-modules` in `.yarnrc.yml` and say so in the commit.
- [ ] **Step 6:** With `certs/` absent, run `corepack yarn startProd`. Expected: exits with a one-line message naming
  the missing `certs/server.cert`/`certs/server.key` (check `fs.existsSync` in the config and throw a plain `Error`).
- [ ] **Step 7:** `corepack yarn npm audit --all --recursive`. Expected: no `webpack-dev-server`,
  `webpack-dev-middleware` or `websocket-driver` advisories.
- [ ] **Step 8:** Commit `build: replace Create React App with Vite for the demo`.

### Task 2: Vitest smoke test and a private i18next instance

**Files:**

- Modify: `package.json` (devDeps `vitest@^5.1.2`, `@testing-library/react`, `jsdom`; script `test` = `vitest run`),
  `vite.config.js` (`test: { environment: 'jsdom' }`)
- Modify: `src/lib/components/LiturgyOfTheDay.jsx`
- Create: `src/lib/components/LiturgyOfTheDay.test.jsx`, `src/lib/components/__fixtures__/calendars.json`,
  `src/lib/components/__fixtures__/calendar.json`

**Interfaces:**

- Consumes: Task 1's `vite.config.js`.
- Produces: the component no longer imports `initReactI18next` and never calls methods on the default `i18next`
  export.

- [ ] **Step 1: Fixtures.** `calendars.json`: `{ "litcal_metadata": { "national_calendars_keys": ["USA","IT"],
  "diocesan_calendars_keys": [] } }`. `calendar.json`: `{ "litcal": { "TestEvent": { "name": "Saint Test",
  "date": <today's UTC-midnight Unix seconds, computed in the test, not the fixture>, "grade": 3, "grade_lcl":
  "Memorial", "display_grade": "", "color": ["white"], "color_lcl": ["white"], "common_lcl": "" } } }` (the test
  overwrites `date` before serving it, matching the component's `parseInt(value.date) === timestamp`).
- [ ] **Step 2: Write the failing tests** in `LiturgyOfTheDay.test.jsx`, with `fetch` stubbed via
  `vi.stubGlobal('fetch', …)` returning the fixture for URLs ending `/calendars` and the calendar otherwise:

```jsx
it('renders the title and today\'s event', async () => {
  render(<LiturgyOfTheDay nationalCalendar="USA" locale="en" />);
  expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
  expect(screen.getByText('Saint Test')).toBeTruthy();
});

it('does not touch the host i18next instance', async () => {
  await i18next.use(initReactI18next).init({ lng: 'fr', resources: {} });
  const hostDefault = getI18n();
  render(<LiturgyOfTheDay nationalCalendar="USA" locale="it" />);
  await screen.findByText('Saint Test');
  expect(i18next.language).toBe('fr');
  expect(getI18n()).toBe(hostDefault);
});

it('renders two instances in their own locales', async () => {
  render(<><LiturgyOfTheDay nationalCalendar="USA" locale="en" /><LiturgyOfTheDay nationalCalendar="USA" locale="it" /></>);
  expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
  expect(await screen.findByText(<the "Liturgy-of-the-Day" value from locales/it/translation.json>)).toBeTruthy();
});
```

- [ ] **Step 3:** `corepack yarn test`. Expected: the first test passes; the other two FAIL (global language becomes
  `it`; both instances share one language).
- [ ] **Step 4:** In `LiturgyOfTheDay.jsx`, replace the module-level `i18n.use(initReactI18next).init(…)` with a
  per-component instance: `const [i18n] = useState(() => { const inst = i18next.createInstance(); inst.init({ lng:
  'en', fallbackLng: 'en', resources, initAsync: false, react: { useSuspense: false } }); return inst; });` and
  `const { t } = useTranslation('translation', { i18n });`. `changeLanguage` in the effect now targets this instance.
  `useSuspense: false` because resources are inline and synchronous.
- [ ] **Step 5:** `corepack yarn test`. Expected: 3 passed.
- [ ] **Step 6:** `corepack yarn start`, load `/` in a browser or `curl` the transformed module to confirm no runtime
  error in the dev console (`read_console_messages` if using the browser).
- [ ] **Step 7:** Commit `fix(i18n): give each LiturgyOfTheDay its own i18next instance; add Vitest smoke tests`.

### Task 3: Library build, package shape, regenerated dist, README

**Files:**

- Create: `vite.lib.config.mjs`
- Modify: `package.json` (`build` script, `peerDependencies`, `exports`, `main`, `sideEffects`, `files`), `README.md`
- Regenerate: `dist/` (old `dist/components/**` deleted; new `dist/index.js`, `dist/index.cjs`)

**Interfaces:**

- Consumes: Task 2's component.
- Produces: `exports: { ".": { "import": "./dist/index.js", "require": "./dist/index.cjs" } }`, `main:
  "./dist/index.cjs"`, `module`/`browser`: `"./dist/index.js"`, `"sideEffects": false`.

- [ ] **Step 1:** `vite.lib.config.mjs`: `build.lib = { entry: 'src/lib/index.js', formats: ['es','cjs'], fileName:
  (f) => f === 'es' ? 'index.js' : 'index.cjs' }`, `build.outDir: 'dist'`, `emptyOutDir: true`,
  `rollupOptions.external`: `react`, `react-dom`, `react/jsx-runtime`, `i18next`, `react-i18next`. Script `build` =
  `vite build --config vite.lib.config.mjs`.
- [ ] **Step 2:** Add `peerDependencies` with the Global Constraints ranges (keep the same packages in
  devDependencies). Add `exports`, `main`, `sideEffects`.
- [ ] **Step 3:** `corepack yarn build`. Expected: exactly `dist/index.js` and `dist/index.cjs`.
- [ ] **Step 4: Externals check.** `grep -c "from \"react\"\|from 'react'" dist/index.js` ≥ 1, and
  `grep -c "__SECRET_INTERNALS\|react-dom.production" dist/index.js` = 0. Locale strings inlined:
  `grep -c "Liturgy of the Day" dist/index.js` ≥ 1.
- [ ] **Step 5: Consumer check.**
  `corepack yarn node -e "import('./dist/index.js').then(m => console.log(typeof m.LiturgyOfTheDay))"` → `function`;
  `corepack yarn node -e "console.log(typeof require('./dist/index.cjs').LiturgyOfTheDay)"` → `function`.
- [ ] **Step 6:** README: what the component is, install (from the repo; not on npm), the peer dependencies, a usage
  snippet taken from `src/App.jsx`, and the scripts table from the spec. Must pass
  `npx --yes markdownlint-cli README.md` (180-char lines, blank lines around lists/fences).
- [ ] **Step 7:** Final verification: `corepack yarn test` (3 passed), `corepack yarn buildApp`, `corepack yarn build`,
  `corepack yarn npm audit --all --recursive` (record the count; none from the CRA tree).
- [ ] **Step 8:** Commit `build: ship dist/ as a Vite library build with peer dependencies`.

### Task 4: Push and open the PR

- [ ] **Step 1:** `git push -u origin build/vite-migration`.
- [ ] **Step 2:** `gh pr create -R Liturgical-Calendar/liturgy-of-the-day-react --base fix/security-dependency-alerts`
  (stacked; retarget to `main` once #24 merges). Body: summary per task, the six `webpack-dev-server` alerts closed
  (#52, #53, #123, #134, #152, #153), the `dist/` shape change and peer dependencies (consumer-visible), the i18n
  isolation, verification results, a link to the spec, and the footer:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)` + blank line +
  `https://claude.ai/code/session_01MsFmrGoAVhSxqfoP7HWopu`.
