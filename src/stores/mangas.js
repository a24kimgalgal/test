import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getMangas } from '@/services/communicationManager'

export const useMangasStore = defineStore('mangas', () => {
  const mangas = ref([])
  const favoritos = ref([])
  const loading = ref(false)
  const error = ref('')
  const searched = ref(false)
  const showResults = ref(false)

  async function buscar(query) {
    if (!query.trim()) {
      error.value = 'Escribe el nombre de un manga para buscar.'
      mangas.value = []
      searched.value = false
      showResults.value = false
      return
    }

    loading.value = true
    error.value = ''
    searched.value = false
    showResults.value = false

    try {
      mangas.value = await getMangas(query.trim())
      searched.value = true
    } catch (err) {
      mangas.value = []
      error.value = err instanceof Error ? err.message : 'No se pudo completar la búsqueda.'
    } finally {
      // PUNT 5: L'estat de càrrega finalitza tant si la cerca va bé com si falla.
      loading.value = false
    }
  }

  function esFavorito(id) {
    return favoritos.value.some((manga) => manga.id === id)
  }

  function agregarFavorito(manga) {
    if (!esFavorito(manga.id)) favoritos.value.push(manga)
  }

  function eliminarFavorito(id) {
    favoritos.value = favoritos.value.filter((manga) => manga.id !== id)
  }

  return {
    mangas,
    favoritos,
    loading,
    error,
    searched,
    showResults,
    buscar,
    esFavorito,
    agregarFavorito,
    eliminarFavorito
  }
})
