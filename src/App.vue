<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <!-- PUNT 1: Barra de navegació entre les diferents pantalles amb Vue Router. -->
    <v-app-bar color="surface" elevation="1" border>
      <v-app-bar-title class="font-weight-bold text-primary">MangaSimple</v-app-bar-title>
      <template #append>
        <v-btn to="/" variant="text" prepend-icon="mdi-home" class="text-none">Inicio</v-btn>
        <v-btn to="/buscar" variant="text" prepend-icon="mdi-magnify" class="text-none">Buscar</v-btn>
        <v-btn to="/favoritos" variant="text" prepend-icon="mdi-heart" class="text-none">Favoritos</v-btn>
      </template>
    </v-app-bar>

    <v-main>
      <v-container max-width="1100" class="py-8">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
