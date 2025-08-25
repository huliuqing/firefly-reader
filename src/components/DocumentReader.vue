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
            aria-label="返回上传界面"
            @click="goBack"
          >
            <i class="fa fa-arrow-left mr-2" aria-hidden="true"></i>
            <span>返回</span>
          </button>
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
            aria-label="书签管理"
            @click="toggleBookmarkManager"
          >
            <i class="fa fa-bookmark mr-2" aria-hidden="true"></i>
            <span>书签</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="搜索文档"
            @click="toggleSearchPanel"
          >
            <i class="fa fa-search mr-2" aria-hidden="true"></i>
            <span>搜索</span>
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
          共 {{ currentDocument.pages || currentDocument.metadata?.pages || 'N' }} 页 · 上次阅读至第 {{ currentPage }} 页
        </p>
      </div>

      <!-- 搜索面板 -->
      <div v-if="showSearchPanel" class="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
        <div class="flex flex-col md:flex-row gap-3">
          <div class="flex-grow relative">
            <input
              ref="searchInput"
              v-model="searchKeyword"
              type="text"
              class="w-full bg-dark border border-primary/30 rounded-lg p-3 text-gray-300 focus:border-primary focus:ring-1 focus:ring-primary focus-visible-outline"
              placeholder="输入搜索关键词..."
              @keyup.enter="performSearch"
              aria-label="搜索关键词输入框"
            >
            <button
              v-if="searchKeyword"
              class="absolute right-3 top-3 text-gray-400 hover:text-white"
              @click="clearSearchKeyword"
              aria-label="清除搜索关键词"
            >
              <i class="fa fa-times" aria-hidden="true"></i>
            </button>
          </div>
          <div class="flex gap-2">
            <button
              class="px-4 py-3 bg-primary hover:bg-secondary text-white rounded-lg transition-tech focus-visible-outline whitespace-nowrap"
              @click="performSearch"
              :disabled="!searchKeyword"
              aria-label="执行搜索"
            >
              <i class="fa fa-search mr-2" aria-hidden="true"></i>搜索
            </button>
            <button
              v-if="searchResults.length > 0"
              class="px-4 py-3 bg-accent hover:bg-accent/80 text-white rounded-lg transition-tech focus-visible-outline whitespace-nowrap"
              @click="clearSearch"
              aria-label="清除搜索结果"
            >
              <i class="fa fa-close mr-2" aria-hidden="true"></i>清除
            </button>
          </div>
        </div>
        
        <!-- 搜索选项 -->
        <div class="flex flex-wrap gap-4 mt-3 text-sm">
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="searchOptions.caseSensitive"
              class="mr-2 rounded"
              aria-label="区分大小写"
            >
            区分大小写
          </label>
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="searchOptions.wholeWord"
              class="mr-2 rounded"
              aria-label="全词匹配"
            >
            全词匹配
          </label>
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="searchOptions.regex"
              class="mr-2 rounded"
              aria-label="正则表达式"
            >
            正则表达式
          </label>
        </div>
        
        <!-- 搜索结果统计 -->
        <div v-if="searchResults.length > 0" class="mt-3 text-sm text-gray-300">
          找到 {{ searchStatistics.paragraphCount }} 个段落，共 {{ searchStatistics.totalMatches }} 个匹配项
        </div>
        
        <!-- 搜索导航 -->
        <div v-if="searchResults.length > 0" class="flex items-center gap-2 mt-3">
          <button
            class="px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-tech focus-visible-outline"
            @click="previousSearchResult"
            :disabled="currentSearchResultIndex <= 0"
            aria-label="上一个搜索结果"
          >
            <i class="fa fa-chevron-up" aria-hidden="true"></i>
          </button>
          <span class="text-sm">
            {{ currentSearchResultIndex + 1 }} / {{ searchResults.length }}
          </span>
          <button
            class="px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-tech focus-visible-outline"
            @click="nextSearchResult"
            :disabled="currentSearchResultIndex >= searchResults.length - 1"
            aria-label="下一个搜索结果"
          >
            <i class="fa fa-chevron-down" aria-hidden="true"></i>
          </button>
        </div>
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
              :aria-label="isBookmarked ? '移除书签' : '添加书签'"
              @click="toggleBookmark"
              :disabled="!currentDocument || isProcessing"
            >
              <i class="fa fa-bookmark" :class="{ 'text-accent': isBookmarked }" aria-hidden="true"></i>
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
            class="mb-4 p-2 rounded transition-all duration-300 cursor-pointer"
            :class="{
              'bg-primary/10 border-l-4 border-primary shadow-lg': currentSegmentIndex === index,
              'bg-dark/50 hover:bg-primary/5': currentSegmentIndex !== index,
              'border-l-4 border-accent': isSegmentBookmarked(index)
            }"
            :aria-label="`第${index + 1}段，内容：${paragraph}`"
            @click="jumpToSegment(index)"
            v-html="highlightSearchResults(paragraph, index)"
          >
          </p>
        </div>
      </div>

      <div class="prose prose-invert max-w-none" v-else>
        <p class="text-gray-400 text-center py-10">请选择一个文档开始阅读</p>
      </div>

      <!-- 书签管理器弹窗 -->
      <div v-if="showBookmarkManager" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-darker rounded-lg border border-primary/20 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          <div class="p-4 border-b border-primary/20 flex justify-between items-center">
            <h3 class="text-lg font-bold">书签管理</h3>
            <button @click="toggleBookmarkManager" class="text-gray-400 hover:text-white">
              <i class="fa fa-times" aria-hidden="true"></i>
            </button>
          </div>
          <div class="overflow-y-auto flex-grow p-4">
            <div v-if="bookmarks.length === 0" class="text-center py-8 text-gray-400">
              <i class="fa fa-bookmark-o text-3xl mb-2" aria-hidden="true"></i>
              <p>暂无书签</p>
            </div>
            <div v-else class="space-y-3">
              <div 
                v-for="bookmark in bookmarks" 
                :key="bookmark.id"
                class="p-3 bg-primary/5 rounded-lg border border-primary/10 flex justify-between items-start"
              >
                <div class="flex-1 cursor-pointer" @click="jumpToBookmark(bookmark)">
                  <p class="font-medium text-sm mb-1">{{ formatBookmarkText(bookmark.segmentText) }}</p>
                  <p class="text-xs text-gray-400">
                    段落 {{ bookmark.segmentIndex + 1 }} · {{ formatTime(bookmark.createdAt) }}
                  </p>
                </div>
                <button 
                  @click="removeBookmark(bookmark.id)"
                  class="text-accent hover:text-accent/80 p-1"
                  aria-label="删除书签"
                >
                  <i class="fa fa-trash-o" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
          <div v-if="bookmarks.length > 0" class="p-4 border-t border-primary/20 flex justify-end">
            <button 
              @click="clearAllBookmarks"
              class="px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-colors"
            >
              清除所有书签
            </button>
          </div>
        </div>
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
import bookmarkManager from '../utils/bookmarkManager.js';
import documentSearch from '../utils/documentSearch.js';

