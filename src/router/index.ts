import { createRouter, createWebHistory } from "vue-router";
import Register from "../pages/Register.vue";
import Login from "../pages/Login.vue";
import KanbanBoard from "../pages/KanbanBoard.vue"; // ← เพิ่มตรงนี้

const routes = [
  { path: "/", redirect: "/register" },
  { path: "/register", component: Register },
  { path: "/login", component: Login },
  { path: "/kanban", component: KanbanBoard }, // ← เพิ่มตรงนี้
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;