import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const runResponse = await fetch(
      `https://api.apify.com/v2/acts/caffein.dev~ebay-sold-listings/run-sync-get-dataset-items?token=${process.env.APIFY_TOKEN}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keywords: [
            'Ditto Fossil 3 Rare Holo Pokemon',
          ],
          count: 25,
          daysToScrape: 30,
          ebaySite: 'ebay.com',
        }),
      }
    )

    const data =
      await runResponse.json()

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    )
  }
}