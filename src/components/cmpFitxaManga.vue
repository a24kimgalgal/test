<script setup>
const props = defineProps({
  manga: {
    type: Object,
    required: true
  },
  favorito: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['agregarFavorito', 'eliminarFavorito'])
</script>

<template>
  <v-card variant="outlined" class="pa-3 h-100">
    <div class="d-flex align-start ga-4">
      <v-img
        v-if="props.manga.image"
        :src="props.manga.image"
        :alt="`Portada de ${props.manga.title}`"
        width="88"
        height="124"
        cover
      />
      <v-sheet
        v-else
        width="88"
        height="124"
        class="d-flex align-center justify-center bg-grey-lighten-4 flex-shrink-0"
      >
        <span class="text-caption text-medium-emphasis text-center">Sin portada</span>
      </v-sheet>

      <div class="flex-grow-1">
        <h2 class="text-subtitle-1 font-weight-medium">{{ props.manga.title }}</h2>
        <p class="text-body-2 text-medium-emphasis mb-2">Puntuación: {{ props.manga.score }}</p>
        <p class="text-body-2 mb-3">{{ props.manga.synopsis || 'Sin sinopsis disponible.' }}</p>
        <v-btn
          v-if="!props.favorito"
          color="primary"
          variant="text"
          size="small"
          class="text-none"
          @click="emit('agregarFavorito', props.manga)"
        >
          Agregar a favoritos
        </v-btn>
        <v-btn
          v-else
          color="error"
          variant="text"
          size="small"
          class="text-none"
          @click="emit('eliminarFavorito', props.manga.id)"
        >
          Eliminar de favoritos
        </v-btn>
      </div>
    </div>
  </v-card>
</template>
