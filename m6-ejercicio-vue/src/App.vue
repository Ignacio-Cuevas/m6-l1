<template>

  <nav class="d-flex justify-content-center py-3">
    <RouterLink to="/" class="mx-2">Home</RouterLink>
    <RouterLink to="/ejercicio" class="mx-2">Prototipo Front Tech</RouterLink>
    <RouterLink to="/galeria" class="mx-2">Galería</RouterLink>
  </nav>

  <RouterView />
  
</template>


<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>


<style scoped></style>
