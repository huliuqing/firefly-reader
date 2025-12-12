import { createApp } from 'vue'
import App from './App.vue'
import storage from './utils/storage.js'
import hoverFocusGuide from './utils/hoverFocusGuide.js'

// 创建Vue应用实例
const app = createApp(App)

// 挂载应用
app.mount('#app')

// 从本地存储加载设置
const settings = storage.getSettings()

// 初始化hoverFocusGuide
hoverFocusGuide.init()

// 应用设置
if (settings) {
  // 可以在这里应用设置
  console.log('Loaded settings:', settings)
}