// src/main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router/router';  // make sure src/router.js exists
import './style.css';           // optional global styles

const app = createApp(App);

// Use Vue Router
app.use(router);

// Mount the app
app.mount('#app');
