<script setup>
import { ref } from 'vue'

const emit = defineEmits(['buscar'])
const query = ref('')

function enviarBusqueda() {
  emit('buscar', query.value)
}
</script>

<template>
  <v-form class="mb-5" @submit.prevent="enviarBusqueda">
    <v-row dense>
      <v-col cols="12" sm="9">
        <v-text-field
          v-model="query"
          label="Nombre del manga"
          variant="outlined"
          density="comfortable"
          hide-details
        />
      </v-col>
      <v-col cols="12" sm="3">
        <v-btn type="submit" color="primary" height="56" block class="text-none">
          Buscar
        </v-btn>
      </v-col>
    </v-row>
  </v-form>
</template>
