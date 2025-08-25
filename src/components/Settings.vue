<template>
  <section id="settings" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <h3 class="text-xl font-bold mb-6 flex items-center">
        <i class="fa fa-cog text-primary mr-3" aria-hidden="true"></i> 设置
      </h3>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- 语音设置 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">语音设置</h4>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium mb-2">语音类型</label>
              <div class="grid grid-cols-3 gap-3">
                <label 
                  v-for="voice in voiceTypes" 
                  :key="voice.value"
                  class="relative cursor-pointer"
                >
                  <input 
                    type="radio" 
                    name="voice-type" 
                    :value="voice.value" 
                    class="sr-only peer"
                    v-model="selectedVoice"
                  >
                  <div 
                    class="p-4 border border-primary/20 rounded-lg text-center hover:border-primary/40 transition-tech peer-checked:border-primary peer-checked:bg-primary/10"
                  >
                    <i :class="voice.icon" class="text-primary mb-1" aria-hidden="true"></i>
                    <p class="text-sm">{{ voice.label }}</p>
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
              >
            </div>
          </div>
        </div>

        <!-- 界面设置 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">界面设置</h4>

          <div class="space-y-4">
            <label 
              class="flex items-center justify-between p-3 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5 transition-tech focus-within:border-primary focus-within:bg-primary/10"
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
                >
                <div 
                  class="block bg-primary/10 border border-primary/30 rounded-full w-full h-full peer-checked:bg-primary transition-tech"
                ></div>
                <div 
                  class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-tech peer-checked:translate-x-6"
                ></div>
              </div>
            </label>

            <button 
              class="w-full flex items-center justify-center p-3 border border-accent/20 rounded-lg text-gray-300 hover:bg-accent/5 hover:text-accent transition-tech focus-visible-outline"
              @click="clearRecentDocuments"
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
        >
          重置为默认值
        </button>
        <button 
          class="px-5 py-2.5 bg-primary hover:bg-secondary text-white rounded-lg shadow-glow-sm transition-tech focus-visible-outline"
          @click="saveSettings"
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

export default {
  name: 'Settings',
  data() {
    return {
      voiceTypes: [
        { label: '默认', value: 'default', icon: 'fa fa-microphone' },
        { label: '男声', value: 'male', icon: 'fa fa-male' },
        { label: '女声', value: 'female', icon: 'fa fa-female' }
      ],
      selectedVoice: 'default',
      defaultSpeed: 1.0,
      autoPlayNext: true,
      highContrastMode: false,
      voiceGuide: true
    }
  },
  methods: {
    clearRecentDocuments() {
      // 清除最近文档记录
      storage.clearDocuments();
      console.log('最近文档记录已清除');
      
      // 触发事件通知其他组件
      this.$emit('documents-cleared');
    },
    resetSettings() {
      // 重置为默认值
      this.selectedVoice = 'default';
      this.defaultSpeed = 1.0;
      this.autoPlayNext = true;
      this.highContrastMode = false;
      this.voiceGuide = true;
      
      console.log('重置为默认值');
    },
    saveSettings() {
      // 保存设置
      const settings = {
        selectedVoice: this.selectedVoice,
        defaultSpeed: this.defaultSpeed,
        autoPlayNext: this.autoPlayNext,
        highContrastMode: this.highContrastMode,
        voiceGuide: this.voiceGuide
      };
      
      // 保存到本地存储
      storage.saveSettings(settings);
      
      // 应用设置
      this.applySettings(settings);
      
      console.log('设置已保存:', settings);
      
      // 触发保存事件
      this.$emit('settings-saved', settings);
    },
    applySettings(settings) {
      // 应用语音设置
      speechSynthesizer.setVoiceType(settings.selectedVoice);
      speechSynthesizer.setRate(settings.defaultSpeed);
      
      // 应用界面设置
      if (settings.highContrastMode) {
        document.body.classList.add('high-contrast');
      } else {
        document.body.classList.remove('high-contrast');
      }
    },
    loadSettings() {
      // 从本地存储加载设置
      const settings = storage.getSettings();
      if (settings) {
        this.selectedVoice = settings.selectedVoice || 'default';
        this.defaultSpeed = settings.defaultSpeed || 1.0;
        this.autoPlayNext = settings.autoPlayNext !== false; // 默认为true
        this.highContrastMode = settings.highContrastMode || false;
        this.voiceGuide = settings.voiceGuide !== false; // 默认为true
        
        // 应用设置
        this.applySettings(settings);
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
      }
      // Ctrl+G 切换语音引导
      else if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        this.voiceGuide = !this.voiceGuide;
      }
    });
    
    // 加载保存的设置
    this.loadSettings();
  },
  watch: {
    highContrastMode(newVal) {
      if (newVal) {
        document.body.classList.add('high-contrast');
      } else {
        document.body.classList.remove('high-contrast');
      }
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>