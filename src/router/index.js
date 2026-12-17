import { createRouter, createWebHistory } from 'vue-router'
import paginaBuscar from '@/views/paginaBuscar.vue'
import paginaFavoritos from '@/views/paginaFavoritos.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'buscar', alias: '/buscar', component: paginaBuscar },
    { path: '/favoritos', name: 'favoritos', component: paginaFavoritos }
  ]
})

export default router
