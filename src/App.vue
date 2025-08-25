<template>
  <div id="app">
    <!-- 顶部导航栏 -->
    <header class="bg-darker/80 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 transition-tech">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shadow-glow-sm">
            <i class="fa fa-bolt text-xl" aria-hidden="true"></i>
          </div>
          <h1 class="text-xl font-bold text-primary text-shadow">萤火虫</h1>
        </div>

        <nav class="hidden md:flex items-center space-x-6">
          <a href="#upload" class="text-gray-300 hover:text-primary transition-tech focus-visible-outline px-2 py-1 rounded" aria-label="文档上传" @click="smoothScrollTo('upload')">
            <i class="fa fa-upload mr-1" aria-hidden="true"></i>上传
          </a>
          <a href="#reader" class="text-gray-300 hover:text-primary transition-tech focus-visible-outline px-2 py-1 rounded" aria-label="文档阅读" @click="smoothScrollTo('reader')">
            <i class="fa fa-book mr-1" aria-hidden="true"></i>阅读
          </a>
          <a href="#settings" class="text-gray-300 hover:text-primary transition-tech focus-visible-outline px-2 py-1 rounded" aria-label="设置" @click="smoothScrollTo('settings')">
            <i class="fa fa-cog mr-1" aria-hidden="true"></i>设置
          </a>
          <a href="#help" class="text-gray-300 hover:text-primary transition-tech focus-visible-outline px-2 py-1 rounded" aria-label="帮助与反馈" @click="smoothScrollTo('help')">
            <i class="fa fa-question-circle mr-1" aria-hidden="true"></i>帮助
          </a>
        </nav>

        <div class="flex items-center space-x-3">
          <button 
            id="contrast-toggle" 
            class="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-tech focus-visible-outline"
            aria-label="切换高对比度模式"
            @click="toggleContrastMode"
          >
            <i class="fa fa-adjust text-primary" aria-hidden="true"></i>
          </button>
          <button 
            id="voice-guide-toggle" 
            class="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-tech focus-visible-outline"
            aria-label="切换语音引导"
            @click="toggleVoiceGuide"
          >
            <i class="fa fa-volume-up text-primary" aria-hidden="true"></i>
          </button>
          <button 
            id="night-mode-toggle" 
            class="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-tech focus-visible-outline"
            aria-label="切换夜间模式"
            @click="toggleNightMode"
          >
            <i class="fa fa-moon-o text-primary" aria-hidden="true"></i>
          </button>
          <button 
            class="md:hidden p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-tech focus-visible-outline"
            aria-label="打开菜单"
          >
            <i class="fa fa-bars text-primary" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <!-- 英雄区域 -->
      <section class="mb-12 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-[clamp(1.8rem,4vw,2.8rem)] font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">智能语音，触手可及</h2>
          <p class="text-gray-300 text-lg mb-8">专为视障人士打造的智能文档阅读系统，让信息获取无障碍</p>
          <a href="#upload" class="inline-block bg-primary hover:bg-secondary text-white font-medium px-6 py-3 rounded-lg shadow-glow transition-tech focus-visible-outline" @click="smoothScrollTo('upload')">
            <i class="fa fa-upload mr-2" aria-hidden="true"></i>上传文档
          </a>
        </div>
      </section>

      <!-- 文档上传模块 -->
      <DocumentUploader @read-document="readDocument" ref="uploader" :clear-trigger="clearDocumentsTrigger" />

      <!-- 文档阅读模块 -->
      <DocumentReader :document="currentDocument" :settings="settings" ref="reader" />

      <!-- 设置模块 -->
      <Settings @settings-saved="onSettingsSaved" @documents-cleared="onDocumentsCleared" ref="settings" />

      <!-- 帮助与反馈模块 -->
      <HelpAndFeedback ref="help" />
    </main>

    <footer class="border-t border-primary/20 py-6 mt-12">
      <div class="container mx-auto px-4 text-center text-gray-400 text-sm">
        <p>萤火虫 - 让声音更有温度 © 2023</p>
      </div>
    </footer>
  </div>
</template>

<script>
import DocumentUploader from './components/DocumentUploader.vue';
import DocumentReader from './components/DocumentReader.vue';
import Settings from './components/Settings.vue';
import HelpAndFeedback from './components/HelpAndFeedback.vue';
import themeManager from './utils/theme.js';
import accessibility from './utils/accessibility.js';
import storage from './utils/storage.js';
import userExperience from './utils/userExperience.js';

