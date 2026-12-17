<script setup>
import { ref } from 'vue'

const emit = defineEmits(['buscar'])

// PUNT 2: variable reactiva creada amb Composition API (ref).
const query = ref('')

// PUNT 3: Cada enviament del formulari llança un esdeveniment al component pare.
function enviarBusqueda() {
  emit('buscar', query.value)
}
</script>

<template>
  <!-- PUNT 2: v-model enllaça el camp amb query i @submit captura l'enviament. -->
  <v-card class="mb-8 pa-4" elevation="1" rounded="lg">
    <v-form @submit.prevent="enviarBusqueda">
      <p class="text-caption text-medium-emphasis mb-2"><slot></slot></p>
      <div class="d-flex align-center ga-3 search-controls">
      <v-text-field
        v-model="query"
        label="Nombre del manga"
        variant="outlined"
        density="comfortable"
        hide-details
        prepend-inner-icon="mdi-magnify"
      />
        <v-btn type="submit" color="primary" height="48" rounded="lg" class="text-none search-button">
          Buscar
        </v-btn>
      </div>
    </v-form>
  </v-card>
</template>
