export function analyzeSoldListings(
  listings: any[]
) {
  const prices = listings
    .map(
      (item: any) =>
        Number(item.soldPrice)
    )
    .filter(Boolean)
    .sort(
      (a: number, b: number) =>
        a - b
    )

  const soldCount =
    prices.length

  const avgPrice =
    soldCount
      ? Number(
          (
            prices.reduce(
              (
                a: number,
                b: number
              ) => a + b,
              0
            ) / soldCount
          ).toFixed(2)
        )
      : 0

  const medianPrice =
    soldCount
      ? prices[
          Math.floor(
            soldCount / 2
          )
        ]
      : 0

  return {
    soldCount,
    avgPrice,
    medianPrice,
  }
}