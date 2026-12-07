import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import i18next from 'i18next';
import { getI18n, initReactI18next } from 'react-i18next';
import LiturgyOfTheDay from './LiturgyOfTheDay';
import calendarsFixture from './__fixtures__/calendars.json';
import calendarFixture from './__fixtures__/calendar.json';

// A visitor in New York at 21:30 on Sunday 6 December 2026: in UTC it is already 7 December.
// The liturgy of the day is the visitor's own calendar day, so 6 December must be shown.
process.env.TZ = 'America/New_York';
const NOW = new Date('2026-12-07T02:30:00Z');
const TODAY = '2026-12-06T00:00:00+00:00';
const TOMORROW = '2026-12-07T00:00:00+00:00';

const jsonResponse = (data) => ({ ok: true, status: 200, json: async () => data });
const problemResponse = (status, detail) => ({
  ok: false,
  status,
  json: async () => ({ type: 'about:blank', title: 'Forbidden', status, detail }),
});

const calendarFor = () => {
  const calendar = structuredClone(calendarFixture);
  calendar.litcal[0].date = TODAY;
  calendar.litcal[1].date = TODAY;
  calendar.litcal[2].date = TOMORROW;
  return calendar;
};

let fetchMock;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: NOW });
  fetchMock = vi.fn(async (url) => jsonResponse(new URL(url).pathname.endsWith('/calendars') ? calendarsFixture : calendarFor()));
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const calendarRequest = () => new URL(fetchMock.mock.calls.map(([url]) => url).find((url) => !new URL(url).pathname.endsWith('/calendars')));
const metadataRequest = () => new URL(fetchMock.mock.calls.map(([url]) => url).find((url) => new URL(url).pathname.endsWith('/calendars')));

