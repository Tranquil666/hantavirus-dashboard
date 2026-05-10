import { fetchHantavirusData } from '@/lib/api/hantavirus';

export const revalidate = 60; // Revalidate every 60 seconds

export async function GET() {
  try {
    const data = await fetchHantavirusData();
    return Response.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('API route error:', error);
    return Response.json(
      { error: 'Failed to fetch hantavirus data' },
      { status: 500 }
    );
  }
}
