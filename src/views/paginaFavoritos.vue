<script setup>
import { useMangasStore } from '@/stores/mangas'
import cmpFitxaManga from '@/components/cmpFitxaManga.vue'

const store = useMangasStore()
</script>

<template>
  <section>
    <h1 class="text-h4 font-weight-bold mb-6">Mangas favoritos</h1>
    <v-alert v-if="store.favoritos.length === 0" type="info" variant="tonal">
      Todavía no tienes mangas favoritos.
    </v-alert>
    <v-row v-else>
      <v-col
        v-for="manga in store.favoritos"
        :key="manga.id"
        cols="12"
        sm="6"
        md="4"
      >
        <cmpFitxaManga
          :manga="manga"
          @eliminarFavorito="store.eliminarFavorito"
        />
      </v-col>
    </v-row>
  </section>
</template>
