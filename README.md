# liturgy-of-the-day-react

A React component that shows the liturgy of the day (celebrations, grade, liturgical color, common) for a national or
diocesan calendar, using the [Liturgical Calendar API](https://github.com/Liturgical-Calendar/LiturgicalCalendarAPI).

## Install

The package is not published to npm; install it from this repository:

```bash
yarn add liturgy-of-the-day@github:Liturgical-Calendar/liturgy-of-the-day-react
```

`react`, `react-dom`, `i18next` and `react-i18next` are peer dependencies, so your app provides them:

| Package         | Version |
|-----------------|---------|
| `react`         | `>=18`  |
| `react-dom`     | `>=18`  |
| `i18next`       | `>=26`  |
| `react-i18next` | `>=17`  |

The component uses its own i18next instance: it does not change your app's language or i18next setup, and several
components on one page can each use a different locale. It does not follow your app's language either: without a
`locale` prop it renders in English.

## Usage

```jsx
import { LiturgyOfTheDay } from 'liturgy-of-the-day';

export default function App() {
  return (
    <LiturgyOfTheDay
      nationalCalendar="US"
      locale="en"
      LiturgyOfTheDayOuterClassnames="border rounded"
      LiturgicalColorAsBG={false}
      allowPrevNext={true}
    />
  );
}
```

| Prop                                      | Default      | Description                                           |
|-------------------------------------------|--------------|-------------------------------------------------------|
| `nationalCalendar`                        | `''`         | National calendar id, e.g. `US`                       |
| `diocesanCalendar`                        | `''`         | Diocesan calendar id; used when no national calendar  |
| `locale`                                  | `''`         | Display language, e.g. `en`, `it`; English if empty   |
| `year`                                    | shown day's  | Civil year to load; by default the displayed day's    |
| `apiBaseUrl`                              | API v5       | Base URL of the Liturgical Calendar API               |
| `clientKey`                               | bundled key  | Public client key sent as `client_key`; `''` for none |
| `allowPrevNext`                           | `false`      | Show buttons to move to the previous or next day      |
| `LiturgicalColorAsBG`                     | `true`       | Use the liturgical color as the background            |
| `LiturgyOfTheDayOuterClassnames`          | `''`         | Extra classes for the outer wrapper                   |
| `LiturgyOfTheDayPrevBtnClassnames`        | `''`         | Extra classes for the previous-day button             |
| `LiturgyOfTheDayNextBtnClassnames`        | `''`         | Extra classes for the next-day button                 |
| `LiturgyOfTheDayTitleClassnames`          | `''`         | Extra classes for the date title                      |
| `LiturgyOfTheDayInnerClassnames`          | `''`         | Extra classes for each celebration                    |
| `LiturgyOfTheDayFestivityNameClassnames`  | `''`         | Extra classes for the celebration's name              |
| `LiturgyOfTheDayGradeClassnames`          | `''`         | Extra classes for the grade                           |
| `LiturgyOfTheDayCommonClassnames`         | `''`         | Extra classes for the common                          |
| `LiturgyOfTheDayLiturgicalYearClassnames` | `''`         | Extra classes for the liturgical year cycle           |

The component shows the visitor's own calendar day. It loads the civil year (January to December) of that day from
`https://litcal.johnromanodorazio.com/api/v5`. On 31 December it loads the next liturgical year instead, which also
holds the evening's vigil Mass for Mary, Mother of God; with an explicit `year` it always loads that civil year. Pass `apiBaseUrl` to use another API, such as staging
(`https://litcal.johnromanodorazio.com/api/dev`) or a local one (`http://localhost:8000`).

### Client key

The component sends a public client key with each request, as the `client_key` query parameter. The key is not a secret:
it identifies the component, and the API records each website that uses it from the browser's `Origin`, so no
registration is needed. If the API refuses a request, for example because the website was blocked, the component shows
the API's explanation.

## Development

Requires Node 22 (see `.nvmrc`) and Yarn 4 through Corepack (`corepack enable`).

| Script           | Does                                                                           |
|------------------|--------------------------------------------------------------------------------|
| `yarn start`     | Demo page on a Vite dev server                                                 |
| `yarn startProd` | Demo on `https://liturgyoftheday.com:3000` with `certs/server.cert` and `.key` |
| `yarn buildApp`  | Production build of the demo into `build/`                                     |
| `yarn build`     | Library build into `dist/` (`index.js` ES module, `index.cjs` CommonJS)        |
| `yarn test`      | Vitest smoke tests                                                             |

`dist/` is committed: rebuild it with `yarn build` when the component changes.
