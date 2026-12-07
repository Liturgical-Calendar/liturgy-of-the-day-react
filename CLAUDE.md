# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**liturgy-of-the-day-react** publishes one React component, `LiturgyOfTheDay`, that shows the Roman Catholic liturgy
of the visitor's day for a national or diocesan calendar, from the
[Liturgical Calendar API](https://github.com/Liturgical-Calendar/LiturgicalCalendarAPI) (v5). The repository also
holds a small demo app. See `README.md` for the props, install and usage.

## Layout

```text
src/lib/index.js                          # library entry: export { LiturgyOfTheDay }
src/lib/components/LiturgyOfTheDay.jsx    # the component
src/lib/components/LiturgyOfTheDay.test.jsx
src/lib/components/translations.test.js   # translation files in step with the t() keys
src/lib/components/__fixtures__/          # v5-shaped /calendars and /calendar responses for the tests
src/lib/components/locales/{en,it,es,de,fr,pt}/translation.json
src/lib/clientKey.js                      # bundled public client key ('' until one is minted)
src/App.jsx, src/index.jsx, index.html    # demo app
vite.config.mjs                           # demo dev server and build; Vitest config (jsdom)
vite.config.test.mjs                      # test for the startProd server config
vite.lib.config.mjs                       # library build into dist/
dist/index.js, dist/index.cjs             # committed library build
```

## Commands

Node 22 (`.nvmrc`), Yarn 4 through Corepack, `nodeLinker: node-modules` (PnP breaks jsdom's dependencies).

```bash
yarn install
yarn start        # demo on the Vite dev server
yarn startProd    # demo on https://liturgyoftheday.com:3000, needs certs/server.cert and certs/server.key (gitignored)
yarn buildApp     # demo build into build/
yarn build        # library build into dist/ (ES module + CommonJS)
yarn test         # Vitest, once
```

## How the component works

- **Peer dependencies:** `react`, `react-dom` (>=18), `i18next` (>=26) and `react-i18next` (>=17) are peers and are
  kept external in `vite.lib.config.mjs`. `dependencies` is empty; add nothing there that the host app should own.
- **Its own i18next instance:** each component calls `i18next.createInstance()` with the bundled resources and passes
  it to `useTranslation`. Never touch the global instance or `initReactI18next`: that would change the host app's
  language. Without a `locale` prop the component renders in English.
- **The displayed day is the visitor's local day.** The API dates every event as UTC midnight in RFC 3339
  (`2026-12-06T00:00:00+00:00`); events are matched by comparing the `YYYY-MM-DD` prefix, and dates are formatted with
  `timeZone: 'UTC'`.
- **Which calendar it requests:** `/calendar/nation/{id}/{year}`, `/calendar/diocese/{id}/{year}` or
  `/calendar/{year}`, with `year_type=CIVIL` for the displayed day's year (the API's default year type is liturgical,
  starting at Advent). On 31 December, without a `year` prop, it requests `year + 1` with `year_type=LITURGICAL`, the
  only calendar that has both that day's events and the vigil Mass for Mary, Mother of God. An explicit `year` prop
  always means that civil year.
- **`grade_display`:** `null` shows the computed grade (`grade_lcl`), `''` shows none, any other text is shown as is.
  Season Sundays (`OrdSunday`, `Advent`, `Lent`, `Easter` event keys) never show a grade.
- **Client key:** sent as the `client_key` query parameter (never as `X-Api-Key`), and omitted when empty. The key is
  public; the API records each website by its `Origin`.
- **Errors:** the API answers with `application/problem+json`; the component shows its `detail`. A `TypeError` from
  `fetch` means the API could not be reached.

## Tests

Vitest with Testing Library and jsdom. The component tests fix the clock with
`vi.useFakeTimers({ toFake: ['Date'] })` and set `TZ=America/New_York`, so the visitor's day and the UTC day differ;
keep that when adding tests. `fetch` is stubbed per test and the fixtures follow the v5 response shapes. When a test
pins a behaviour, check that it fails without the code it covers: the grade rules, for example, hide grade 7 and above
anyway, so a grade test needs an event below 7.

## Conventions

- **Rebuild `dist/`** with `yarn build` whenever the component changes, and commit it with the change.
- **Translations:** `src/lib/components/translations.test.js` keeps the files in step with the code. Every key passed
  to `t()` must be a string literal and exist in all six languages, no language may keep a key the code does not use,
  and a translation must keep the English `{{placeholders}}`. To add a string, call `t('new-key')`, add the key with its
  English text to `locales/en`, and add it to the other languages (`""` until translated: the component then shows the
  English text, through `returnEmptyString: false`).
- **Markdown** follows `.markdownlint.yml` (lines up to 180 characters): `npx --yes markdownlint-cli "**/*.md"`.
- **Branches and PRs:** branch from `main` and open PRs against `main`; they are merged with merge commits. Never commit
  `node_modules`, `build/` or `certs/`.
