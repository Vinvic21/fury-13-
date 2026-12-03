// Single source of truth for every business fact shown on the site.
// Keep this in sync with the Google Business Profile.
// Day order: Monday first (for display). `js` is the JavaScript weekday (0 = Sunday).
// Times are minutes after midnight, in the shop's local time (America/New_York).

export const business = {
  name: 'Fury 13 Tattoo',
  shortName: 'Fury 13',
  category: 'Tattoo shop',
  timeZone: 'America/New_York',
  address: {
    street: '25 S Quaker Ln',
    suite: 'Ste 7',
    city: 'Alexandria',
    region: 'VA',
    regionName: 'Virginia',
    postalCode: '22314',
  },
  phone: { display: '(703) 585-6912', e164: '+17035856912' },
};

export const fullAddress = `${business.address.street} ${business.address.suite}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export const phoneHref = `tel:${business.phone.e164}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

const h = (hrs) => hrs * 60;

export const hours = [
  { day: 'Monday', js: 1, open: null, close: null },
  { day: 'Tuesday', js: 2, open: h(11), close: h(19) },
  { day: 'Wednesday', js: 3, open: h(11), close: h(19) },
  { day: 'Thursday', js: 4, open: h(11), close: h(19) },
  { day: 'Friday', js: 5, open: h(11), close: h(19) },
  { day: 'Saturday', js: 6, open: h(11), close: h(19) },
  { day: 'Sunday', js: 0, open: null, close: null },
];
