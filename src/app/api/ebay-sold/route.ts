import { NextRequest, NextResponse } from 'next/server'
import { getEbayToken } from '@/lib/ebay'

export async function GET(
  request: NextRequest
) {
  try {
    const query =
      request.nextUrl.searchParams.get('query')

    if (!query) {
      return NextResponse.json(
        { error: 'Missing query parameter' },
        { status: 400 }
      )
    }

    const tokenData = await getEbayToken()

    const response = await fetch(
      `https://api.ebay.com/buy/browse/v1/item_summary/search?q=${encodeURIComponent(
        query
      )}&limit=20`,
      {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      }
    )

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Failed to search eBay',
        details: error.message,
      },
      { status: 500 }
    )
  }
}