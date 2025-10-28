// src/router/router.js
import { createRouter, createWebHistory } from 'vue-router';
import Landing from '../views/Landing.vue';
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';
import Dashboard from '../views/Dashboard.vue';
import TicketManagement from '../views/TicketManagement.vue';

const routes = [
  { path: '/', name: 'Landing', component: Landing }, // default route
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/tickets', name: 'Tickets', component: TicketManagement },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
