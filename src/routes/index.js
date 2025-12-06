import { createRouter, createWebHistory } from "vue-router";
import Explorer from "../views/Explorer.vue";

const routes = [
  {
    path: "/",
    name: "Explorer",
    component: Explorer
  },
//   {
//     path: "/:pathMatch(.*)*",
//     name: "NotFound",
//     component: NotFound
//   }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
