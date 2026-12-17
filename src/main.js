import './assets/main.css'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import App from './App.vue'
import router from './router'

// PUNT 13: S'inicialitza l'aplicació i s'activen els plugins Pinia i Vue Router.
const app = createApp(App)
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#4F46E5',
          secondary: '#64748B',
          surface: '#FFFFFF',
          background: '#F5F7FB'
        }
      }
    }
  }
})
app.use(createPinia())
app.use(router)
app.use(vuetify)
app.mount('#app')
