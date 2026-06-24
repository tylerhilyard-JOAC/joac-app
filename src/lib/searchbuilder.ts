export function buildSearchQuery(card: any) {
  const parts = [
    card?.name,
    card?.set,
    card?.number,
    card?.rarity,
    'Pokemon',
  ]

  return parts
    .filter(Boolean)
    .join(' ')
}