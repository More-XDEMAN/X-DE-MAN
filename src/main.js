import './assets/Styles/main.css';

import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';

import { createApp } from 'vue';
import App from './App.vue';
import router from './Router/router';
// it returns the root component instance (Object Proxy), not the App

const root = createApp(App).use(router).mount('#app');
