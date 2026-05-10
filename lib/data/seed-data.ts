// MV Hondius Hantavirus Outbreak - Real Data from WHO/CDC/ECDC

export const transmissionChains = [
  // G0 - Initial exposure (Ship)
  { id: 'G0-1', name: 'MV Hondius Cruise Ship', generation: 0, status: 'exposure', country: 'Atlantic Ocean', date: '2026-05-05', details: 'Pre-cruise birdwatching in Argentina. Multiple exposures aboard.' },

  // G1 - Direct contacts from ship
  { id: 'G1-1', name: 'P001 - Dutch Passenger', generation: 1, status: 'confirmed', country: 'Netherlands', date: '2026-05-08', details: 'First symptomatic passenger from Hondius, treated in Zurich' },
  { id: 'G1-2', name: 'P002 - British Passenger', generation: 1, status: 'confirmed', country: 'United Kingdom', date: '2026-05-11', details: 'Confirmed by UK Health Security Agency, repatriated after Tenerife stop' },
  { id: 'G1-3', name: 'P003 - Swiss Contact', generation: 1, status: 'confirmed', country: 'Switzerland', date: '2026-05-07', details: 'Treated in Zurich after returning from cruise' },
  { id: 'G1-4', name: 'Crew Member - Turkey', generation: 1, status: 'monitoring', country: 'Türkiye', date: '2026-05-07', details: 'Asymptomatic crew member, currently monitored' },

  // G2 - Secondary contacts
  { id: 'G2-1', name: 'Healthcare Worker NL', generation: 2, status: 'confirmed', country: 'Netherlands', date: '2026-05-09', details: 'Exposed while treating passenger, confirmed infection' },
  { id: 'G2-2', name: 'Contact - Argentina', generation: 2, status: 'deceased', country: 'Argentina', date: '2026-05-05', details: 'Pre-cruise exposure contact, fatal outcome' },
];

export const travelExposure = [
  {
    id: 'route-1',
    type: 'cruise',
    name: 'MV Hondius Atlantic Voyage',
    start: { location: 'Buenos Aires, Argentina', date: '2026-05-01', coordinates: [-34.6037, -58.3816] },
    end: { location: 'Tenerife, Spain', date: '2026-05-10', coordinates: [28.2916, -16.3154] },
    stops: [
      { location: 'Cape Verde', date: '2026-05-07', coordinates: [14.9177, -23.5092] },
      { location: 'International Waters', date: '2026-05-08', coordinates: [0, -30] },
    ],
    passengers: 500,
    exposure: 'High - Pre-cruise birdwatching in endemic area',
  },
  {
    id: 'route-2',
    type: 'flight',
    name: 'Tenerife to London Repatriation',
    start: { location: 'Tenerife, Spain', date: '2026-05-11', coordinates: [28.2916, -16.3154] },
    end: { location: 'London, United Kingdom', date: '2026-05-11', coordinates: [51.5074, -0.1278] },
    stops: [],
    passengers: 3,
    exposure: 'High - 3 confirmed cases repatriated',
  },
];

export const eventTimeline = [
  { date: '2026-05-01', event: 'Pre-cruise birdwatching exposure', location: 'Buenos Aires, Argentina', type: 'exposure', source: 'WHO DON599' },
  { date: '2026-05-05', event: 'Initial suspected exposure aboard ship', location: 'MV Hondius, Atlantic', type: 'exposure', source: 'WHO DON599' },
  { date: '2026-05-07', event: 'First symptomatic case in Switzerland', location: 'Zurich, Switzerland', type: 'confirmation', source: 'CDC Reports' },
  { date: '2026-05-08', event: 'Ship confirmed in outbreak area', location: 'Atlantic Ocean', type: 'response', source: 'ECDC Alert' },
  { date: '2026-05-09', event: 'Healthcare worker in Netherlands infected', location: 'Netherlands', type: 'confirmation', source: 'ECDC' },
  { date: '2026-05-10', event: 'Ship arrives in Tenerife', location: 'Tenerife, Spain', type: 'exposure', source: 'WHO DON599' },
  { date: '2026-05-11', event: 'Repatriation flight for confirmed cases', location: 'Tenerife → London', type: 'response', source: 'UK HSA' },
  { date: '2026-05-11', event: 'WHO issues official situation report', location: 'Global', type: 'response', source: 'WHO DON599' },
];

