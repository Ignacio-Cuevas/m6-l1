<template>

    <div class="card-usuario">
        <p>Nombre: {{ nombre }}</p>
        <p>Apellido: {{ apellido }}</p>
    </div>

</template>


<script setup>
import { defineProps } from 'vue';

defineProps(["nombre", "apellido"]);

</script>


<style scoped>
.card-usuario {
    width: 260px;
    padding: 1.75rem;
    border-radius: 20px;
    border: 1px solid rgba(0, 0, 0, 0.06);
    background: #ffffff;
    box-shadow: 0 8px 32px rgba(15, 23, 42, 0.08);

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text",
        "Segoe UI", sans-serif;
    color: #0f172a;
    transition: all 0.2s ease;
}

.card-usuario:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 48px rgba(15, 23, 42, 0.15);
}

.card-usuario .nombre-completo {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0;
    text-align: center;
    line-height: 1.3;
}
</style>