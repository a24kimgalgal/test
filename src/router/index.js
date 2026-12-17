import { createRouter, createWebHistory } from 'vue-router'
import paginaInicial from '@/views/paginaInicial.vue'
import paginaBuscar from '@/views/paginaBuscar.vue'
import paginaFavoritos from '@/views/paginaFavoritos.vue'

// PUNT 1: Cada ruta associa una URL amb una vista diferent.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: paginaInicial },
    { path: '/buscar', name: 'buscar', component: paginaBuscar },
    { path: '/favoritos', name: 'favoritos', component: paginaFavoritos }
  ]
})

export default router
