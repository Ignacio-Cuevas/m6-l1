import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import EjercicioView from '../views/EjercicioView.vue'
import GaleriaView from '../views/GaleriaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/ejercicio',
      name: 'ejercicio',
      component: EjercicioView,
    },
    {
      path: '/galeria',
      name: 'galeria',
      component: GaleriaView,
    },
  ],
})

export default router
