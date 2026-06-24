import { NextRequest, NextResponse } from 'next/server'
import { getEbayToken } from '@/lib/ebay'
import { buildSearchQuery } from '@/lib/searchbuilder'

const gradedKeywords = [
'psa',
'bgs',
'cgc',
'sgc',
'beckett',
'graded',
'slab',
]

function analyzeListings(
listings: any[]
) {
const prices = listings
.map((item: any) =>
Number(item.price?.value)
)
.filter(Boolean)
.sort(
(a: number, b: number) =>
a - b
)

const listingCount =
listings.length

const avgPrice =
prices.length
? Number(
(
prices.reduce(
(
a: number,
b: number
) => a + b,
0
) / prices.length
).toFixed(2)
)
: 0

const medianPrice =
prices.length
? prices[
Math.floor(
prices.length / 2
)
]
: 0

const lowestPrice =
prices.length
? Math.min(...prices)
: 0

const highestPrice =
prices.length
? Math.max(...prices)
: 0

let estimatedSaleTime =
'3-6+ Months'

if (listingCount >= 40) {
estimatedSaleTime =
'1-7 Days'
} else if (
listingCount >= 25
) {
estimatedSaleTime =
'1-2 Weeks'
} else if (
listingCount >= 10
) {
estimatedSaleTime =
'2-4 Weeks'
} else if (
listingCount >= 5
) {
estimatedSaleTime =
'1-3 Months'
}

return {
listingCount,
avgPrice,
medianPrice,
lowestPrice,
highestPrice,
estimatedSaleTime,
}
}

export async function POST(
request: NextRequest
) {
try {
const card =
await request.json()


const {
  name,
  number,
  set,
  rarity,
} = card

if (!name) {
  return NextResponse.json(
    {
      error:
        'Missing card name',
    },
    {
      status: 400,
    }
  )
}

const searchQuery =
  buildSearchQuery({
    name,
    number,
    set,
    rarity,
  })

const tokenData =
  await getEbayToken()

const ebayResponse =
  await fetch(
    `https://api.ebay.com/buy/browse/v1/item_summary/search?q=${encodeURIComponent(
      searchQuery
    )}&limit=50`,
    {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    }
  )

const ebayData =
  await ebayResponse.json()

const listings =
  ebayData.itemSummaries ||
  []

const lowerSet =
  set?.toLowerCase() || ''

const filteredListings =
  listings.filter(
    (item: any) => {
      const title =
        item.title?.toLowerCase() ||
        ''

      const price =
        Number(
          item.price?.value || 0
        )

      return (
        price >= 5 &&
        !title.includes(
          'lot'
        ) &&
        !title.includes(
          'proxy'
        ) &&
        !title.includes(
          'custom'
        ) &&
        !title.includes(
          'sticker'
        ) &&
        !title.includes(
          'toy'
        ) &&
        !title.includes(
          'figure'
        ) &&
        (
          !lowerSet ||
          title.includes(
            lowerSet
          )
        )
      )
    }
  )

const rawListings =
  filteredListings.filter(
    (item: any) => {
      const title =
        item.title?.toLowerCase() ||
        ''

      return !gradedKeywords.some(
        (
          keyword
        ) =>
          title.includes(
            keyword
          )
      )
    }
  )

const gradedListings =
  filteredListings.filter(
    (item: any) => {
      const title =
        item.title?.toLowerCase() ||
        ''

      return gradedKeywords.some(
        (
          keyword
        ) =>
          title.includes(
            keyword
          )
      )
    }
  )

const psa10Count =
  gradedListings.filter(
    (item: any) =>
      item.title
        ?.toLowerCase()
        .includes(
          'psa 10'
        )
  ).length

const psa9Count =
  gradedListings.filter(
    (item: any) =>
      item.title
        ?.toLowerCase()
        .includes(
          'psa 9'
        )
  ).length

const psa8Count =
  gradedListings.filter(
    (item: any) =>
      item.title
        ?.toLowerCase()
        .includes(
          'psa 8'
        )
  ).length

const raw =
  analyzeListings(
    rawListings
  )

const graded =
  analyzeListings(
    gradedListings
  )

let confidence = 100

const totalListings =
  raw.listingCount +
  graded.listingCount

if (
  totalListings < 10
) {
  confidence -= 20
}

if (
  totalListings < 5
) {
  confidence -= 20
}

console.log({
  searchQuery,

  raw,

  graded: {
    ...graded,
    psa10Count,
    psa9Count,
    psa8Count,
  },

  confidence,
})

return NextResponse.json({
  searchQuery,

  raw,

  graded: {
    ...graded,
    psa10Count,
    psa9Count,
    psa8Count,
  },

  confidence,
})


} catch (error: any) {
return NextResponse.json(
{
error:
error.message,
},
{
status: 500,
}
)
}
}
