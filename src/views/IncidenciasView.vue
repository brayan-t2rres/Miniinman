<template>
    <div class="incidencias-full">
        <h2 class="titulo">Ingresar Novedad</h2>

        <form @submit.prevent="registrarIncidencia" class="form-incidencia">
            <div class="fila">
                <label>Periféricos:</label>
                <select v-model="incidencia.periferico">
                    <option value="" disabled>Seleccione</option>
                    <option value="Mouse">Mouse</option>
                    <option value="Teclado">Teclado</option>
                    <option value="Monitor">Monitor</option>
                </select>

                <label>Televisor:</label>
                <select v-model="incidencia.televisor">
                    <option value="" disabled>Seleccione</option>
                    <option value="Samsung">Samsung</option>
                    <option value="LG">LG</option>
                </select>
            </div>

            <div class="fila">
                <label>Cables:</label>
                <select v-model="incidencia.cable">
                    <option value="" disabled>Seleccione</option>
                    <option value="HDMI">HDMI</option>
                    <option value="VGA">VGA</option>
                    <option value="Alimentación">Alimentación</option>
                </select>

                <label>Proyector:</label>
                <select v-model="incidencia.proyector">
                    <option value="" disabled>Seleccione</option>
                    <option value="Epson">Epson</option>
                    <option value="BenQ">BenQ</option>
                </select>
            </div>

            <div class="fila">
                <label>ID:</label>
                <input type="text" v-model="incidencia.id" placeholder="Ingrese ID" />

                <label>Bloque:</label>
                <select v-model="incidencia.bloque">
                    <option value="" disabled>Seleccione</option>
                    <option value="A">Bloque A</option>
                    <option value="B">Bloque B</option>
                    <option value="C">Bloque C</option>
                </select>
            </div>

            <div class="fila">
                <label>Ambiente:</label>
                <select v-model="incidencia.ambiente">
                    <option value="" disabled>Seleccione</option>
                    <option value="101">101</option>
                    <option value="202">202</option>
                    <option value="303">303</option>
                </select>
            </div>

            <div class="fila textarea-fila">
                <label>Descripción:</label>
                <textarea v-model="incidencia.descripcion" placeholder="Escriba la novedad..."></textarea>
            </div>

            <button type="submit" class="btn-registrar">Registrar Incidencia</button>
        </form>

        <div class="lista-incidencias" v-if="incidencias.length > 0">
            <h3>Incidencias Registradas</h3>
            <ul>
                <li v-for="(item, index) in incidencias" :key="index">
                    <strong>{{ item.periferico || 'Sin periférico' }}</strong> -
                    {{ item.descripcion }} (Bloque: {{ item.bloque }}, Ambiente: {{ item.ambiente }})
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const incidencia = ref({
    periferico: "",
    televisor: "",
    cable: "",
    proyector: "",
    id: "",
    bloque: "",
    ambiente: "",
    descripcion: "",
});

const incidencias = ref([]);

const registrarIncidencia = () => {
    if (!incidencia.value.descripcion) {
        alert("Debe escribir una descripción de la incidencia.");
        return;
    }

    incidencias.value.push({ ...incidencia.value });

    incidencia.value = {
        periferico: "",
        televisor: "",
        cable: "",
        proyector: "",
        id: "",
        bloque: "",
        ambiente: "",
        descripcion: "",
    };

    alert("✅ Incidencia registrada con éxito.");
};
</script>

<style scoped>
/* Pantalla completa */
.incidencias-full {
    width: 100vw;
    height: 100vh;
    background: #f8f9fa;
    padding: 40px;
    box-sizing: border-box;
    overflow-y: auto;
}

.titulo {
    text-align: center;
    margin-bottom: 20px;
    font-size: 28px;
    color: #333;
}

/* Formulario en grid */
.form-incidencia {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.fila {
    display: flex;
    flex-direction: column;
}

.textarea-fila {
    grid-column: span 2;
}

label {
    font-weight: bold;
    margin-bottom: 5px;
}

input,
select,
textarea {
    padding: 8px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
}

textarea {
    min-height: 80px;
    resize: none;
}

/* Botón */
.btn-registrar {
    grid-column: span 2;
    background: #007bff;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
}

.btn-registrar:hover {
    background: #0056b3;
}

/* Lista de incidencias */
.lista-incidencias {
    margin-top: 30px;
    grid-column: span 2;
}

.lista-incidencias ul {
    list-style: none;
    padding: 0;
}

.lista-incidencias li {
    background: #e9ecef;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 8px;
}
</style>
