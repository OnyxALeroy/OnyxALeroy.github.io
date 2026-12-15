import { createApp } from 'vue'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import router from './router'
import { vReveal } from './composables/useReveal'

createApp(App).use(router).directive('reveal', vReveal).mount('#app')
