<template>
  <section id="reader" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h3 class="text-xl font-bold mb-4 md:mb-0 flex items-center">
          <i class="fa fa-book text-primary mr-3" aria-hidden="true"></i> 文档阅读
        </h3>

        <div class="flex flex-wrap gap-2">
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="保存文档"
            @click="saveDocument"
          >
            <i class="fa fa-save mr-2" aria-hidden="true"></i>
            <span>保存</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="分享文档"
            @click="shareDocument"
          >
            <i class="fa fa-share-alt mr-2" aria-hidden="true"></i>
            <span>分享</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="更多选项"
          >
            <i class="fa fa-ellipsis-v" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <!-- 文档标题栏 -->
      <div class="border-b border-primary/20 pb-4 mb-6">
        <h4 class="text-lg font-medium mb-1">{{ currentDocument ? currentDocument.name : '请选择文档' }}</h4>
        <p class="text-sm text-gray-400" v-if="currentDocument">
          共 {{ currentDocument.metadata?.pages || 'N' }} 页 · 上次阅读至第 {{ lastReadPage }} 页
        </p>
      </div>

      <!-- 阅读控制栏 -->
      <div class="bg-primary/5 p-4 rounded-lg border border-primary/10 mb-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center space-x-4">
            <button 
              class="p-3 rounded-full bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="上一段"
              @click="previousSegment"
              :disabled="!currentDocument || isProcessing"
            >
              <i class="fa fa-step-backward" aria-hidden="true"></i>
            </button>
            <button 
              class="p-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:opacity-90 transition-tech focus-visible-outline"
              :aria-label="isPlaying ? '暂停' : '播放'"
              @click="togglePlay"
              :disabled="!currentDocument || isProcessing"
            >
              <i :class="isPlaying ? 'fa fa-pause' : 'fa fa-play'" aria-hidden="true"></i>
            </button>
            <button 
              class="p-3 rounded-full bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="下一段"
              @click="nextSegment"
              :disabled="!currentDocument || isProcessing"
            >
              <i class="fa fa-step-forward" aria-hidden="true"></i>
            </button>
          </div>

          <div class="flex items-center space-x-4">
            <div class="flex items-center">
              <label for="speed" class="mr-2 text-sm font-medium">语速:</label>
              <input 
                type="range" 
                id="speed" 
                min="0.7" 
                max="1.3" 
                step="0.1" 
                v-model="playSpeed"
                class="w-32 accent-primary focus-visible-outline"
                aria-label="调节语速"
                :disabled="isPlaying"
              >
              <span id="speed-value" class="ml-2 text-sm font-medium">{{ playSpeed }}x</span>
            </div>

            <button 
              class="p-2.5 rounded-lg bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="标记当前段落"
              @click="toggleBookmark"
              :disabled="!currentDocument || isProcessing"
            >
              <i class="fa fa-flag-o" :class="{ 'text-accent': isBookmarked }" aria-hidden="true"></i>
            </button>
            <button 
              class="p-2.5 rounded-lg bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="生成摘要"
              @click="generateSummary"
              :disabled="!currentDocument || isProcessing"
            >
              <i class="fa fa-list-ul" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 文档内容区 -->
      <div class="prose prose-invert max-w-none" v-if="currentDocument">
        <h5 class="text-lg font-semibold mb-3 text-primary">{{ currentSection.title || '文档内容' }}</h5>

        <div v-for="(paragraph, index) in currentDocument.content" :key="index">
          <p 
            class="mb-4 p-2 rounded transition-all duration-300"
            :class="{
              'bg-primary/10 border-l-4 border-primary shadow-lg': currentSegmentIndex === index,
              'bg-dark/50 hover:bg-primary/5': currentSegmentIndex !== index
            }"
            :aria-label="`第${index + 1}段，内容：${paragraph}`"
          >
            {{ paragraph }}
          </p>
        </div>
      </div>

      <div class="prose prose-invert max-w-none" v-else>
        <p class="text-gray-400 text-center py-10">请选择一个文档开始阅读</p>
      </div>

      <!-- 页码导航 -->
      <div class="mt-8 flex justify-between items-center">
        <button 
          class="flex items-center text-primary hover:text-secondary transition-tech focus-visible-outline px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/40"
          aria-label="上一页"
          @click="previousPage"
          :disabled="!currentDocument || isProcessing"
        >
          <i class="fa fa-chevron-left mr-2" aria-hidden="true"></i>
          <span>上一页</span>
        </button>

        <div class="flex items-center space-x-2">
          <button 
            v-for="page in pageNumbers" 
            :key="page"
            class="w-8 h-8 flex items-center justify-center rounded-lg transition-tech focus-visible-outline"
            :class="{
              'bg-primary text-white shadow-glow-sm': page === currentPage,
              'bg-primary/10 border border-primary/20 hover:border-primary/40': page !== currentPage
            }"
            @click="goToPage(page)"
            :disabled="isProcessing"
            :aria-label="`第${page}页`"
          >
            {{ page }}
          </button>
        </div>

        <button 
          class="flex items-center text-primary hover:text-secondary transition-tech focus-visible-outline px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/40"
          aria-label="下一页"
          @click="nextPage"
          :disabled="!currentDocument || isProcessing"
        >
          <span>下一页</span>
          <i class="fa fa-chevron-right ml-2" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import speechSynthesizer from '../utils/speechSynthesizer.js';
import storage from '../utils/storage.js';
import accessibility from '../utils/accessibility.js';
import userExperience from '../utils/userExperience.js';