export default {
  name: 'App',
  components: {
    DocumentUploader,
    DocumentReader,
    Settings,
    HelpAndFeedback
  },
  data() {
    return {
      currentDocument: null,
      highContrastMode: false,
      voiceGuideEnabled: true,
      nightMode: false,
      clearDocumentsTrigger: false,
      settings: storage.getSettings() || {
        selectedVoice: 'default',
        defaultSpeed: 1.0,
        speechOptimizationLevel: 1,
        autoPlayNext: true,
        highContrastMode: false,
        nightMode: false,
        voiceGuide: true,
        performanceMode: 'balanced'
      }
    }
  },
  methods: {
    toggleContrastMode() {
      this.highContrastMode = !this.highContrastMode;
      themeManager.toggleHighContrastMode(this.highContrastMode);
      
      // 语音提示
      if (accessibility.isSupported()) {
        accessibility.speak(`高对比度模式已${this.highContrastMode ? '启用' : '禁用'}`);
      }
      
      // 显示提示
      userExperience.showToast(`高对比度模式已${this.highContrastMode ? '启用' : '禁用'}`, 'info');
    },
    toggleVoiceGuide() {
      this.voiceGuideEnabled = !this.voiceGuideEnabled;
      accessibility.setVoiceGuide(this.voiceGuideEnabled);
      
      // 语音提示
      if (accessibility.isSupported()) {
        accessibility.speak(`语音引导已${this.voiceGuideEnabled ? '启用' : '禁用'}`);
      }
      
      // 显示提示
      userExperience.showToast(`语音引导已${this.voiceGuideEnabled ? '启用' : '禁用'}`, 'info');
    },
    toggleNightMode() {
      this.nightMode = !this.nightMode;
      userExperience.toggleNightMode(this.nightMode);
      
      // 语音提示
      if (accessibility.isSupported()) {
        accessibility.speak(`夜间模式已${this.nightMode ? '启用' : '禁用'}`);
      }
      
      // 显示提示
      userExperience.showToast(`夜间模式已${this.nightMode ? '启用' : '禁用'}`, 'info');
    },
    readDocument(file) {
      // 处理阅读文档事件
      this.currentDocument = file;
      console.log('准备阅读文档:', file.name);
      
      // 语音提示
      if (accessibility.isSupported()) {
        accessibility.speak(`准备阅读文档: ${file.name}`);
      }
      
      // 平滑滚动到阅读器
      this.$nextTick(() => {
        const readerElement = document.getElementById('reader');
        if (readerElement) {
          readerElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },
    onSettingsSaved(settings) {
      // 处理设置保存事件
      console.log('设置已保存:', settings);
      
      // 更新应用设置
      this.settings = { ...this.settings, ...settings };
      
      // 应用高对比度设置
      if (settings.highContrastMode !== undefined) {
        this.highContrastMode = settings.highContrastMode;
        themeManager.toggleHighContrastMode(settings.highContrastMode);
      }
      
      // 应用语音引导设置
      if (settings.voiceGuide !== undefined) {
        this.voiceGuideEnabled = settings.voiceGuide;
        accessibility.setVoiceGuide(settings.voiceGuide);
      }
    },
    onDocumentsCleared() {
      // 处理文档记录清除事件
      console.log('文档记录已清除');
      
      // 语音提示
      if (accessibility.isSupported()) {
        accessibility.speak('文档记录已清除');
      }
      
      // 显示提示
      userExperience.showToast('文档记录已清除', 'success');
      
      // 重置当前文档
      this.currentDocument = null;
    },
    smoothScrollTo(elementId) {
      userExperience.smoothScrollTo(elementId);
    }
  },
  mounted() {
    // 添加全局键盘事件监听
    document.addEventListener('keydown', (e) => {
      // Ctrl+H 切换高对比度模式
      if (e.ctrlKey && e.key === 'h') {
        e.preventDefault();
        this.toggleContrastMode();
      }
      // Ctrl+G 切换语音引导
      else if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        this.toggleVoiceGuide();
      }
      // Ctrl+N 切换夜间模式
      else if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        this.toggleNightMode();
      }
    });
    
    // 初始化主题
    themeManager.loadSettings();
    
    console.log('萤火虫应用已加载');
    
    // 页面加载完成语音提示
    if (accessibility.isSupported()) {
      accessibility.speak('萤火虫应用已加载完成，欢迎使用');
    }
  }
}
</script>

<style>
/* 高对比度模式样式 */
body.high-contrast {
  filter: contrast(1.2) saturate(1.2);
}

body.default-contrast {
  filter: none;
}

/* 夜间模式样式 */
body.night-mode {
  --color-background: #000000;
  --color-foreground: #E0E0E0;
  background-color: var(--color-background);
  color: var(--color-foreground);
}

.text-shadow {
  text-shadow: 0 0 8px rgba(114, 114, 170, 0.5);
}

.border-glow {
  box-shadow: 0 0 5px rgba(114, 114, 170, 0.7);
}

.bg-grid {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(114, 114, 170, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(114, 114, 170, 0.05) 1px, transparent 1px);
}

.focus-visible-outline {
  @apply focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark;
}

.transition-tech {
  @apply transition-all duration-300 ease-in-out;
}

.shadow-glow {
  box-shadow: 0 0 10px rgba(114, 114, 170, 0.5), 0 0 20px rgba(114, 114, 170, 0.2);
}

.shadow-glow-sm {
  box-shadow: 0 0 5px rgba(114, 114, 170, 0.5);
}

/* 屏幕阅读器专用样式 */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Toast提示样式 */
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px 20px;
  border-radius: 8px;
  color: white;
  z-index: 9999;
  opacity: 0;
  transform: translateY(-20px);
  transition: opacity 0.3s, transform 0.3s;
  max-width: 300px;
  word-wrap: break-word;
}

.toast-info {
  background-color: #7272AA;
}

.toast-success {
  background-color: #10B981;
}

.toast-warning {
  background-color: #F59E0B;
}

.toast-error {
  background-color: #EF4444;
}
</style>