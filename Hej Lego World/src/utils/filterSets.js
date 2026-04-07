export function filterSets(sets, query) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return sets
  }

  return sets.filter((set) => {
    return (
      set.name.toLowerCase().includes(normalizedQuery) ||
      set.setNumber.toLowerCase().includes(normalizedQuery)
    )
  })
}