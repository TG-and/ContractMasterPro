// 主题加载插件 - 动态加载Element Plus或Ant Design Vue
import { create } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

export default {
  // Vue插件安装方法
  install(app) {
    // 创建Pinia实例
    const pinia = create()
    app.use(pinia)

    // 从localStorage获取保存的主题设置
    const savedTheme = localStorage.getItem('theme') || 'element-plus'

    // 根据主题设置加载对应的UI库
    if (savedTheme === 'element-plus') {
      app.use(ElementPlus)
    } else {
      app.use(Antd)
    }
  }
}
