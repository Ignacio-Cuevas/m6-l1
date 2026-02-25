<template>
    <header>
        <h1 class="text-center">Galería de productos</h1>
    </header>

    <main class="container">

        <section>
            <div class="row justify-content-between g-3">
                <div class="col-12 col-md-4 col-lg-3" v-for="producto in productos" :key="producto.id">
                    <TarjetaProductoComp :producto />
                </div>
            </div>
        </section>

    </main>

</template>

<script setup>

import { ref } from 'vue';
import TarjetaProductoComp from '@/components/TarjetaProductoComp.vue';

const productos = ref([
    { id: 1, nombre: "Producto 1", imagen: "https://picsum.photos/id/1000/300/200", alt: "foto 1" },
    { id: 2, nombre: "Producto 2", imagen: "https://picsum.photos/id/1001/300/200", alt: "foto 2" },
    { id: 3, nombre: "Producto 3", imagen: "https://picsum.photos/id/1002/300/200", alt: "foto 3" },
    { id: 4, nombre: "Producto 4", imagen: "https://picsum.photos/id/1003/300/200", alt: "foto 4" },
])

</script>


<style scoped></style>