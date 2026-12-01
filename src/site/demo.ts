// The demo: a complete fictional Temperate Heating & Air, run entirely in the
// browser by the engine's Demo Engine (`npm run dev:demo`, `npm run
// build:demo`). It makes no Supabase or Resend request and is never indexed.
// Everything here is invented: the business, its contact details (a reserved
// .example domain and an Ofcom drama-range Leicester number, 0116 496 0xxx),
// its prices and the requests. It holds no gas or refrigerant registration,
// scheme membership, manufacturer accreditation, certification or guarantee —
// a real business adds its own (CUSTOMIZE.md). The projects are EXAMPLES of
// how the website presents work, illustrated with real stock photographs
// (Pexels, PHOTOS.md): they describe only what each photograph shows — no
// client, place, date, before-state, saving or efficiency is claimed.
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche, URGENT_NOTICE } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId, extra: { role?: 'before' | 'after' | 'detail'; pairKey?: number } = {}) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
  ...extra,
});

export const demo: DemoOptions = {
  niche,
  storageKey: 'temperate-heating-air-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Heating · Heat pumps · Cooling · Ventilation — Leicester',
    'home.intro': 'Boilers and heating, air source heat pumps, air conditioning and ventilation across Leicester — designed around your home, explained in plain words, quoted after a proper look.',
    'about.intro': 'Temperate installs, services and repairs heating, heat pumps, air conditioning and ventilation in homes and small workplaces across Leicester, and explains what it found in words you do not need a manual for.',
    'areas.intro': 'Most of our work is in Leicester and the towns around it. If your street is not listed, ask anyway — we will tell you straight away whether we can help.',
    'safety.intro': 'Do not use this website — it is read when we are next at a desk, not the moment you send. In Great Britain the gas emergency line is 0800 111 999 (Northern Ireland: 0800 002 001). If anyone is unwell, call 999.',
    'footer.note': 'Heating, heat pumps, air conditioning and ventilation in Leicester.',
    'seo.description': 'Temperate Heating & Air works across Leicester: boilers and heating systems, air source heat pumps, air conditioning, ventilation, servicing and repairs.',
  },
  business: {
    name: 'Temperate Heating & Air',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'office@temperate-heating.example',
    phone: '0116 496 0731',
    urgentNotice: URGENT_NOTICE,
  },
  prices: {
    'heating-systems': { startingPriceMinor: null },
    'heat-pumps': { startingPriceMinor: null },
    'air-conditioning': { startingPriceMinor: 180000 },
    ventilation: { startingPriceMinor: 32000 },
    servicing: { startingPriceMinor: 9500 },
    repairs: { startingPriceMinor: null },
  },
  areas: [
    { name: 'Oadby', postcodePrefixes: ['LE2'] },
    { name: 'Wigston', postcodePrefixes: ['LE18'] },
    { name: 'Glenfield', postcodePrefixes: ['LE3'] },
    { name: 'Evington', postcodePrefixes: ['LE5'] },
    { name: 'Birstall', postcodePrefixes: ['LE4'] },
    { name: 'Thurmaston', postcodePrefixes: ['LE4'] },
    { name: 'Anstey', postcodePrefixes: ['LE7'] },
  ],
  projects: [
    {
      slug: 'a-heat-pump-beside-a-white-wall',
      title: 'A heat pump beside a white wall',
      summary: 'Example of a heat pump job: an outdoor unit set against a rendered wall, with room around it for air to move.',
      story:
        'An example of how a heat pump job is presented here, illustrated with a stock photograph (credited in the starter). It describes what the photograph shows.\n\nA grey outdoor unit stands on its own base against a white wall, beside a paved path, with small conifers either side. Where an outdoor unit goes is part of the design: it needs air around it, a route for its pipework into the house, and a position that suits the neighbours.',
      services: ['heat-pumps'],
      featured: true,
      images: [photo('heat-pump-white-wall')],
    },
    {
      slug: 'two-outdoor-units-in-ivy',
      title: 'Two outdoor units in ivy',
      summary: 'Example of air-conditioning outdoor units on a wall, which a service keeps clear and running.',
      story:
        'An example illustrated with a stock photograph. Outdoor units need air to flow through their coils; leaves, ivy and dirt are among the things a service looks at.\n\nThe photograph shows two white outdoor air-conditioning units fixed to a wall overgrown with ivy, under red roof tiles.',
      services: ['air-conditioning', 'servicing'],
      featured: true,
      images: [photo('ivy-outdoor-units')],
    },
    {
      slug: 'a-radiator-under-a-tall-window',
      title: 'A radiator under a tall window',
      summary: 'Example of a heating job: a column radiator in its classic place, under the window of an empty room.',
      story:
        'An example illustrated with a stock photograph. A radiator under a window warms the cold air that comes off the glass; whether an existing radiator is still the right size is one of the first questions when a system is changed.\n\nThe photograph shows an empty room with wooden floorboards and a white column radiator under a tall arched window, its pipes running along the wall.',
      services: ['heating-systems'],
      featured: true,
      images: [photo('room-radiator')],
    },
    {
      slug: 'radiator-pipework-on-the-bench',
      title: 'Radiator pipework on the bench',
      summary: 'Example of radiator work: a connection made up before the radiator goes on the wall.',
      story:
        'An example illustrated with a stock photograph. Some of the work on a radiator happens before it is hung: connections made up and checked on the bench, so the wall work is quick and clean.\n\nThe photograph shows gloved hands fitting a threaded steel pipe to the connection of a white radiator, with blue pipe wrenches beside it.',
      services: ['heating-systems'],
      images: [photo('radiator-pipe')],
    },
    {
      slug: 'a-wall-thermostat',
      title: 'A wall thermostat',
      summary: 'Example of a controls job: a room thermostat with a dial and a small display.',
      story:
        'An example illustrated with a stock photograph. Controls decide how a heating system behaves day to day: where the thermostat sits, what it controls and how it is set up matter as much as the boiler or heat pump behind it.\n\nThe photograph shows a finger pressing the round dial of a black wall thermostat, its display showing 25.',
      services: ['heating-systems', 'servicing'],
      images: [photo('thermostat')],
    },
  ],
  leads: [
    { name: 'Ada Pemberton', service: 'heat-pumps', ageHours: 4, status: 'new', area: 'Oadby', seen: false, note: 'Oil boiler now; asking whether a heat pump would suit.' },
    { name: 'Tomasz Hartwell', service: 'air-conditioning', ageHours: 28, status: 'contacted', area: 'Wigston' },
    { name: 'Priya Ashdown', service: 'servicing', ageHours: 70, status: 'quote_sent', estimatedValueMinor: 19000, area: 'Evington' },
    { name: 'Thurmaston Print Rooms', service: 'ventilation', ageHours: 150, status: 'won', estimatedValueMinor: 145000, area: 'Thurmaston' },
  ],
  owner: { email: 'owner@temperate-heating.example', password: 'temperate-demo' },
};

export default demo;
