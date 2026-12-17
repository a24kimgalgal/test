<script setup>
import { useMangasStore } from '@/stores/mangas'
import cmpFiltre from '@/components/cmpFiltre.vue'
import cmpFitxaManga from '@/components/cmpFitxaManga.vue'

const store = useMangasStore()

function buscar(query) {
  store.buscar(query)
}
</script>

<template>
  <section>
    <h1 class="text-h4 font-weight-bold mb-2">Buscar mangas</h1>
    <p class="text-body-1 text-medium-emphasis mb-6">Encuentra títulos y consulta su información.</p>

    <cmpFiltre @buscar="buscar">Filtro de manga</cmpFiltre>

    <v-alert v-if="store.error" type="error" variant="tonal" class="mb-4">
      {{ store.error }}
    </v-alert>

    <!-- PUNT 5: GIF que mostra l'estat de càrrega de manera visible. -->
    <div v-if="store.loading" class="d-flex align-center ga-3 mb-4">
      <v-img src="/loading.gif" alt="Cargando" width="48" height="48" />
      Buscando mangas...
    </div>

    <!-- PUNT 6: El resultat final només es mostra quan l'usuari activa el botó. -->
    <div v-if="store.searched" class="mb-4">
      <v-btn
        color="secondary"
        :prepend-icon="store.showResults ? 'mdi-eye-off' : 'mdi-eye'"
        @click="store.showResults = !store.showResults"
      >
        {{ store.showResults ? 'Ocultar resultados' : 'Mostrar resultados' }}
      </v-btn>
    </div>

    <section v-if="store.showResults">
      <v-alert v-if="store.mangas.length === 0" type="info" variant="tonal">
        No se encontraron mangas con ese nombre.
      </v-alert>
      <v-row v-else>
        <v-col
          v-for="manga in store.mangas"
          :key="manga.id"
          cols="12"
          sm="6"
          md="4"
        >
          <cmpFitxaManga
            :manga="manga"
            @agregarFavorito="store.agregarFavorito"
            @eliminarFavorito="store.eliminarFavorito"
          />
        </v-col>
      </v-row>
    </section>
  </section>
</template>
