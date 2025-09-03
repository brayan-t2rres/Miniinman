<template>
  <div class="login-container">
    <div class="login-card">
      <!-- Lado Izquierdo (Formulario) -->
      <div class="form-section">
        <h2>Inicio de sesión</h2>

        <form @submit.prevent="handleLogin">
          <input v-model="email" type="text" placeholder="Usuario / Correo" />

          <input v-model="password" type="password" placeholder="Contraseña" />

          <div class="remember">
            <input type="checkbox" v-model="remember" />
            <label>Recordarme</label>
          </div>

          <button type="submit">Iniciar Sesión</button>
        </form>

        <p class="register-text">
          ¿No tienes cuenta aun?
          <router-link to="/register">Registrarme</router-link>
        </p>
      </div>

      <!-- Lado Derecho (Logo) -->
      <div class="logo-section">
        <img src="@/assets/Logoinmansinfondo.png" alt="INMAN Logo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");

const handleLogin = () => {
  if (email.value && password.value) {
    alert("Inicio de sesión exitoso ✅");
    router.push("/incidencias"); // 👉 redirige a incidencias
  } else {
    alert("Por favor ingresa tus credenciales ❌");
  }
};
</script>


<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  /* toda la altura de la pantalla */
  width: 100vw;
  /* todo el ancho de la pantalla */
  background: #f1f3f6;
  overflow: hidden;
}

.login-card {
  display: flex;
  width: 100%;
  max-width: 1100px;
  height: 100%;
  background: #fff;
  border-radius: 0px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

/* Sección formulario */
.form-section {
  flex: 1;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #f9f9f9;
}

.form-section h2 {
  font-size: 28px;
  font-weight: bold;
  color: #222;
  text-align: center;
  margin-bottom: 30px;
}

/* Inputs */
form input[type="text"],
form input[type="password"] {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 20px;
  border: 1px solid #dcdcdc;
  border-radius: 10px;
  background: #fff;
  font-size: 16px;
  outline: none;
  transition: all 0.3s;
}

form input:focus {
  border: 1px solid #3b82f6;
  box-shadow: 0 0 6px rgba(59, 130, 246, 0.3);
}

/* Checkbox */
.remember {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 25px;
  font-size: 14px;
  color: #555;
}

/* Botón */
form button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(to right, #00c6ff, #0072ff);
  border: none;
  border-radius: 10px;
  color: white;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

form button:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

/* Texto registro */
.register-text {
  text-align: center;
  margin-top: 20px;
  font-size: 15px;
  color: #555;
}

.register-text a {
  color: #0072ff;
  font-weight: 600;
  text-decoration: none;
}

.register-text a:hover {
  text-decoration: underline;
}

/* Logo */
.logo-section {
  flex: 1;
  background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
}

.logo-section img {
  max-width: 320px;
}
</style>
