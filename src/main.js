import { createApp } from 'vue';
import App from './App.vue';

// 创建Vue应用实例
const app = createApp(App);

// 挂载应用到DOM
app.mount('#app');

// 添加全局键盘事件处理
document.addEventListener('DOMContentLoaded', () => {
  console.log('萤火虫应用已加载');
});