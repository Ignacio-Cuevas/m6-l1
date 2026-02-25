<template>

    <header class="py-3">
        <h1 class="text-center">{{ titulo }}</h1>
    </header>

    <main class="container">
        <section>
            <p>Contador: {{ contador }}</p>
            <button class="btn btn-primary" @click="aumentar">Aumentar</button>
        </section>
        <hr>
        <section class="py-y">
            <p>
                Nombre: <input type="text" placeholder="tu nombre..." v-model="nombre">
            </p>
            <p>
                Apellido: <input type="text" placeholder="tu apellido..." v-model="apellido">
            </p>

            <p>Nombre completo: {{ nombreCompleto }}</p>
        </section>

        <section>
            <h2 class="text-center">Binding de estilos y clases</h2>

            <ul>
                <li v-for="tarea in tareas" :key="tarea.id" class="mb-3">
                    <span :class="{ 'text-decoration-line-through': tarea.estado }">Tarea: {{ tarea.titulo }}</span>
                    <span v-if="tarea.estado" class="text-success"> Finalizada</span>
                    <span v-else class="text-danger"> Pendiente</span>
                    <button class="btn btn-primary mx-2" @click="tarea.estado = !tarea.estado">Cambiar estado</button>
                </li>
            </ul>

        </section>
    </main>

</template>


<script setup>
import { ref, computed } from 'vue';

//**************ESTADOS LOCALES****************
//ESTADO REACTIVO
const titulo = ref("Página principal.")

const contador = ref(0);

const nombre = ref("");
const apellido = ref("");

const tareas = ref([
    { id: 1, titulo: "Tarea 1", estado: false },
    { id: 2, titulo: "Tarea 2", estado: false },
    { id: 3, titulo: "Tarea 3", estado: false },
]);


//**************FUNCIONES LOCALES****************

const aumentar = () => {
    contador.value++;
}

//**************PROPIEDADES COMPUTADAS****************

const nombreCompleto = computed(() => {
    let nombreApellido = `${nombre.value} ${apellido.value}`;
    nombreApellido = nombreApellido.toUpperCase();
    return nombreApellido;
});


</script>

<style scoped></style>