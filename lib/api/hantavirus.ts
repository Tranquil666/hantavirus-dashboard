import axios from 'axios';
import { HantavirusData, CountryData, TimelineEntry } from '@/types/hantavirus';

const HANTACOUNT_API = 'https://hantacount.com/api/cases';

export async function fetchHantavirusData(): Promise<HantavirusData> {
  try {
    // First, get the list of available snapshots
    const snapshotsResponse = await axios.get(HANTACOUNT_API, {
      timeout: 10000,
    });

    const snapshots = snapshotsResponse.data.snapshots || [];

    if (snapshots.length === 0) {
      return getEmptyData();
    }

    // Get the latest snapshot
    const latestSnapshot = snapshots[snapshots.length - 1];
    const latestDate = latestSnapshot.date;

    // Fetch detailed data for the latest date
    const detailResponse = await axios.get(`${HANTACOUNT_API}/${latestDate}`, {
      timeout: 10000,
    });

    const detailData = detailResponse.data;
    const summary = detailData.summary || {};

    // Extract countries data
    const countries: CountryData[] = (detailData.countries || []).map((country: any) => ({
      name: country.name,
      code: country.code,
      cases: country.cases || 0,
      deaths: country.deaths || 0,
      lat: country.lat,
      lng: country.lng,
    }));

    // Build timeline from all snapshots
    const timeline: TimelineEntry[] = snapshots.map((snapshot: any) => ({
      date: snapshot.date,
      cases: snapshot.cases || 0,
      deaths: snapshot.deaths || 0,
    }));

    return {
      global: {
        cases: summary.totalCases || 0,
        deaths: summary.deaths || 0,
        affectedCountries: summary.countries || countries.length,
        lastUpdate: detailData.lastUpdated || new Date().toISOString(),
      },
      countries,
      timeline,
    };
  } catch (error) {
    console.error('Error fetching hantavirus data:', error);
    return getEmptyData();
  }
}

function getEmptyData(): HantavirusData {
  return {
    global: {
      cases: 0,
      deaths: 0,
      affectedCountries: 0,
      lastUpdate: new Date().toISOString(),
    },
    countries: [],
    timeline: [],
  };
}
