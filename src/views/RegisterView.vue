<template>
  <div class="register-container">
    <div class="register-card">
      <!-- Lado Izquierdo (Logo y nombre) -->
      <div class="register-left">
        <h1 class="logo-text">INMAN</h1>
        <img src="@/assets/Logoinmansinfondo.png" alt="INMAN Logo" />
      </div>

      <!-- Lado Derecho (Formulario) -->
      <div class="register-right">
        <h2 class="title">Registrarme</h2>

        <form @submit.prevent="handleRegister">
          <input v-model="name" type="text" placeholder="Nombre Completo" />
          <input v-model="email" type="email" placeholder="Correo" />
          <input v-model="password" type="password" placeholder="Contraseña" />
          <input v-model="cedula" type="text" placeholder="N. Cédula" />

          <select v-model="role">
            <option disabled value="">Selecciona un ROL</option>
            <option value="admin">Administrador</option>
            <option value="tecnico">Técnico</option>
            <option value="usuario">Usuario</option>
          </select>

          <button type="submit">Registrarme</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const cedula = ref("");
const role = ref("");

const handleRegister = () => {
  console.log({
    name: name.value,
    email: email.value,
    password: password.value,
    cedula: cedula.value,
    role: role.value,
  });

  alert("Registro exitoso 🚀");
  router.push("/login"); // 👉 redirige al login
};
</script>

<style scoped>
/* Contenedor principal pantalla completa */
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: #f1f3f6;
}

/* Card con 2 columnas */
.register-card {
  display: flex;
  width: 100%;
  max-width: 1200px;
  height: 100%;
  background: white;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  border-radius: 0;
  overflow: hidden;
}

/* Lado izquierdo */
.register-left {
  flex: 1;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo-text {
  font-size: 28px;
  font-weight: bold;
  color: #0072ff;
  margin-bottom: 20px;
}

.register-left img {
  width: 250px;
}

/* Lado derecho (formulario) */
.register-right {
  flex: 1;
  padding: 60px;
  background: #f9fafc;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
}

/* Inputs */
form input,
form select {
  width: 100%;
  margin-bottom: 15px;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #eef3fc;
  font-size: 16px;
}

/* Botón */
form button {
  width: 100%;
  background: linear-gradient(90deg, #00c6ff, #0072ff);
  color: white;
  padding: 14px;
  border: none;
  border-radius: 8px;
  margin-top: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: 0.3s;
}

form button:hover {
  opacity: 0.9;
}
</style>
