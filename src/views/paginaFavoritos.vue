<script setup>
import { useMangasStore } from '@/stores/mangas'
import cmpFitxaManga from '@/components/cmpFitxaManga.vue'

const store = useMangasStore()

function eliminarFavorito(id) {
  store.eliminarFavorito(id)
}
</script>

<template>
  <section>
    <h1 class="text-h5 font-weight-medium mb-4">Mangas favoritos</h1>
    <v-alert v-if="store.favoritos.length === 0" type="info" variant="outlined">
      Todavía no tienes mangas favoritos.
    </v-alert>
    <v-row v-else dense>
      <v-col
        v-for="manga in store.favoritos"
        :key="manga.id"
        cols="12"
        sm="6"
        md="6"
      >
        <cmpFitxaManga
          :manga="manga"
          favorito
          @eliminarFavorito="eliminarFavorito"
        />
      </v-col>
    </v-row>
  </section>
</template>
