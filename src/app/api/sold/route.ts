import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { getSoldListings } from '@/lib/apify'
import { analyzeSoldListings } from '@/lib/soldanalyzer'

export async function POST(
  request: NextRequest
) {
  try {
    const card = await request.json()

    const {
      name,
      number,
      set,
    } = card

    const { data, error } =
      await supabaseServer
        .from('card_metrics')
        .select('*')
        .eq(
          'card_name',
          name.toLowerCase()
        )
        .eq(
          'card_number',
          String(number)
        )
        .eq(
          'set_name',
          set?.name.toLowerCase()
        )
        .single()

    if (error || !data) {

  const soldListings =
    await getSoldListings(
      `${name} ${number} ${set?.name}`
    )

  const metrics =
    analyzeSoldListings(
      soldListings
    )

  return NextResponse.json({
    source: 'apify',
    metrics,
  })
}

    return NextResponse.json({
      source: 'cache',
      data,
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    )
  }
}