export default {
  name: 'DocumentReader',
  data() {
    return {
      currentDocument: null,
      lastReadPage: 1,
      currentPage: 1,
      isPlaying: false,
      isProcessing: false,
      playSpeed: 1.0,
      isBookmarked: false,
      currentSegmentIndex: 0,
      currentSection: {
        title: ''
      },
      speechOptimizationLevel: 1 // 语音优化级别 (0-2)
    }
  },
  computed: {
    pageNumbers() {
      if (!this.currentDocument) return [];
      
      const totalPages = this.currentDocument.metadata?.pages || 10;
      const pages = [];
      const start = Math.max(1, this.currentPage - 1);
      const end = Math.min(totalPages, start + 2);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      return pages;
    }
  },
  methods: {
    async togglePlay() {
      if (!this.currentDocument) return;
      
      if (this.isPlaying) {
        // 暂停播放
        speechSynthesizer.pause();
        this.isPlaying = false;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('播放已暂停');
        }
      } else {
        // 开始播放
        this.isPlaying = true;
        speechSynthesizer.setRate(this.playSpeed);
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('开始播放');
        }
        
        // 从当前段落开始播放
        await this.playSegment(this.currentSegmentIndex);
      }
    },
    async playSegment(index) {
      if (!this.currentDocument || index >= this.currentDocument.content.length) {
        this.isPlaying = false;
        return;
      }
      
      this.currentSegmentIndex = index;
      let text = this.currentDocument.content[index];
      
      // 根据优化级别优化文本
      if (this.speechOptimizationLevel > 0) {
        text = userExperience.optimizeSpeechText(text);
      }
      
      // 语音提示当前段落
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`第${index + 1}段`);
      }
      
      speechSynthesizer.speak(text, async () => {
        // 当前段落播放完成
        if (this.isPlaying && index < this.currentDocument.content.length - 1) {
          // 自动播放下一段
          await this.playSegment(index + 1);
        } else {
          // 播放完成
          this.isPlaying = false;
          
          // 语音提示
          if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
            accessibility.speak('播放完成');
          }
        }
      });
    },
    previousSegment() {
      if (!this.currentDocument) return;
      
      if (this.currentSegmentIndex > 0) {
        this.currentSegmentIndex--;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentSegmentIndex + 1}段`);
        }
      }
    },
    nextSegment() {
      if (!this.currentDocument) return;
      
      if (this.currentSegmentIndex < (this.currentDocument.content.length - 1)) {
        this.currentSegmentIndex++;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentSegmentIndex + 1}段`);
        }
      }
    },
    toggleBookmark() {
      this.isBookmarked = !this.isBookmarked;
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`书签已${this.isBookmarked ? '添加' : '移除'}`);
      }
      
      // 显示提示
      userExperience.showToast(`书签已${this.isBookmarked ? '添加' : '移除'}`, 'info');
    },
    generateSummary() {
      // 生成文档摘要
      console.log('生成文档摘要');
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak('正在生成文档摘要');
      }
      
      // 显示提示
      userExperience.showToast('正在生成文档摘要', 'info');
    },
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentPage}页`);
        }
        
        // 显示提示
        userExperience.showToast(`已跳转到第${this.currentPage}页`, 'info');
      }
    },
    nextPage() {
      const totalPages = this.currentDocument?.metadata?.pages || 10;
      if (this.currentPage < totalPages) {
        this.currentPage++;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentPage}页`);
        }
        
        // 显示提示
        userExperience.showToast(`已跳转到第${this.currentPage}页`, 'info');
      }
    },
    goToPage(page) {
      this.currentPage = page;
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`已跳转到第${page}页`);
      }
      
      // 显示提示
      userExperience.showToast(`已跳转到第${page}页`, 'info');
    },
    saveDocument() {
      console.log('保存文档');
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak('文档已保存');
      }
      
      // 显示提示
      userExperience.showToast('文档已保存', 'success');
    },
    shareDocument() {
      console.log('分享文档');
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak('正在分享文档');
      }
      
      // 显示提示
      userExperience.showToast('正在分享文档', 'info');
    },
    loadDocument(document) {
      this.currentDocument = document;
      this.currentSegmentIndex = 0;
      this.currentPage = 1;
      this.currentSection.title = document.name;
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`已加载文档 ${document.name}`);
      }
      
      // 显示提示
      userExperience.showToast(`已加载文档 ${document.name}`, 'success');
    }
  },
  mounted() {
    // 添加键盘事件监听
    document.addEventListener('keydown', (e) => {
      // Ctrl+Shift+P 播放/暂停
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        this.togglePlay();
      }
      // Ctrl+Shift+→ 下一段
      else if (e.ctrlKey && e.shiftKey && e.key === 'ArrowRight') {
        e.preventDefault();
        this.nextSegment();
      }
      // Ctrl+Shift+← 上一段
      else if (e.ctrlKey && e.shiftKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        this.previousSegment();
      }
    });
    
    // 检查浏览器是否支持Web Speech API
    if (!speechSynthesizer.isSupported()) {
      console.warn('当前浏览器不支持Web Speech API，语音朗读功能可能无法正常使用');
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak('当前浏览器不支持语音朗读功能');
      }
      
      // 显示提示
      userExperience.showToast('当前浏览器不支持语音朗读功能', 'warning');
    }
    
    // 从存储中加载语音优化级别
    const settings = storage.getSettings();
    if (settings && settings.speechOptimizationLevel !== undefined) {
      this.speechOptimizationLevel = settings.speechOptimizationLevel;
    }
  },
  props: {
    document: {
      type: Object,
      default: null
    }
  },
  watch: {
    document: {
      handler(newDoc) {
        if (newDoc) {
          this.loadDocument(newDoc);
        }
      },
      immediate: true
    },
    playSpeed(newSpeed) {
      speechSynthesizer.setRate(newSpeed);
    },
    currentSegmentIndex(newIndex) {
      // 当前段落变化时的处理
      this.$nextTick(() => {
        // 可以在这里添加聚焦或其他操作
      });
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>