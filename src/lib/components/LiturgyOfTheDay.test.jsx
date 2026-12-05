import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import i18next from 'i18next';
import { getI18n, initReactI18next } from 'react-i18next';
import LiturgyOfTheDay from './LiturgyOfTheDay';
import calendarsFixture from './__fixtures__/calendars.json';
import calendarFixture from './__fixtures__/calendar.json';

// The component matches events whose `date` equals today's UTC midnight in Unix seconds.
const todayTimestamp = () => {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return today.getTime() / 1000;
};

const jsonResponse = (data) => ({ ok: true, json: async () => data });

beforeEach(() => {
  const calendar = structuredClone(calendarFixture);
  calendar.litcal.TestEvent.date = todayTimestamp();
  vi.stubGlobal('fetch', vi.fn(async (url) => jsonResponse(url.endsWith('/calendars') ? calendarsFixture : calendar)));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('LiturgyOfTheDay', () => {
  it("renders the title and today's event", async () => {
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
    render(
      <>
        <LiturgyOfTheDay nationalCalendar="USA" locale="en" />
        <LiturgyOfTheDay nationalCalendar="USA" locale="it" />
      </>
    );
    expect(await screen.findByText('Liturgy of the Day')).toBeTruthy();
    expect(await screen.findByText('Liturgia del giorno')).toBeTruthy();
  });
});
