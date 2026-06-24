import { NextResponse } from 'next/server'
import { getSoldListings } from '@/lib/apify'
import { analyzeSoldListings } from '@/lib/soldanalyzer'

export async function GET() {
  try {
    const listings =
      await getSoldListings(
        'Umbreon VMAX 215/203 Evolving Skies'
      )

    const metrics =
      analyzeSoldListings(
        listings
      )

    return NextResponse.json({
      listingCount:
        listings.length,
      metrics,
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