const API_URL = 'https://kitsu.io/api/edge/manga'

function normalizeManga(entry) {
  const attributes = entry.attributes || {}
  const titles = attributes.titles || {}
  const poster = attributes.posterImage || {}

  return {
    id: entry.id,
    title: attributes.canonicalTitle || titles.en || titles.en_jp || 'Título desconocido',
    image: poster.large || poster.original || poster.medium || '',
    score: attributes.averageRating
      ? (Number(attributes.averageRating) / 10).toFixed(1)
      : 'Sin puntuación',
    synopsis: attributes.synopsis || attributes.description || ''
  }
}

// PUNT 4: Funció asíncrona que construeix la URL i fa el fetch.
export async function getMangas(query) {
  const params = new URLSearchParams({
    'filter[text]': query,
    'page[limit]': '12',
    'page[offset]': '0',
    sort: '-userCount'
  })

  const response = await fetch(`${API_URL}?${params}`, {
    headers: { Accept: 'application/vnd.api+json' }
  })

  if (!response.ok) {
    throw new Error(`El servicio respondió con el error HTTP ${response.status}.`)
  }

  const data = await response.json()
  if (!Array.isArray(data.data)) {
    throw new Error('El servicio devolvió una respuesta no válida.')
  }

  return data.data.map(normalizeManga)
}
