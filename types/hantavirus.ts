export interface HantavirusData {
  global: {
    cases: number;
    deaths: number;
    affectedCountries: number;
    lastUpdate: string;
  };
  timeline: TimelineEntry[];
  countries: CountryData[];
}

export interface TimelineEntry {
  date: string;
  cases: number;
  deaths: number;
}

export interface CountryData {
  name: string;
  code: string;
  cases: number;
  deaths: number;
  lat?: number;
  lng?: number;
}
