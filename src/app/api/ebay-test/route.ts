import { NextResponse } from 'next/server'
import { getEbayToken } from '@/lib/ebay'

export async function GET() {
  try {
    const token = await getEbayToken()

    return NextResponse.json(token)
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Failed to get token',
        message: error?.message,
        details: error,
      },
      { status: 500 }
    )
  }
}