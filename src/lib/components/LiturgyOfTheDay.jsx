import { useState, useEffect } from 'react';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import enRes from './locales/en/translation.json'
import itRes from './locales/it/translation.json'
import esRes from './locales/es/translation.json'
import deRes from './locales/de/translation.json'
import frRes from './locales/fr/translation.json'
import ptRes from './locales/pt/translation.json'
import { CLIENT_KEY } from '../clientKey'

const resources = {
  en: { translation: enRes },
  it: { translation: itRes },
  es: { translation: esRes },
  de: { translation: deRes },
  fr: { translation: frRes },
  pt: { translation: ptRes }
}

// The stable, versioned API. Sites can point at staging or a local API with the apiBaseUrl prop.
export const DEFAULT_API_BASE_URL = 'https://litcal.johnromanodorazio.com/api/v5';
const highContrast = [ "green", "red", "purple" ];

// Season Sundays show no grade.
const filterTagsDisplayGrade = [
  /^OrdSunday[0-9]{1,2}(_vigil)?$/,
  /^Advent[1-4](_vigil)?$/,
  /^Lent[1-5](_vigil)?$/,
  /^Easter[1-7](_vigil)?$/
];

const pad = (n) => String(n).padStart(2, '0');

// The liturgy of the day is the visitor's own calendar day. The API gives each event's day as
// UTC midnight in RFC 3339 ("2026-12-06T00:00:00+00:00"), so compare calendar days as strings.
const displayedDay = (dateDiff) => {
  const local = new Date();
  local.setDate(local.getDate() + dateDiff);
  const y = local.getFullYear(), m = local.getMonth() + 1, d = local.getDate();
  return { year: y, key: `${y}-${pad(m)}-${pad(d)}`, utcDate: new Date(Date.UTC(y, m - 1, d)) };
};

const buildUrl = (base, path, params) => {
  const url = new URL(base.replace(/\/+$/, '') + path);
  Object.entries(params).forEach(([name, value]) => { if (value) url.searchParams.set(name, value); });
  return url.toString();
};

// Errors come back as application/problem+json; show its detail.
const readJson = async (response) => {
  if (response.ok) {
    return response.json();
  }
  let message = `The Liturgical Calendar API answered with status ${response.status}.`;
  try {
    const problem = await response.json();
    message = problem.detail || problem.title || message;
  } catch {
    // Not JSON: keep the status message.
  }
  throw new Error(message);
};
const joinClassNames = (class1,classes) => [class1, ...(classes.split(' '))].join(' ').trim();

// Each component gets its own i18next instance, so it never changes the host app's
// language or react-i18next default, and several components can use different locales.
const createI18n = () => {
  const instance = i18next.createInstance();
  instance.init({
    lng: 'en',
    fallbackLng: 'en',
    // An empty string in a translation file means "not translated yet": show the English text instead.
    returnEmptyString: false,
    resources,
    initAsync: false,
    react: {
      useSuspense: false,
    },
  });
  return instance;
};

