<template>
  <section id="settings" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h3 class="text-xl font-bold mb-4 md:mb-0 flex items-center">
          <i class="fa fa-cog text-primary mr-3" aria-hidden="true"></i> 设置
        </h3>

        <div class="flex flex-wrap gap-2">
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="返回上传界面"
            @click="goBack"
            @mouseenter="handleElementHover('返回按钮，点击可返回到上传界面')"
            @focus="handleElementHover('返回按钮，点击可返回到上传界面')"
          >
            <i class="fa fa-arrow-left mr-2" aria-hidden="true"></i>
            <span>返回</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary hover:bg-secondary text-white rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="保存设置"
            @click="saveSettings"
            @mouseenter="handleElementHover('保存设置按钮，点击可保存当前设置')"
            @focus="handleElementHover('保存设置按钮，点击可保存当前设置')"
          >
            <i class="fa fa-save mr-2" aria-hidden="true"></i>
            <span>保存</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-accent hover:bg-accent/80 text-white rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="清除文档记录"
            @click="clearDocuments"
            @mouseenter="handleElementHover('清除文档记录按钮，点击可清除所有文档记录')"
            @focus="handleElementHover('清除文档记录按钮，点击可清除所有文档记录')"
          >
            <i class="fa fa-trash mr-2" aria-hidden="true"></i>
            <span>清除记录</span>
          </button>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- 语音设置 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">语音设置</h4>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium mb-2">语种设置</label>
              <div class="grid grid-cols-3 gap-3">
                <label 
                  v-for="language in languages" 
                  :key="language.value"
                  class="relative cursor-pointer"
                  @mouseenter="handleElementHover(`${language.label}语种选项`)"
                  @focus="handleElementHover(`${language.label}语种选项`)"
                >
                  <input 
                    type="radio" 
                    name="language-type" 
                    :value="language.value" 
                    class="sr-only peer"
                    v-model="selectedLanguage"
                  >
                  <div 
                    class="p-4 border border-primary/20 rounded-lg text-center hover:border-primary/40 transition-tech peer-checked:border-primary peer-checked:bg-primary/10"
                  >
                    <i :class="language.icon" class="text-primary mb-1" aria-hidden="true"></i>
                    <p class="text-sm">{{ language.label }}</p>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <div class="flex justify-between mb-2">
                <label for="default-speed" class="text-sm font-medium">默认语速</label>
                <span id="default-speed-value" class="text-sm font-medium">{{ defaultSpeed }}x</span>
              </div>
              <input 
                type="range" 
                id="default-speed" 
                min="0.7" 
                max="1.3" 
                step="0.1" 
                v-model="defaultSpeed"
                class="w-full accent-primary focus-visible-outline"
                aria-label="调节默认语速"
                @mouseenter="handleElementHover('默认语速调节滑块，可通过拖动调节默认播放语速')"
                @focus="handleElementHover('默认语速调节滑块，可通过拖动调节默认播放语速')"
              >
            </div>
            
            <div>
              <div class="flex justify-between mb-2">
                <label for="speech-optimization" class="text-sm font-medium">语音自然度优化</label>
                <span id="speech-optimization-value" class="text-sm font-medium">{{ speechOptimizationLevel }}</span>
              </div>
              <input 
                type="range" 
                id="speech-optimization" 
                min="0" 
                max="2" 
                step="1" 
                v-model="speechOptimizationLevel"
                class="w-full accent-primary focus-visible-outline"
                aria-label="调节语音自然度优化级别"
                @mouseenter="handleElementHover('语音自然度优化级别调节滑块')"
                @focus="handleElementHover('语音自然度优化级别调节滑块')"
              >
              <div class="flex justify-between text-xs text-gray-400 mt-1">
                <span>基础</span>
                <span>标准</span>
                <span>高级</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 界面设置 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">界面设置</h4>

          <div class="space-y-4">
            <label 
              class="flex items-center justify-between p-3 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5 transition-tech focus-within:border-primary focus-within:bg-primary/10"
              @mouseenter="handleElementHover('自动播放下一段开关，开启后播放完一段会自动播放下一段')"
              @focus="handleElementHover('自动播放下一段开关，开启后播放完一段会自动播放下一段')"
            >
              <div class="flex items-center">
                <i class="fa fa-play-circle-o text-primary mr-3" aria-hidden="true"></i>
                <span>自动播放下一段</span>
              </div>
              <div class="relative w-12 h-6">
                <input 
                  type="checkbox" 
                  class="sr-only peer"
                  v-model="autoPlayNext"
                  aria-label="切换自动播放下一段"
                >
                <div 
                  class="block bg-primary/10 border border-primary/30 rounded-full w-full h-full peer-checked:bg-primary transition-tech"
                ></div>
                <div 
                  class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-tech peer-checked:translate-x-6"
                ></div>
              </div>
            </label>

            <label 
              class="flex items-center justify-between p-3 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5 transition-tech focus-within:border-primary focus-within:bg-primary/10"
              @mouseenter="handleElementHover('高对比度模式开关，开启后界面会使用更高对比度的颜色')"
              @focus="handleElementHover('高对比度模式开关，开启后界面会使用更高对比度的颜色')"
            >
              <div class="flex items-center">
                <i class="fa fa-adjust text-primary mr-3" aria-hidden="true"></i>
                <span>默认使用高对比度模式</span>
              </div>
              <div class="relative w-12 h-6">
                <input 
                  type="checkbox" 
                  class="sr-only peer"
                  v-model="highContrastMode"
                  aria-label="切换高对比度模式"
                >
                <div 
                  class="block bg-primary/10 border border-primary/30 rounded-full w-full h-full peer-checked:bg-primary transition-tech"
                ></div>
                <div 
                  class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-tech peer-checked:translate-x-6"
                ></div>
              </div>
            </label>

            <label 
              class="flex items-center justify-between p-3 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5 transition-tech focus-within:border-primary focus-within:bg-primary/10"
              @mouseenter="handleElementHover('夜间模式开关，开启后界面会使用深色主题')"
              @focus="handleElementHover('夜间模式开关，开启后界面会使用深色主题')"
            >
              <div class="flex items-center">
                <i class="fa fa-moon-o text-primary mr-3" aria-hidden="true"></i>
                <span>启用夜间模式</span>
              </div>
              <div class="relative w-12 h-6">
                <input 
                  type="checkbox" 
                  class="sr-only peer"
                  v-model="nightMode"
                  aria-label="切换夜间模式"
                >
                <div 
                  class="block bg-primary/10 border border-primary/30 rounded-full w-full h-full peer-checked:bg-primary transition-tech"
                ></div>
                <div 
                  class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-tech peer-checked:translate-x-6"
                ></div>
              </div>
            </label>

            <label 
              class="flex items-center justify-between p-3 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5 transition-tech focus-within:border-primary focus-within:bg-primary/10"
              @mouseenter="handleElementHover('语音引导开关，开启后可通过语音提示了解界面操作')"
              @focus="handleElementHover('语音引导开关，开启后可通过语音提示了解界面操作')"
            >
              <div class="flex items-center">
                <i class="fa fa-volume-up text-primary mr-3" aria-hidden="true"></i>
                <span>启用语音引导</span>
              </div>
              <div class="relative w-12 h-6">
                <input 
                  type="checkbox" 
                  class="sr-only peer"
                  v-model="voiceGuide"
                  checked
                  aria-label="切换语音引导"
                >
                <div 
                  class="block bg-primary/10 border border-primary/30 rounded-full w-full h-full peer-checked:bg-primary transition-tech"
                ></div>
                <div 
                  class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-tech peer-checked:translate-x-6"
                ></div>
              </div>
            </label>

            <div>
              <label class="block text-sm font-medium mb-2">性能模式</label>
              <div class="grid grid-cols-3 gap-3">
                <label 
                  v-for="mode in performanceModes" 
                  :key="mode.value"
                  class="relative cursor-pointer"
                  @mouseenter="handleElementHover(`${mode.label}性能模式选项`)"
                  @focus="handleElementHover(`${mode.label}性能模式选项`)"
                >
                  <input 
                    type="radio" 
                    name="performance-mode" 
                    :value="mode.value" 
                    class="sr-only peer"
                    v-model="performanceMode"
                  >
                  <div 
                    class="p-3 border border-primary/20 rounded-lg text-center hover:border-primary/40 transition-tech peer-checked:border-primary peer-checked:bg-primary/10"
                  >
                    <p class="text-sm">{{ mode.label }}</p>
                  </div>
                </label>
              </div>
            </div>

            <button 
              class="w-full flex items-center justify-center p-3 border border-accent/20 rounded-lg text-gray-300 hover:bg-accent/5 hover:text-accent transition-tech focus-visible-outline"
              @click="clearRecentDocuments"
              @mouseenter="handleElementHover('清除最近文档记录按钮，点击可清除最近文档记录')"
              @focus="handleElementHover('清除最近文档记录按钮，点击可清除最近文档记录')"
              aria-label="清除最近文档记录"
            >
              <i class="fa fa-trash-o text-accent mr-3" aria-hidden="true"></i>
              <span>清除最近文档记录</span>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-8 flex justify-end">
        <button 
          class="px-5 py-2.5 bg-primary/10 text-gray-300 rounded-lg border border-primary/20 hover:bg-primary/20 hover:text-primary transition-tech focus-visible-outline mr-3"
          @click="resetSettings"
          @mouseenter="handleElementHover('重置为默认值按钮，点击可将所有设置重置为默认值')"
          @focus="handleElementHover('重置为默认值按钮，点击可将所有设置重置为默认值')"
          aria-label="重置为默认值"
        >
          重置为默认值
        </button>
        <button 
          class="px-5 py-2.5 bg-primary hover:bg-secondary text-white rounded-lg shadow-glow-sm transition-tech focus-visible-outline"
          @click="saveSettings"
          @mouseenter="handleElementHover('保存设置按钮，点击可保存当前设置')"
          @focus="handleElementHover('保存设置按钮，点击可保存当前设置')"
          aria-label="保存设置"
        >
          保存设置
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import storage from '../utils/storage.js';
import speechSynthesizer from '../utils/speechSynthesizer.js';
import themeManager from '../utils/theme.js';
import accessibility from '../utils/accessibility.js';
import userExperience from '../utils/userExperience.js';

