'use client'


import { useEffect, useState } from 'react'
import { searchPokemonCards } from '../lib/pokemon'

export default function Home() {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [selectedCard, setSelectedCard] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const [liquidityData, setLiquidityData] =
    useState<any>(null)

  useEffect(() => {
    const loadCards = async () => {
      if (search.length < 3) {
        setResults([])
        setSelectedCard(null)
        setLiquidityData(null)
        return
      }

      setLoading(true)

      try {
        const cards =
          await searchPokemonCards(search)

        setResults(cards.slice(0, 10))
      } catch (error) {
        console.error(error)
      }

      setLoading(false)
    }

    const timeout = setTimeout(
      loadCards,
      500
    )

    return () => clearTimeout(timeout)
  }, [search])

  useEffect(() => {
    const loadLiquidity = async () => {
  if (!selectedCard) return

  try {
    const response = await fetch(
      '/api/liquidity',
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          name: selectedCard.name,
          number: selectedCard.number,
          set:
            selectedCard.set?.name,
          rarity:
            selectedCard.rarity,
        }),
      }
    )

    const data =
      await response.json()

    setLiquidityData(data)
  } catch (error) {
    console.error(error)
  }
}

    loadLiquidity()
  }, [selectedCard])

  const prices =
    selectedCard?.tcgplayer?.prices

  const marketEntry = prices
    ? Object.entries(prices).find(
        ([_, value]: any) =>
          value?.market
      )
    : null

  const marketType =
    marketEntry?.[0] || null

  const marketPrice =
    (marketEntry?.[1] as any)?.market ||
    null

  const buyPrice = marketPrice
    ? (marketPrice * 0.7).toFixed(2)
    : null

  const negotiatePrice = marketPrice
    ? (marketPrice * 0.85).toFixed(2)
    : null

  return (
    <main className="min-h-screen bg-black p-8">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-center mb-8">
          <img
            src="/joac-logo.png"
            alt="JOAC Logo"
            className="h-48 w-auto"
          />
        </div>

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search Pokemon Card..."
          className="w-full rounded-lg border border-white p-4 bg-black text-white placeholder:text-gray-400"
        />

        {loading && (
          <div className="text-white mt-4">
            Searching...
          </div>
        )}

        {selectedCard && (
          <div className="bg-zinc-900 border-2 border-red-600 rounded-lg p-6 mt-6 mb-6">

            <div className="flex gap-6">

              <img
                src={
                  selectedCard.images.small
                }
                alt={selectedCard.name}
                className="h-56"
              />

              <div className="flex-1 text-white">

                <h2 className="text-3xl font-bold">
                  {selectedCard.name}
                </h2>

                <div className="mt-2">
                  Set:{' '}
                  {selectedCard.set?.name}
                </div>

                <div>
                  Number:{' '}
                  {selectedCard.number}
                </div>

                <div>
                  Rarity:{' '}
                  {selectedCard.rarity}
                </div>

                {marketPrice && (
                  <div className="mt-6">

                    <div className="flex items-center gap-4">

                      <div className="text-3xl font-bold">
                        ${marketPrice}
                      </div>

                      {liquidityData && (
                        <div className="bg-blue-900 text-blue-200 px-4 py-2 rounded font-bold">
                          ⏱{' '}
                          {
                            liquidityData.estimatedSaleTime
                          }
                        </div>
                      )}
                    </div>

                    <div className="text-sm text-gray-400 mt-1">
                      Market Price (
                      {marketType})
                    </div>

                    {liquidityData && (

  <div className="mt-4 space-y-4">


<div className="bg-zinc-800 p-4 rounded">
  <div className="text-lg font-bold text-green-400 mb-2">
    RAW MARKET
  </div>

  <div className="grid grid-cols-2 gap-3">

    <div>
      <div className="text-gray-400 text-sm">
        Listings
      </div>
      <div className="text-xl font-bold">
        {liquidityData.raw?.listingCount}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Time To Sell
      </div>
      <div className="text-xl font-bold">
        {liquidityData.raw?.estimatedSaleTime}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Median
      </div>
      <div className="text-xl font-bold">
        ${liquidityData.raw?.medianPrice}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Average
      </div>
      <div className="text-xl font-bold">
        ${liquidityData.raw?.avgPrice}
      </div>
    </div>

  </div>
</div>

<div className="bg-zinc-800 p-4 rounded">
  <div className="text-lg font-bold text-blue-400 mb-2">
    GRADED MARKET
  </div>

  <div className="grid grid-cols-2 gap-3">

    <div>
      <div className="text-gray-400 text-sm">
        Listings
      </div>
      <div className="text-xl font-bold">
        {liquidityData.graded?.listingCount}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Time To Sell
      </div>
      <div className="text-xl font-bold">
        {liquidityData.graded?.estimatedSaleTime}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Median
      </div>
      <div className="text-xl font-bold">
        ${liquidityData.graded?.medianPrice}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        Average
      </div>
      <div className="text-xl font-bold">
        ${liquidityData.graded?.avgPrice}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        PSA 10
      </div>
      <div className="text-xl font-bold">
        {liquidityData.graded?.psa10Count}
      </div>
    </div>

    <div>
      <div className="text-gray-400 text-sm">
        PSA 9
      </div>
      <div className="text-xl font-bold">
        {liquidityData.graded?.psa9Count}
      </div>
    </div>

  </div>
</div>

<div className="bg-zinc-800 p-4 rounded">
  <div className="text-gray-400 text-sm">
    Confidence
  </div>

  <div className="text-xl font-bold">
    {liquidityData.confidence}%
  </div>
</div>


  </div>
)}


                    <div className="mt-6 space-y-2">

                      <div className="bg-green-900 text-green-200 p-3 rounded">
                        🟢 BUY UNDER $
                        {buyPrice}
                      </div>

                      <div className="bg-yellow-900 text-yellow-200 p-3 rounded">
                        🟡 NEGOTIATE $
                        {buyPrice} - $
                        {negotiatePrice}
                      </div>

                      <div className="bg-red-900 text-red-200 p-3 rounded">
                        🔴 PASS ABOVE $
                        {negotiatePrice}
                      </div>

                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}

        <div className="space-y-4">

          {results.map((card) => (
            <div
              key={card.id}
              onClick={() =>
                setSelectedCard(card)
              }
              className="bg-white rounded-lg p-4 cursor-pointer hover:bg-gray-100"
            >
              <div className="flex gap-4">

                <img
                  src={card.images.small}
                  alt={card.name}
                  className="h-32"
                />

                <div>

                  <h2 className="text-xl font-bold text-black">
                    {card.name}
                  </h2>

                  <p className="text-black">
                    Set:{' '}
                    {card.set?.name}
                  </p>

                  <p className="text-black">
                    Number:{' '}
                    {card.number}
                  </p>

                  <p className="text-black">
                    Rarity:{' '}
                    {card.rarity}
                  </p>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </main>
  )
}