const LiturgyOfTheDay = ({
  locale                                  = '',
  nationalCalendar                        = '',
  diocesanCalendar                        = '',
  year                                    = undefined,
  apiBaseUrl                              = DEFAULT_API_BASE_URL,
  clientKey                               = CLIENT_KEY,
  LiturgyOfTheDayOuterClassnames          = '',
  allowPrevNext                           = false,
  LiturgyOfTheDayPrevBtnClassnames        = '',
  LiturgyOfTheDayNextBtnClassnames        = '',
...props
}) => {
  //const [metadata, setMetadata] = useState(null);
  const [litCal, setLitCal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);
  const [dtFormat, setDtFormat] = useState(new Intl.DateTimeFormat('en', { dateStyle: 'full', timeZone: 'UTC' }));
  const [addDays, setAddDays] = useState(0);
  // Without an explicit year, follow the displayed day, so prev/next can cross into another year.
  // On 31 December load the next liturgical year instead (it starts at Advent): it has the day's
  // own events and the vigil Mass for Mary, Mother of God, which the civil calendar files under
  // the next year.
  const shownDay = displayedDay(addDays);
  const isYearEnd = year === undefined && shownDay.key.endsWith('-12-31');
  const calendarYear = year ?? (isYearEnd ? shownDay.year + 1 : shownDay.year);
  const yearType = isYearEnd ? 'LITURGICAL' : 'CIVIL';
  const [i18n] = useState(createI18n);
  const { t } = useTranslation('translation', { i18n });


  const EventColors = ({colors, colorsLcl}) => {
    return (
      <div>
        <i>{t('liturgical-color')}: </i>
        {colors.map((tColor,i) => {
          if(i === 0){
            return <span key={i}><i style={{display:'inline-block',height:'1em',width:'1em',backgroundColor:tColor,border:'1px solid gray',margin:'0 6px',verticalAlign:'bottom'}}></i>{colorsLcl[i]}</span>
          }
          else {
            return <span key={i}> <i>{t('or')}</i> <i style={{display:'inline-block',height:'1em',width:'1em',backgroundColor:tColor,border:'1px solid gray',margin:'0 6px',verticalAlign:'bottom'}}></i>{colorsLcl[i]}</span>
          }
        })}
      </div>
    )
  }


  const GradeWrapper = ({ wrapper, children }) => wrapper(children);

  const handleLitCalBtn = ev => {
    switch(ev.target.id) {
      case 'LitCalPrevBtn':
        setAddDays(prevState => prevState - 1);
        break;
      case 'LitCalNextBtn':
        setAddDays(prevState => prevState + 1);
    }
  }

  const Festivities = ({litCalData,dateDiff,liturgyOfTheDayProps}) => {
    const {
      LiturgyOfTheDayTitleClassnames          = '',
      LiturgyOfTheDayInnerClassnames          = '',
      LiturgyOfTheDayFestivityNameClassnames  = '',
      LiturgyOfTheDayGradeClassnames          = '',
      LiturgyOfTheDayCommonClassnames         = '',
      LiturgyOfTheDayLiturgicalYearClassnames = '',
      LiturgicalColorAsBG                     = true
    } = liturgyOfTheDayProps;
    const day = displayedDay(dateDiff);
    const children = litCalData.filter(eventData => typeof eventData.date === 'string' && eventData.date.slice(0, 10) === day.key);
    return (
      <div className="LiturgyOfTheDayFestivitiesCollection">
      <h2 className={joinClassNames('LiturgyOfTheDayTitle',LiturgyOfTheDayTitleClassnames)}>{t('liturgy-of')} {dtFormat.format(day.utcDate)}</h2>
      {children.map((eventData,i) => {
        const lclzdGrade = eventData.grade < 7 ? eventData.grade_lcl : '';
        const isSundayOrdAdvLentEaster = filterTagsDisplayGrade.some(pattern => pattern.test(eventData.event_key ?? ''));
        // grade_display: null → show the computed grade; '' → show none; any other text → show it.
        const eventDataGrade  = isSundayOrdAdvLentEaster
          ? ''
          : typeof eventData.grade_display === 'string'
          ? eventData.grade_display
          : (!isSundayOrdAdvLentEaster
            ?
              <GradeWrapper wrapper={children => {
                  switch(eventData.grade){
                    case 0:
                    case 1:
                      return <i>{children}</i>
                    case 5:
                    case 6:
                      return <b>{children}</b>
                    default:
                      return children
                  }
                }
              }>{lclzdGrade}</GradeWrapper>
            : '');
        return <div
          className={joinClassNames('LiturgyOfTheDayInner', LiturgyOfTheDayInnerClassnames)}
          style={LiturgicalColorAsBG ? {
            backgroundColor: eventData.color[0],
            color: highContrast.includes(eventData.color[0]) ? "white" : "black"
          } : {}}
          key={i}
        >
          <div className={joinClassNames('LiturgyOfTheDayFestivityName',LiturgyOfTheDayFestivityNameClassnames)}>{eventData.name}</div>
          <div className={joinClassNames('LiturgyOfTheDayGrade',LiturgyOfTheDayGradeClassnames)}>{eventDataGrade}{!LiturgicalColorAsBG && <EventColors colors={eventData.color} colorsLcl={eventData.color_lcl} />}</div>
          <div className={joinClassNames('LiturgyOfTheDayCommon',LiturgyOfTheDayCommonClassnames)}>{eventData.common_lcl}</div>
          {eventData.hasOwnProperty('liturgical_year') && <div className={joinClassNames('LiturgyOfTheDayLiturgicalYear',LiturgyOfTheDayLiturgicalYearClassnames)}>{eventData.liturgical_year}</div>}
        </div>
      })}
      </div>
    )
  }

  useEffect(() => {
    setLoading(true);
    setHasError(false);
    setError(null);
    if(locale) {
      i18n.changeLanguage(Intl.getCanonicalLocales(locale));
      setDtFormat(new Intl.DateTimeFormat(Intl.getCanonicalLocales(locale), { dateStyle: 'full', timeZone: 'UTC' }));
    }
    let calendarPath = '/calendar';
    let CalendarURLHeaders = {};
    if (nationalCalendar !== '') {
      calendarPath = `/calendar/nation/${encodeURIComponent(nationalCalendar)}/${calendarYear}`;
    }
    else if (diocesanCalendar !== '') {
      calendarPath = `/calendar/diocese/${encodeURIComponent(diocesanCalendar)}/${calendarYear}`;
    } else {
      calendarPath = `/calendar/${calendarYear}`;
      if (locale) {
        CalendarURLHeaders['Accept-Language'] = locale;
      }
    }
    // The client key is public: it goes in the query string (no CORS preflight), never in X-Api-Key,
    // which is for secret keys. The browser's Origin tells the API which website is calling.
    const MetadataURL = buildUrl(apiBaseUrl, '/calendars', { client_key: clientKey });
    // CIVIL: January to December. The API's default liturgical year starts at Advent,
    // so in December it would not contain today.
    const CalendarURL = buildUrl(apiBaseUrl, calendarPath, { year_type: yearType, client_key: clientKey });
    let cancelled = false;
    Promise.all([
      fetch(MetadataURL, {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      }),
      fetch(CalendarURL, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...CalendarURLHeaders
        }
      })
    ])
      .then((responses) => Promise.all(responses.map(readJson)))
      .then((dataArray) => {
        if (cancelled) return;
        setLoading(false);
        dataArray.forEach((data) => {
            if (data.hasOwnProperty("litcal_metadata")) {
              const { litcal_metadata } = data;
              const { national_calendars_keys, diocesan_calendars_keys } = litcal_metadata;
              if( nationalCalendar && !national_calendars_keys.includes( nationalCalendar ) ) {
                const message = t('propError', {prop:'nationalCalendar'});
                setError({'message': message + ' ' + national_calendars_keys.join(' | ') });
                setHasError(true);
              }
              if( diocesanCalendar && !diocesan_calendars_keys.includes( diocesanCalendar ) ) {
                const message = t('propError', {prop:'diocesanCalendar'});
                setError({'message': message + ' ' + diocesan_calendars_keys.join(' | ') });
                setHasError(true);
              }
            }
            else if(Array.isArray(data.litcal)) {
              setLitCal(data.litcal);
            }
          }
        );
      })
      .catch((error) => {
        if (cancelled) return;
        // fetch() rejects with a TypeError when the API cannot be reached at all.
        setError(error instanceof TypeError
          ? { message: 'The Liturgical Calendar API could not be reached.' }
          : error);
        setHasError(true);
      });
    return () => { cancelled = true; };
  }, [locale,nationalCalendar,diocesanCalendar,calendarYear,yearType,apiBaseUrl,clientKey]);

  if (hasError) {
    return <span>Error: {error.message}</span>;
  } else if (loading || litCal === null) {
    return <span>Loading...</span>;
  } else {
    return (
      <div className={joinClassNames('LiturgyOfTheDayOuter',LiturgyOfTheDayOuterClassnames)}>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          {allowPrevNext && <button id='LitCalPrevBtn' className={joinClassNames('LitCalPrevBtn',LiturgyOfTheDayPrevBtnClassnames)} onClick={handleLitCalBtn}>{`<<`}</button>}
          <h1>{t( "Liturgy-of-the-Day" )}</h1>
          {allowPrevNext && <button id='LitCalNextBtn' className={joinClassNames('LitCalNextBtn',LiturgyOfTheDayNextBtnClassnames)} onClick={handleLitCalBtn}>{`>>`}</button>}
        </div>
        <Festivities
          litCalData={litCal}
          dateDiff={addDays}
          liturgyOfTheDayProps={props}
          />
      </div>
    )
  }
}

export default LiturgyOfTheDay;
