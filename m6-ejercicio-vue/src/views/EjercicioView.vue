<template>
    <header class="py-3">
        <h1 class="text-center">Prototipo Front Tech</h1>
    </header>

    <main class="container">

        <section class="glass-section">
            <h2 class="text-center text-white mb-4">Ejemplo contador dinámico</h2>
            <EjercicioView :contador @disminuir="disminuirContador" @aumentar="aumentarContador"
                @reset="resetContador" />
        </section>

        <section class="form-section">
            <h2 class="form-section__title">Deja tus datos</h2>
            <p class="form-section__subtitle">Completa los campos para ver tu tarjeta</p>

            <div class="form-section__fields">
                <div class="form-group">
                    <label class="form-group__label" for="nombre">Nombre</label>
                    <input id="nombre" class="form-group__input" type="text" placeholder="Ej: Juan" v-model="nombre" />
                </div>
                <div class="form-group">
                    <label class="form-group__label" for="apellido">Apellido</label>
                    <input id="apellido" class="form-group__input" type="text" placeholder="Ej: Pérez"
                        v-model="apellido" />
                </div>
            </div>

            <transition name="fade-up">
                <div class="form-section__result" v-if="nombre && apellido">
                    <TarjetaUsuario :nombre :apellido />
                </div>
            </transition>
        </section>

    </main>


</template>

<script setup>
import EjercicioView from '@/components/ContadorComp.vue';
import TarjetaUsuario from '@/components/TarjetaUsuario.vue';
import { ref } from 'vue';

//ESTADOS
const contador = ref(0);
const nombre = ref("");
const apellido = ref("");


//EVENTOS PERSONALIZADOS

const disminuirContador = () => {
    if (contador.value > 0) {
        contador.value--;
    }

};

const aumentarContador = () => {
    contador.value++;
};

const resetContador = () => {
    contador.value = 0;
};

</script>


<style scoped>
.glass-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 24px;
    padding: 3rem 2rem;
    margin-bottom: 2rem;
    position: relative;
    overflow: hidden;
}

.glass-section::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
    animation: shimmer 8s ease-in-out infinite;
}

@keyframes shimmer {

    0%,
    100% {
        transform: translate(0, 0);
    }

    50% {
        transform: translate(10%, 10%);
    }
}

/* ---- Form Section ---- */
.form-section {
    background: #ffffff;
    border-radius: 24px;
    padding: 2.5rem 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
    border: 1px solid rgba(0, 0, 0, 0.05);
}

.form-section__title {
    text-align: center;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 0.25rem;
}

.form-section__subtitle {
    text-align: center;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 0.9rem;
    color: #94a3b8;
    margin-bottom: 1.75rem;
}

.form-section__fields {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    max-width: 500px;
    margin: 0 auto 1.5rem;
}

.form-group {
    flex: 1;
    min-width: 200px;
}

.form-group__label {
    display: block;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    color: #64748b;
    margin-bottom: 0.4rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.form-group__input {
    width: 100%;
    padding: 0.7rem 1rem;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    font-family: system-ui, -apple-system, sans-serif;
    color: #0f172a;
    background: #f8fafc;
    outline: none;
    transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
    box-sizing: border-box;
}

.form-group__input::placeholder {
    color: #cbd5e1;
}

.form-group__input:focus {
    border-color: #667eea;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
}

.form-section__result {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
}

/* Transition for card appearance */
.fade-up-enter-active {
    transition: all 0.4s ease;
}

.fade-up-leave-active {
    transition: all 0.25s ease;
}

.fade-up-enter-from {
    opacity: 0;
    transform: translateY(16px);
}

.fade-up-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>