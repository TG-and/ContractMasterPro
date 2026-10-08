// 主题加载插件 - Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

export default {
  // Vue插件安装方法
  install(app) {
    // 加载 Element Plus（提供 ElMessage 等全局组件）
    app.use(ElementPlus)
  }
}
