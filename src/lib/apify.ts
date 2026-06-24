export async function getSoldListings(
  searchQuery: string
) {
  const response = await fetch(
    `https://api.apify.com/v2/acts/caffein.dev~ebay-sold-listings/run-sync-get-dataset-items?token=${process.env.APIFY_TOKEN}`,
    {
      method: 'POST',
      headers: {
        'Content-Type':
          'application/json',
      },
      body: JSON.stringify({
        keywords: [searchQuery],
        count: 25,
        daysToScrape: 30,
        ebaySite: 'ebay.com',
      }),
    }
  )

  if (!response.ok) {
    throw new Error(
      'Failed to fetch sold listings'
    )
  }

  return await response.json()
}