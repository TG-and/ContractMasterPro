import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import themes from './themes'
import permission from './directives/permission'

// Vue Flow 样式
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'

// Epic Designer 样式
import 'epic-designer/dist/style.css'
import { setupElementPlus } from '@epic-designer/element-plus'
setupElementPlus()

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(themes)

// 注册权限指令
app.directive('permission', permission)

app.mount('#app')
