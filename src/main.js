import { createApp } from 'vue'
import App from './App.vue'
import themeManager from './utils/theme.js'
import accessibility from './utils/accessibility.js'

// 创建Vue应用实例
const app = createApp(App)

// 挂载应用
app.mount('#app')

// 应用加载完成后初始化主题和无障碍功能
document.addEventListener('DOMContentLoaded', () => {
  // 初始化主题管理器
  themeManager.loadSettings()
  
  // 检查浏览器是否支持Web Speech API
  if (!accessibility.isSupported()) {
    console.warn('当前浏览器不支持Web Speech API，语音功能可能无法正常使用')
  }
  
  console.log('萤火虫应用已启动')
})