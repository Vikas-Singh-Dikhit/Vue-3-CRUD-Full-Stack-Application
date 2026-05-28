import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "LoginPage",
    component: () => import("./components/auth/LoginPage.vue"),
    meta: { requiresAuth: false },
  },
  {
    path: "/signup",
    name: "SignUpPage",
    component: () => import("./components/auth/SignUpPage.vue"),
    meta: { requiresAuth: false },
  },
  {
    path: "/users",
    name: "UserList",
    component: () => import("./components/user/UserList.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  const isAuthenticated = !!localStorage.getItem("auth_token");
  const requiresAuth = to.meta.requiresAuth;

  if (requiresAuth && !isAuthenticated) {
    next("/login");
  } else if (
    !requiresAuth &&
    isAuthenticated &&
    (to.path === "/login" || to.path === "/signup")
  ) {
    next("/users");
  } else {
    next();
  }
});

export default router;
