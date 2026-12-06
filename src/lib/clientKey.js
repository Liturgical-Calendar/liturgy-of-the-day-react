// The public client key bundled with this component (LiturgicalCalendarAPI#1090).
// It is not a secret: every page that embeds the component sends it, and the API records
// each website that does so by the browser's Origin. Sites may override it with the clientKey prop.
// Empty until a key is minted for this component (scripts/mint-client-key.php
// --component liturgy-of-the-day-react); with no key the API still answers, as an anonymous caller.
export const CLIENT_KEY = '';
