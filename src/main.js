import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './axios'
import store from './vuex'
//import Vue3Progress from "vue3-progress";



createApp(App).use(router).use(store).mount('#app')




