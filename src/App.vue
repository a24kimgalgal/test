<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <v-app-bar color="surface" border flat>
      <v-app-bar-title class="text-body-1 font-weight-medium">Mangas</v-app-bar-title>
      <template #append>
        <v-btn to="/buscar" variant="text" class="text-none">Buscar</v-btn>
        <v-btn to="/favoritos" variant="text" class="text-none">Favoritos</v-btn>
      </template>
    </v-app-bar>

    <v-main>
      <v-container max-width="960" class="py-6">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
