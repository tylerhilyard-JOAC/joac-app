export async function searchPokemonCards(
  search: string
) {
  if (!search) return []

  const parts = search.trim().split(' ')

  const cardNumber = parts.find(
    (part) => /^\d+$/.test(part)
  )

  const cardName = parts
    .filter((part) => !/^\d+$/.test(part))
    .join(' ')

  const response = await fetch(
    `https://api.pokemontcg.io/v2/cards?q=name:${cardName}*`
  )

  const data = await response.json()

  const cards = data.data || []

  cards.sort((a: any, b: any) => {
    let scoreA = 0
    let scoreB = 0

    const aName = a.name.toLowerCase()
    const bName = b.name.toLowerCase()

    const searchName = cardName.toLowerCase()

    if (aName.startsWith(searchName))
      scoreA += 100

    if (bName.startsWith(searchName))
      scoreB += 100

    if (aName === searchName)
      scoreA += 500

    if (bName === searchName)
      scoreB += 500

    if (
      cardNumber &&
      a.number === cardNumber
    )
      scoreA += 1000

    if (
      cardNumber &&
      b.number === cardNumber
    )
      scoreB += 1000

    return scoreB - scoreA
  })

  return cards
}