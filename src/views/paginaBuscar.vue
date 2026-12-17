<script setup>
import { ref } from 'vue'
import { useMangasStore } from '@/stores/mangas'
import cmpFiltre from '@/components/cmpFiltre.vue'
import cmpFitxaManga from '@/components/cmpFitxaManga.vue'

const store = useMangasStore()
const mostrarGif = ref(true)

function buscar(query) {
  mostrarGif.value = true
  store.buscar(query)
}

function alternarResultados() {
  store.showResults = !store.showResults
}

function alternarGif() {
  mostrarGif.value = !mostrarGif.value
}
</script>

<template>
  <section>
    <h1 class="text-h5 font-weight-medium mb-1">Buscar mangas</h1>
    <p class="text-body-2 text-medium-emphasis mb-5">Busca títulos en el catálogo de Kitsu.</p>

    <cmpFiltre @buscar="buscar" />

    <v-alert v-if="store.error" type="error" variant="outlined" class="mb-4">
      {{ store.error }}
    </v-alert>

    <!-- PUNT 5: Se puede ocultar o volver a mostrar el GIF mientras se busca. -->
    <div v-if="store.loading" class="d-flex align-center ga-3 mb-4">
      <div class="d-flex align-center ga-3" role="status" aria-live="polite">
        <img v-if="mostrarGif" src="/loading.gif" alt="Cargando" width="48" height="48" /> <!-- Alternativa: <v-progress-circular indeterminate color="primary" size="24" width="2" />-->
        <span>Buscando mangas...</span>
      </div>
      <v-btn variant="text" size="small" class="text-none" @click="alternarGif">
        {{ mostrarGif ? 'Ocultar GIF' : 'Mostrar GIF' }}
      </v-btn>
    </div>

    <div v-if="store.searched" class="mb-4">
      <v-btn
        variant="outlined"
        class="text-none"
        @click="alternarResultados"
      >
        {{ store.showResults ? 'Ocultar resultados' : 'Mostrar resultados' }}
      </v-btn>
    </div>

    <section v-if="store.showResults" aria-live="polite">
      <v-alert v-if="store.mangas.length === 0" type="info" variant="outlined">
        No se encontraron mangas con ese nombre.
      </v-alert>
      <v-row v-else dense>
        <v-col
          v-for="manga in store.mangas"
          :key="manga.id"
          cols="12"
          sm="6"
          md="6"
        >
          <cmpFitxaManga
            :manga="manga"
            :favorito="store.esFavorito(manga.id)"
            @agregarFavorito="store.agregarFavorito"
            @eliminarFavorito="store.eliminarFavorito"
          />
        </v-col>
      </v-row>
    </section>
  </section>
</template>