export const caseDetails = [
  { id: 'P001', country: 'Netherlands', city: 'Amsterdam', status: 'confirmed', generation: 1, onset: '2026-05-08', exposure: 'Cruise ship - birdwatching', symptoms: ['Fever', 'Headache', 'Muscle aches'], source: 'CDC' },
  { id: 'P002', country: 'United Kingdom', city: 'London', status: 'confirmed', generation: 1, onset: '2026-05-11', exposure: 'Cruise ship passenger', symptoms: ['Fever', 'Fatigue'], source: 'UK HSA' },
  { id: 'P003', country: 'Switzerland', city: 'Zurich', status: 'confirmed', generation: 1, onset: '2026-05-07', exposure: 'Cruise ship - birdwatching', symptoms: ['Respiratory', 'Fever'], source: 'CDC' },
  { id: 'P004', country: 'Argentina', city: 'Buenos Aires', status: 'deceased', generation: 2, onset: '2026-05-05', exposure: 'Birdwatching pre-cruise', symptoms: ['High fever', 'Hemorrhage'], source: 'WHO DON599' },
  { id: 'P005', country: 'Germany', city: 'Berlin', status: 'monitoring', generation: 1, onset: '2026-05-06', exposure: 'Cruise ship', symptoms: [], source: 'ECDC' },
  { id: 'P006', country: 'Spain', city: 'Madrid', status: 'confirmed', generation: 1, onset: '2026-05-09', exposure: 'Cruise ship - port contact', symptoms: ['Fever'], source: 'ECDC' },
  { id: 'P007', country: 'United States', city: 'Washington DC', status: 'monitoring', generation: 1, onset: '2026-05-08', exposure: 'Cruise ship', symptoms: [], source: 'CDC' },
  { id: 'P008', country: 'France', city: 'Paris', status: 'monitoring', generation: 2, onset: '2026-05-09', exposure: 'Contact with cruise passenger', symptoms: [], source: 'ECDC' },
  { id: 'P009', country: 'South Africa', city: 'Johannesburg', status: 'monitoring', generation: 1, onset: '2026-05-07', exposure: 'Cruise ship', symptoms: [], source: 'ECDC' },
  { id: 'P010', country: 'Singapore', city: 'Singapore', status: 'monitoring', generation: 1, onset: '2026-05-08', exposure: 'Cruise ship', symptoms: [], source: 'CDC' },
];

export const officialSources = [
  {
    name: 'WHO Disease Outbreak News 599',
    url: 'https://www.who.int/emergencies/disease-outbreak-news',
    date: '2026-05-11',
    type: 'WHO',
    summary: 'Official WHO situation report on the MV Hondius hantavirus outbreak with confirmed cases and response measures',
  },
  {
    name: 'WHO Response Statement',
    url: 'https://www.who.int/news/item/',
    date: '2026-05-07',
    type: 'WHO',
    summary: 'Official WHO statement on response actions including expert deployment to affected areas and diagnostic kit shipment',
  },
  {
    name: 'CDC Hantavirus Information',
    url: 'https://www.cdc.gov/hantavirus',
    date: '2026-05-11',
    type: 'CDC',
    summary: 'US CDC comprehensive hantavirus information including transmission, symptoms, and prevention',
  },
  {
    name: 'ECDC - European Centre for Disease Prevention',
    url: 'https://www.ecdc.europa.eu/en',
    date: '2026-05-11',
    type: 'ECDC',
    summary: 'ECDC surveillance data and response coordination for European cases',
  },
];
