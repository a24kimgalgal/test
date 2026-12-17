<script setup>
import { useMangasStore } from '@/stores/mangas'

const props = defineProps(['manga'])
const emit = defineEmits(['agregarFavorito', 'eliminarFavorito'])
const store = useMangasStore()
</script>

<template>
  <v-card class="manga-card h-100" elevation="2" rounded="lg">
    <v-img
      v-if="manga.image"
      :src="manga.image"
      :alt="`Portada de ${manga.title}`"
      height="280"
      cover
      class="manga-cover"
    >
      <template #placeholder>
        <v-skeleton-loader type="image" />
      </template>
    </v-img>
    <v-sheet v-else height="280" class="d-flex align-center justify-center bg-grey-lighten-4">
      <v-icon icon="mdi-book-open-page-variant" size="64" color="grey-lighten-1" />
    </v-sheet>

    <v-card-text class="d-flex flex-column">
      <v-card-title class="pa-0 text-wrap manga-title">{{ manga.title }}</v-card-title>
      <v-chip size="small" color="amber-darken-2" variant="tonal" class="mt-3 mb-3 align-self-start">
        <v-icon start icon="mdi-star" />
        {{ manga.score }}
      </v-chip>
      <p class="text-body-2 text-medium-emphasis manga-synopsis">
        {{ manga.synopsis || 'Sin sinopsis disponible.' }}
      </p>

      <!-- PUNT 3: Els botons emeten esdeveniments que escolta la vista pare. -->
      <div class="mt-auto pt-4">
        <v-btn
          v-if="!store.esFavorito(manga.id)"
          color="primary"
          prepend-icon="mdi-heart-outline"
          block
          rounded="lg"
          class="text-none"
          @click="emit('agregarFavorito', manga)"
        >
          Agregar a favoritos
        </v-btn>
        <v-btn
          v-else
          color="error"
          prepend-icon="mdi-heart-off"
          block
          rounded="lg"
          variant="tonal"
          class="text-none"
          @click="emit('eliminarFavorito', manga.id)"
        >
          Eliminar de favoritos
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>