export default {
  name: 'DocumentReader',
  data() {
    return {
      currentDocument: null,
      currentPage: 1,
      isPlaying: false,
      isProcessing: false,
      playSpeed: 1.0,
      isBookmarked: false,
      currentSegmentIndex: 0,
      currentSection: {
        title: ''
      },
      speechOptimizationLevel: 1, // 语音优化级别 (0-2)
      showBookmarkManager: false,
      bookmarks: [],
      // 搜索相关数据
      showSearchPanel: false,
      searchKeyword: '',
      searchOptions: {
        caseSensitive: false,
        wholeWord: false,
        regex: false
      },
      searchResults: [],
      currentSearchResultIndex: -1,
      searchStatistics: {
        totalMatches: 0,
        paragraphCount: 0
      }
    }
  },
  computed: {
    pageNumbers() {
      if (!this.currentDocument) return [];
      
      const totalPages = this.currentDocument.pages || this.currentDocument.metadata?.pages || 1;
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
    // 返回到上传界面
    goBack() {
      this.$emit('back');
    },
    // 播放/暂停切换
    async togglePlay() {
      if (!this.currentDocument) return;
      
      if (this.isPlaying) {
        // 暂停播放
        this.isPlaying = false;
        speechSynthesizer.cancel();
        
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
        text = userExperience.optimizeSpeechText(text, this.speechOptimizationLevel);
        console.log('语音优化级别:', this.speechOptimizationLevel, '优化后文本:', text);
      }
      
      // 语音提示当前段落
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`第${index + 1}段`);
      }
      
      // 确保之前的语音已经停止
      speechSynthesizer.stop();
      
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
        
        // 检查当前段落是否有书签
        const bookmark = bookmarkManager.isBookmarked(
          this.currentDocument.name, 
          this.currentSegmentIndex
        );
        this.isBookmarked = !!bookmark;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentSegmentIndex + 1}段${bookmark ? '，此段落已添加书签' : ''}`);
        }
      }
    },
    nextSegment() {
      if (!this.currentDocument) return;
      
      if (this.currentSegmentIndex < (this.currentDocument.content.length - 1)) {
        this.currentSegmentIndex++;
        
        // 检查当前段落是否有书签
        const bookmark = bookmarkManager.isBookmarked(
          this.currentDocument.name, 
          this.currentSegmentIndex
        );
        this.isBookmarked = !!bookmark;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`已跳转到第${this.currentSegmentIndex + 1}段${bookmark ? '，此段落已添加书签' : ''}`);
        }
      }
    },
    toggleBookmark() {
      if (!this.currentDocument) return;
      
      const bookmark = {
        segmentIndex: this.currentSegmentIndex,
        segmentText: this.currentDocument.content[this.currentSegmentIndex],
        timestamp: Date.now()
      };
      
      // 检查是否已添加书签
      const existingBookmark = bookmarkManager.isBookmarked(
        this.currentDocument.name, 
        this.currentSegmentIndex
      );
      
      if (existingBookmark) {
        // 移除书签
        bookmarkManager.removeBookmark(this.currentDocument.name, existingBookmark.id);
        this.isBookmarked = false;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('书签已移除');
        }
        
        // 显示提示
        userExperience.showToast('书签已移除', 'info');
      } else {
        // 添加书签
        const success = bookmarkManager.addBookmark(this.currentDocument.name, bookmark);
        if (success) {
          this.isBookmarked = true;
          
          // 语音提示
          if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
            accessibility.speak('书签已添加');
          }
          
          // 显示提示
          userExperience.showToast('书签已添加', 'success');
        } else {
          // 语音提示
          if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
            accessibility.speak('添加书签失败');
          }
          
          // 显示提示
          userExperience.showToast('添加书签失败', 'error');
        }
      }
      
      // 更新书签列表
      this.loadBookmarks();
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
      
      // 检查当前段落是否有书签
      const bookmark = bookmarkManager.isBookmarked(
        this.currentDocument.name, 
        this.currentSegmentIndex
      );
      this.isBookmarked = !!bookmark;
      
      // 加载书签
      this.loadBookmarks();
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`已加载文档 ${document.name}`);
      }
      
      // 显示提示
      userExperience.showToast(`已加载文档 ${document.name}`, 'success');
    },
    toggleBookmarkManager() {
      this.showBookmarkManager = !this.showBookmarkManager;
      
      if (this.showBookmarkManager) {
        // 加载书签
        this.loadBookmarks();
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('书签管理器已打开');
        }
      } else {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('书签管理器已关闭');
        }
      }
    },
    loadBookmarks() {
      if (!this.currentDocument) return;
      
      this.bookmarks = bookmarkManager.getBookmarks(this.currentDocument.name)
        .sort((a, b) => b.createdAt - a.createdAt); // 按时间倒序排列
    },
    jumpToBookmark(bookmark) {
      this.jumpToSegment(bookmark.segmentIndex);
      this.toggleBookmarkManager();
    },
    jumpToSegment(index) {
      if (!this.currentDocument) return;
      
      this.currentSegmentIndex = index;
      
      // 检查当前段落是否有书签
      const bookmark = bookmarkManager.isBookmarked(
        this.currentDocument.name, 
        this.currentSegmentIndex
      );
      this.isBookmarked = !!bookmark;
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`已跳转到第${index + 1}段${bookmark ? '，此段落已添加书签' : ''}`);
      }
    },
    removeBookmark(bookmarkId) {
      if (!this.currentDocument) return;
      
      const success = bookmarkManager.removeBookmark(this.currentDocument.name, bookmarkId);
      if (success) {
        // 更新书签列表
        this.loadBookmarks();
        
        // 更新当前段落的书签状态
        const bookmark = bookmarkManager.isBookmarked(
          this.currentDocument.name, 
          this.currentSegmentIndex
        );
        this.isBookmarked = !!bookmark;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('书签已删除');
        }
        
        // 显示提示
        userExperience.showToast('书签已删除', 'success');
      } else {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('删除书签失败');
        }
        
        // 显示提示
        userExperience.showToast('删除书签失败', 'error');
      }
    },
    clearAllBookmarks() {
      if (!this.currentDocument) return;
      
      const success = bookmarkManager.clearBookmarks(this.currentDocument.name);
      if (success) {
        this.bookmarks = [];
        this.isBookmarked = false;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('所有书签已清除');
        }
        
        // 显示提示
        userExperience.showToast('所有书签已清除', 'success');
      } else {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('清除书签失败');
        }
        
        // 显示提示
        userExperience.showToast('清除书签失败', 'error');
      }
    },
    
    // 搜索相关方法
    toggleSearchPanel() {
      this.showSearchPanel = !this.showSearchPanel;
      
      if (this.showSearchPanel) {
        this.$nextTick(() => {
          // 聚焦到搜索输入框
          if (this.$refs.searchInput) {
            this.$refs.searchInput.focus();
          }
        });
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('搜索面板已打开');
        }
      } else {
        // 清除搜索结果
        this.clearSearch();
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('搜索面板已关闭');
        }
      }
    },
    performSearch() {
      if (!this.currentDocument || !this.searchKeyword) return;
      
      // 执行搜索
      this.searchResults = documentSearch.search(
        this.currentDocument.content,
        this.searchKeyword,
        this.searchOptions
      );
      
      // 计算统计信息
      this.searchStatistics = documentSearch.getStatistics(this.searchResults);
      
      // 重置当前搜索结果索引
      this.currentSearchResultIndex = this.searchResults.length > 0 ? 0 : -1;
      
      // 如果有搜索结果，跳转到第一个结果
      if (this.searchResults.length > 0) {
        this.jumpToSearchResult(0);
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`找到${this.searchResults.length}个搜索结果`);
        }
        
        // 显示提示
        userExperience.showToast(`找到${this.searchResults.length}个搜索结果`, 'success');
      } else {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('未找到匹配结果');
        }
        
        // 显示提示
        userExperience.showToast('未找到匹配结果', 'info');
      }
    },
    clearSearch() {
      this.searchKeyword = '';
      this.searchResults = [];
      this.currentSearchResultIndex = -1;
      this.searchStatistics = {
        totalMatches: 0,
        paragraphCount: 0
      };
    },
    clearSearchKeyword() {
      this.searchKeyword = '';
      this.$nextTick(() => {
        if (this.$refs.searchInput) {
          this.$refs.searchInput.focus();
        }
      });
    },
    nextSearchResult() {
      if (this.searchResults.length === 0 || 
          this.currentSearchResultIndex >= this.searchResults.length - 1) {
        return;
      }
      
      this.currentSearchResultIndex++;
      this.jumpToSearchResult(this.currentSearchResultIndex);
    },
    previousSearchResult() {
      if (this.searchResults.length === 0 || this.currentSearchResultIndex <= 0) {
        return;
      }
      
      this.currentSearchResultIndex--;
      this.jumpToSearchResult(this.currentSearchResultIndex);
    },
    jumpToSearchResult(index) {
      if (this.searchResults.length === 0 || index < 0 || index >= this.searchResults.length) {
        return;
      }
      
      const result = this.searchResults[index];
      this.jumpToSegment(result.paragraphIndex);
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`第${index + 1}个搜索结果，位于第${result.paragraphIndex + 1}段`);
      }
    },
    highlightSearchResults(text, paragraphIndex) {
      // 如果没有搜索结果，直接返回原文本
      if (this.searchResults.length === 0) {
        return text;
      }
      
      // 查找当前段落的搜索结果
      const paragraphResult = this.searchResults.find(
        result => result.paragraphIndex === paragraphIndex
      );
      
      // 如果当前段落没有搜索结果，直接返回原文本
      if (!paragraphResult) {
        return text;
      }
      
      // 高亮显示搜索结果
      return documentSearch.highlightText(text, paragraphResult.matchPositions);
    },

    isSegmentBookmarked(index) {
      if (!this.currentDocument) return false;
      
      const bookmark = bookmarkManager.isBookmarked(this.currentDocument.name, index);
      return !!bookmark;
    },
    formatBookmarkText(text) {
      if (!text) return '';
      return text.length > 50 ? text.substring(0, 50) + '...' : text;
    },
    formatTime(timestamp) {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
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
      // Ctrl+B 切换书签
      else if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        this.toggleBookmark();
      }
      // Ctrl+Shift+B 打开书签管理器
      else if (e.ctrlKey && e.shiftKey && e.key === 'B') {
        e.preventDefault();
        this.toggleBookmarkManager();
      }
      // Ctrl+F 打开搜索面板
      else if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        this.toggleSearchPanel();
      }
      // F3 下一个搜索结果
      else if (e.key === 'F3') {
        e.preventDefault();
        if (e.shiftKey) {
          this.previousSearchResult();
        } else {
          this.nextSearchResult();
        }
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
    },
    settings: {
      type: Object,
      default: () => ({
        selectedVoice: 'default',
        defaultSpeed: 1.0,
        speechOptimizationLevel: 1
      })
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
    settings: {
      handler(newSettings) {
        // 更新语音优化级别
        if (newSettings.speechOptimizationLevel !== undefined) {
          this.speechOptimizationLevel = newSettings.speechOptimizationLevel;
        }
        
        // 更新播放速度
        if (newSettings.defaultSpeed !== undefined) {
          this.playSpeed = newSettings.defaultSpeed;
          speechSynthesizer.setRate(newSettings.defaultSpeed);
        }

        // 更新语种设置
        if (newSettings.selectedLanguage !== undefined) {
          speechSynthesizer.setLanguage(newSettings.selectedLanguage);
        }
      },
      deep: true
    },
    playSpeed: {
      handler(newSpeed) {
        speechSynthesizer.setRate(newSpeed);
      }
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