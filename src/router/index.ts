import { createRouter, createWebHistory } from "vue-router"
import LoginView from "../views/LoginView.vue"
import RegisterView from "../views/RegisterView.vue"
import IncidenciasView from "../views/IncidenciasView.vue"
import HomeView from "../views/HomeView.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/login", // página inicial será login
    },
    {
      path: "/login",
      name: "Login",
      component: LoginView,
    },
    {
      path: "/register",
      name: "Register",
      component: RegisterView,
    },
     {
      path: "/incidencias",
      name: "Incidencias",
      component: IncidenciasView,
    },
    
    {
      path: "/home",
      name: "Home",
      component: HomeView,
    },
  ],
})

export default router



