import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    name: "home",
    component: () => import("../views/Home.vue"),
  },
  {
    path: "/articles",
    name: "articles",
    component: () => import("../views/Articles.vue"),
  },
  {
    path: "/article-create",
    name: "articleCreate",
    component: () => import("../views/ArticleCreate.vue"),
  },
  {
    path: "/resume",
    name: "resume",
    component: () => import("../views/Resume.vue"),
  },
  {
    path: "/project",
    name: "project",
    component: () => import("../views/Project.vue"),
  },
  {
    path: "/skills",
    name: "skills",
    component: () => import("../views/Skills.vue"),
  },
  {
    path: "/article-detail",
    name: "articleDetail",
    component: () => import("../views/ArticleDetail.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