export default {
  name: 'Settings',
  emits: ['documents-cleared'],  // 声明组件会触发的事件
  data() {
    return {
      languages: [
        { label: '普通话', value: 'mandarin', icon: 'fa fa-language' },
        { label: '粤语', value: 'cantonese', icon: 'fa fa-language' },
        { label: '日语', value: 'japanese', icon: 'fa fa-language' },
        { label: '英语', value: 'english', icon: 'fa fa-globe' },
      ],
      performanceModes: [
        { label: '性能优先', value: 'performance' },
        { label: '平衡模式', value: 'balanced' },
        { label: '质量优先', value: 'quality' }
      ],
      selectedLanguage: 'mandarin',
      defaultSpeed: 1.0,
      speechOptimizationLevel: 1,
      autoPlayNext: true,
      highContrastMode: false,
      nightMode: false,
      voiceGuide: true,
      performanceMode: 'balanced'
    }
  },
  methods: {
    // 返回到上传界面
    goBack() {
      this.$emit('back');
    },
    clearRecentDocuments() {
      // 清除最近文档记录
      storage.clearDocuments();
      console.log('最近文档记录已清除');
      
      // 语音提示
      if (accessibility.isSupported() && this.voiceGuide) {
        accessibility.speak('最近文档记录已清除');
      }
      
      // 显示提示
      userExperience.showToast('最近文档记录已清除', 'success');
      
      // 触发事件通知其他组件
      this.$emit('documents-cleared');
    },
    resetSettings() {
      // 重置为默认值
      this.selectedVoice = 'default';
      this.defaultSpeed = 1.0;
      this.speechOptimizationLevel = 1;
      this.autoPlayNext = true;
      this.highContrastMode = false;
      this.nightMode = false;
      this.voiceGuide = true;
      this.performanceMode = 'balanced';
      
      console.log('重置为默认值');
      
      // 语音提示
      if (accessibility.isSupported() && this.voiceGuide) {
        accessibility.speak('设置已重置为默认值');
      }
      
      // 显示提示
      userExperience.showToast('设置已重置为默认值', 'info');
    },
    saveSettings() {
      // 保存设置
      const settings = {
        selectedLanguage: this.selectedLanguage,
        defaultSpeed: this.defaultSpeed,
        speechOptimizationLevel: this.speechOptimizationLevel,
        autoPlayNext: this.autoPlayNext,
        highContrastMode: this.highContrastMode,
        nightMode: this.nightMode,
        voiceGuide: this.voiceGuide,
        performanceMode: this.performanceMode
      };
      
      // 保存到本地存储
      storage.saveSettings(settings);
      
      // 应用设置
      this.applySettings(settings);
      
      console.log('设置已保存:', settings);
      
      // 语音提示
      if (accessibility.isSupported() && this.voiceGuide) {
        accessibility.speak('设置已保存');
      }
      
      // 显示提示
      userExperience.showToast('设置已保存', 'success');
      
      // 触发保存事件
      this.$emit('settings-saved', settings);
    },
    applySettings(settings) {
      // 应用语种设置
      speechSynthesizer.setLanguage(settings.selectedLanguage);
      // 应用语音设置
      speechSynthesizer.setRate(settings.defaultSpeed);
      
      // 应用界面设置
      themeManager.toggleHighContrastMode(settings.highContrastMode);
      userExperience.toggleNightMode(settings.nightMode);
      userExperience.setPerformanceMode(settings.performanceMode);
      
      // 应用语音引导设置
      accessibility.setVoiceGuide(settings.voiceGuide);
    },
    loadSettings() {
      // 从本地存储加载设置
      const settings = storage.getSettings();
      if (settings) {
        this.selectedLanguage = settings.selectedLanguage || 'mandarin';
        this.selectedVoice = settings.selectedVoice || 'default';
        this.defaultSpeed = settings.defaultSpeed || 1.0;
        this.speechOptimizationLevel = settings.speechOptimizationLevel !== undefined ? settings.speechOptimizationLevel : 1;
        this.autoPlayNext = settings.autoPlayNext !== false; // 默认为true
        this.highContrastMode = settings.highContrastMode || false;
        this.nightMode = settings.nightMode || false;
        this.voiceGuide = settings.voiceGuide !== false; // 默认为true
        this.performanceMode = settings.performanceMode || 'balanced';
        
        // 应用设置
        this.applySettings(settings);
      }
    },
    
    /**
     * 处理元素悬停事件
     * @param {string} description - 元素描述
     */
    handleElementHover(description) {
      if (accessibility.isSupported() && this.voiceGuide) {
        accessibility.announce(description);
      }
    }
  },
  mounted() {
    // 添加键盘事件监听
    document.addEventListener('keydown', (e) => {
      // Ctrl+H 切换高对比度模式
      if (e.ctrlKey && e.key === 'h') {
        e.preventDefault();
        this.highContrastMode = !this.highContrastMode;
        
        // 语音提示
        if (accessibility.isSupported() && this.voiceGuide) {
          accessibility.speak(`高对比度模式已${this.highContrastMode ? '启用' : '禁用'}`);
        }
        
        // 显示提示
        userExperience.showToast(`高对比度模式已${this.highContrastMode ? '启用' : '禁用'}`, 'info');
      }
      // Ctrl+G 切换语音引导
      else if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        this.voiceGuide = !this.voiceGuide;
        
        // 语音提示
        if (accessibility.isSupported() && this.voiceGuide) {
          accessibility.speak(`语音引导已${this.voiceGuide ? '启用' : '禁用'}`);
        }
        
        // 显示提示
        userExperience.showToast(`语音引导已${this.voiceGuide ? '启用' : '禁用'}`, 'info');
      }
      // Ctrl+N 切换夜间模式
      else if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        this.nightMode = !this.nightMode;
        
        // 语音提示
        if (accessibility.isSupported() && this.voiceGuide) {
          accessibility.speak(`夜间模式已${this.nightMode ? '启用' : '禁用'}`);
        }
        
        // 显示提示
        userExperience.showToast(`夜间模式已${this.nightMode ? '启用' : '禁用'}`, 'info');
      }
    });
    
    // 加载保存的设置
    this.loadSettings();
  },
  watch: {
    highContrastMode(newVal) {
      themeManager.toggleHighContrastMode(newVal);
    },
    nightMode(newVal) {
      userExperience.toggleNightMode(newVal);
    },
    voiceGuide(newVal) {
      accessibility.setVoiceGuide(newVal);
    },
    performanceMode(newVal) {
      userExperience.setPerformanceMode(newVal);
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>