describe('LiturgyOfTheDay', () => {
  it("renders the title and the visitor's own day, not the UTC day", async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
    expect(screen.getByText('Saint Test')).toBeTruthy();
    expect(screen.queryByText('Saint Tomorrow')).toBeNull();
    expect(screen.getByText(/Sunday, December 6, 2026/)).toBeTruthy();
  });

  it('shows its labels in the language of the locale prop', async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="de" LiturgicalColorAsBG={false} />);
    expect(await screen.findByText('Liturgie des Tages')).toBeTruthy();
    expect(screen.getByText(/^Liturgie vom Sonntag, 6\. Dezember 2026$/)).toBeTruthy();
    expect(screen.getAllByText(/^liturgische Farbe:/).length).toBeGreaterThan(0);
  });

  it('moves to the next day with the next button', async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" allowPrevNext={true} />);
    await screen.findByText('Saint Test');
    fireEvent.click(screen.getByText('>>'));
    expect(await screen.findByText('Saint Tomorrow')).toBeTruthy();
    expect(screen.queryByText('Saint Test')).toBeNull();
  });

  it('shows the computed grade when grade_display is null, nothing when it is empty, and the given text otherwise', async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" allowPrevNext={true} />);
    await screen.findByText('Saint Test');
    expect(screen.getByText('Memorial')).toBeTruthy();
    expect(screen.queryByText('celebration with precedence over solemnities')).toBeNull();
    fireEvent.click(screen.getByText('>>'));
    expect(await screen.findByText('National Holiday')).toBeTruthy();
  });

  it('hides the grade of a season Sunday by its event_key even if the API sends one', async () => {
    // Grade 6 with a visible grade_lcl and grade_display null: only the event_key filter can hide it.
    fetchMock.mockImplementation(async (url) => {
      if (new URL(url).pathname.endsWith('/calendars')) return jsonResponse(calendarsFixture);
      const calendar = calendarFor();
      Object.assign(calendar.litcal[1], { grade: 6, grade_lcl: 'Feast of the Lord', grade_display: null });
      return jsonResponse(calendar);
    });
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    await screen.findByText('Second Sunday of Advent');
    expect(screen.queryByText('Feast of the Lord')).toBeNull();
  });

  it('shows no grade when grade_display is an empty string', async () => {
    fetchMock.mockImplementation(async (url) => {
      if (new URL(url).pathname.endsWith('/calendars')) return jsonResponse(calendarsFixture);
      const calendar = calendarFor();
      calendar.litcal[0].grade_display = '';
      return jsonResponse(calendar);
    });
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    await screen.findByText('Saint Test');
    expect(screen.queryByText('Memorial')).toBeNull();
  });

  // 21:30 on 31 December 2026 in New York, already 1 January 2027 in UTC. The vigil Mass for
  // Mary, Mother of God is dated 31 December but belongs to the 2027 civil calendar; the 2027
  // liturgical year (from Advent 2026) has it together with 31 December's own events.
  const mockYearEnd = () => {
    vi.setSystemTime(new Date('2027-01-01T02:30:00Z'));
    const event = calendarFixture.litcal[0];
    const dec31 = { ...event, event_key: 'StSylvesterTest', name: 'Saint Sylvester Test', date: '2026-12-31T00:00:00+00:00' };
    const vigil = { ...event, event_key: 'MaryMotherOfGod_vigil', name: 'Vigil Test', date: '2026-12-31T00:00:00+00:00' };
    const jan1 = { ...event, event_key: 'MaryMotherOfGod', name: 'New Year Test', date: '2027-01-01T00:00:00+00:00' };
    const calendars = {
      'LITURGICAL 2027': [dec31, vigil, jan1],
      'CIVIL 2026': [dec31],
      'CIVIL 2027': [vigil, jan1],
    };
    fetchMock.mockImplementation(async (url) => {
      const { pathname, searchParams } = new URL(url);
      if (pathname.endsWith('/calendars')) return jsonResponse(calendarsFixture);
      const calendar = structuredClone(calendarFixture);
      calendar.litcal = calendars[`${searchParams.get('year_type')} ${pathname.split('/').pop()}`] ?? [];
      return jsonResponse(calendar);
    });
  };
  const calendarRequests = () => fetchMock.mock.calls
    .map(([url]) => new URL(url))
    .filter((url) => !url.pathname.endsWith('/calendars'))
    .map((url) => `${url.searchParams.get('year_type')} ${url.pathname}`);

  it("shows 31 December's vigil Mass for 1 January, from the next liturgical year", async () => {
    mockYearEnd();
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    expect(await screen.findByText('Saint Sylvester Test')).toBeTruthy();
    expect(screen.getByText('Vigil Test')).toBeTruthy();
    expect(screen.queryByText('New Year Test')).toBeNull();
    expect(calendarRequests()).toEqual(['LITURGICAL /api/v5/calendar/nation/US/2027']);
  });

  it('loads the next civil year when the next button crosses 31 December', async () => {
    mockYearEnd();
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" allowPrevNext={true} />);
    await screen.findByText('Saint Sylvester Test');
    fireEvent.click(screen.getByText('>>'));
    expect(await screen.findByText('New Year Test')).toBeTruthy();
    expect(screen.queryByText('Vigil Test')).toBeNull();
    expect(calendarRequests()).toEqual(['LITURGICAL /api/v5/calendar/nation/US/2027', 'CIVIL /api/v5/calendar/nation/US/2027']);
  });

  it('keeps the civil year given in the year prop on 31 December', async () => {
    mockYearEnd();
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" year={2026} />);
    await screen.findByText('Saint Sylvester Test');
    expect(calendarRequests()).toEqual(['CIVIL /api/v5/calendar/nation/US/2026']);
  });

  it('asks the v5 API for the civil year of the displayed day', async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    await screen.findByText('Saint Test');
    const url = calendarRequest();
    expect(url.origin + url.pathname).toBe('https://litcal.johnromanodorazio.com/api/v5/calendar/nation/US/2026');
    expect(url.searchParams.get('year_type')).toBe('CIVIL');
    expect(metadataRequest().href.startsWith('https://litcal.johnromanodorazio.com/api/v5/calendars')).toBe(true);
  });

  it('uses apiBaseUrl for every request', async () => {
    render(<LiturgyOfTheDay diocesanCalendar="romamo_it" locale="it" apiBaseUrl="http://localhost:8000/" />);
    await screen.findByText('Saint Test');
    expect(calendarRequest().origin + calendarRequest().pathname).toBe('http://localhost:8000/calendar/diocese/romamo_it/2026');
    expect(metadataRequest().origin + metadataRequest().pathname).toBe('http://localhost:8000/calendars');
  });

  it('sends the client key as the client_key query parameter on every request, and no X-Api-Key', async () => {
    const key = 'litclient_live_' + 'a'.repeat(64);
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" clientKey={key} />);
    await screen.findByText('Saint Test');
    expect(calendarRequest().searchParams.get('client_key')).toBe(key);
    expect(metadataRequest().searchParams.get('client_key')).toBe(key);
    for (const [, init] of fetchMock.mock.calls) {
      expect(Object.keys(init.headers).map((h) => h.toLowerCase())).not.toContain('x-api-key');
    }
  });

  it('sends no client_key when the key is empty', async () => {
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" clientKey="" />);
    await screen.findByText('Saint Test');
    expect(calendarRequest().searchParams.has('client_key')).toBe(false);
    expect(metadataRequest().searchParams.has('client_key')).toBe(false);
  });

  it("shows the API's problem detail when the website is blocked", async () => {
    fetchMock.mockImplementation(async () => problemResponse(403, 'This website (example.org) has been blocked from using the API: abuse'));
    render(<LiturgyOfTheDay nationalCalendar="US" locale="en" />);
    expect(await screen.findByText(/has been blocked from using the API: abuse/)).toBeTruthy();
  });

  it('lists the valid national calendars when the id is unknown', async () => {
    render(<LiturgyOfTheDay nationalCalendar="USA" locale="en" />);
    expect(await screen.findByText(/VA \| CA \| IT \| NL \| US/)).toBeTruthy();
  });

  it('does not touch the host i18next instance', async () => {
    await i18next.use(initReactI18next).init({ lng: 'fr', resources: {} });
    const hostDefault = getI18n();
    render(<LiturgyOfTheDay nationalCalendar="US" locale="it" />);
    await screen.findByText('Saint Test');
    expect(i18next.language).toBe('fr');
    expect(getI18n()).toBe(hostDefault);
  });

  it('renders two instances in their own locales', async () => {
    render(
      <>
        <LiturgyOfTheDay nationalCalendar="US" locale="en" />
        <LiturgyOfTheDay nationalCalendar="US" locale="it" />
      </>
    );
    expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
    expect(await screen.findByText('Liturgia del giorno')).toBeTruthy();
  });
});
