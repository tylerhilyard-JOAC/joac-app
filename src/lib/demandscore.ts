export function calculateDemandScore(
  soldCount30: number,
  activeListings: number
) {
  if (soldCount30 === 0) {
    return 0
  }

  const sellThroughRate =
    soldCount30 /
    Math.max(activeListings, 1)

  let score =
    Math.min(
      sellThroughRate * 100,
      100
    )

  return Math.round(score)
}