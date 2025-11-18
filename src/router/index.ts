import { createRouter, createWebHistory } from "vue-router";
import AnexosView from "@/views/AnexosView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/anexos" },
    { path: "/anexos", name: "anexos", component: AnexosView },
  ],
});

export default router;
