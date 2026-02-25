<template>
    <div class="card mx-auto">
        <img :src="producto.imagen" class="card-img-top" :alt="producto.alt">
        <div class="card-body">
            <h5 class="card-title">{{ producto.nombre }}</h5>
            <a href="#" class="btn btn-primary">Ver más</a>
        </div>
    </div>


</template>


<script setup>

import { defineProps } from 'vue';

defineProps(["producto"]);

</script>


<style scoped></style>