import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import LiturgyOfTheDay from './LiturgyOfTheDay';
import calendarsFixture from './__fixtures__/calendars.json';
import calendarFixture from './__fixtures__/calendar.json';

// A language whose labels are not translated yet: empty strings, as a new key is added to every language.
vi.mock('./locales/de/translation.json', () => ({
  default: { 'or': '', 'propError': '', 'liturgy-of': '', 'Liturgy-of-the-Day': '', 'liturgical-color': '' },
}));

process.env.TZ = 'America/New_York';
const NOW = new Date('2026-12-07T02:30:00Z');
const jsonResponse = (data) => ({ ok: true, status: 200, json: async () => data });

const calendarFor = () => {
  const calendar = structuredClone(calendarFixture);
  calendar.litcal[0].date = '2026-12-06T00:00:00+00:00';
  return calendar;
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: NOW });
  vi.stubGlobal('fetch', vi.fn(async (url) => jsonResponse(new URL(url).pathname.endsWith('/calendars') ? calendarsFixture : calendarFor())));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('shows English where a language has no translation yet, not an empty label', async () => {
  render(<LiturgyOfTheDay nationalCalendar="US" locale="de" LiturgicalColorAsBG={false} />);
  expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
  expect(screen.getByText(/^Liturgy of Sonntag, 6\. Dezember 2026$/)).toBeTruthy();
  expect(screen.getAllByText(/^liturgical color:/).length).toBeGreaterThan(0);
});
