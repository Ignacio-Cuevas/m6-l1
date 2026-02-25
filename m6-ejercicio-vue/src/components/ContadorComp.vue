<template>

    <div class="card-counter">
        <p class="card-counter__value">{{ contador }}</p>

        <div class="d-flex justify-content-center py-3">
            <button class="btn btn-primary mx-1" @click="handlerDisminuir" :disabled="contador==0"> - </button>
            <button class="btn btn-primary mx-1" @click="handlerAumentar"> + </button>
            <button class="btn btn-primary mx-1" @click="handlerReset" :disabled="contador==0"> Reset </button>
        </div>
    </div>

</template>

<script setup>

import { defineProps, defineEmits } from 'vue';



//props del componentes

defineProps(["contador", "color"]);

//emits de eventos custom
const emit = defineEmits(['disminuir', 'aumentar', 'reset']);


//HANDLERS EVMITS

const handlerDisminuir = () => {
    emit("disminuir");
};

const handlerAumentar = () => {
    emit("aumentar");
}

const handlerReset = () => {
    emit("reset");
}

</script>


<style scoped>
.card-counter {
    background: rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 20px;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
    border: 1px solid rgba(255, 255, 255, 0.25);
    min-width: 240px;
    max-width: 400px;
    margin: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #fff;
    padding: 1rem 2rem;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-counter:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px 0 rgba(31, 38, 135, 0.5);
}

.card-counter__value {
    font-size: 72px;
    font-weight: 700;
    margin: 0;
    padding: 2rem 0;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
</style>