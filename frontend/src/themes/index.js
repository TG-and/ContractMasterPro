// 主题加载插件 - Element Plus + Arco Design
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import ArcoVue from '@arco-design/web-vue'
import '@arco-design/web-vue/dist/arco.css'

// Arco Design 配置
const arcoDesignConfig = {
  colorPrimary: '#135bec',
}

export default {
  // Vue插件安装方法
  install(app) {
    // 加载Element Plus（用于ElMessage等组件）
    app.use(ElementPlus)
    // 加载Arco Design（用于主界面）
    app.use(ArcoVue, arcoDesignConfig)
  }
}
