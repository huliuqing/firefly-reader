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
            @mouseenter="handleElementHover('返回按钮，点击可返回到上传界面')"
            @focus="handleElementHover('返回按钮，点击可返回到上传界面')"
          >
            <i class="fa fa-arrow-left mr-2" aria-hidden="true"></i>
            <span>返回</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="书签管理"
            @click="toggleBookmarkManager"
            @mouseenter="handleElementHover('书签管理按钮，点击可打开书签管理器')"
            @focus="handleElementHover('书签管理按钮，点击可打开书签管理器')"
          >
            <i class="fa fa-bookmark mr-2" aria-hidden="true"></i>
            <span>书签</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="搜索文档"
            @click="toggleSearchPanel"
            @mouseenter="handleElementHover('搜索按钮，点击可打开搜索面板')"
            @focus="handleElementHover('搜索按钮，点击可打开搜索面板')"
          >
            <i class="fa fa-search mr-2" aria-hidden="true"></i>
            <span>搜索</span>
          </button>
          <button 
            class="flex items-center px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="更多选项"
            @mouseenter="handleElementHover('更多选项按钮')"
            @focus="handleElementHover('更多选项按钮')"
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
              @mouseenter="handleElementHover('搜索关键词输入框，输入要搜索的关键词')"
              @focus="handleElementHover('搜索关键词输入框，输入要搜索的关键词')"
              aria-label="搜索关键词输入框"
            >
            <button
              v-if="searchKeyword"
              class="absolute right-3 top-3 text-gray-400 hover:text-white"
              @click="clearSearchKeyword"
              @mouseenter="handleElementHover('清除搜索关键词按钮，点击可清空输入框')"
              @focus="handleElementHover('清除搜索关键词按钮，点击可清空输入框')"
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
              @mouseenter="handleElementHover('执行搜索按钮，点击可开始搜索')"
              @focus="handleElementHover('执行搜索按钮，点击可开始搜索')"
              aria-label="执行搜索"
            >
              <i class="fa fa-search mr-2" aria-hidden="true"></i>搜索
            </button>
            <button
              v-if="searchResults.length > 0"
              class="px-4 py-3 bg-accent hover:bg-accent/80 text-white rounded-lg transition-tech focus-visible-outline whitespace-nowrap"
              @click="clearSearch"
              @mouseenter="handleElementHover('清除搜索结果按钮，点击可清除当前搜索结果')"
              @focus="handleElementHover('清除搜索结果按钮，点击可清除当前搜索结果')"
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
              @mouseenter="handleElementHover('区分大小写复选框，勾选后搜索时会区分字母大小写')"
              @focus="handleElementHover('区分大小写复选框，勾选后搜索时会区分字母大小写')"
              aria-label="区分大小写"
            >
            区分大小写
          </label>
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="searchOptions.wholeWord"
              class="mr-2 rounded"
              @mouseenter="handleElementHover('全词匹配复选框，勾选后只匹配完整单词')"
              @focus="handleElementHover('全词匹配复选框，勾选后只匹配完整单词')"
              aria-label="全词匹配"
            >
            全词匹配
          </label>
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="searchOptions.regex"
              class="mr-2 rounded"
              @mouseenter="handleElementHover('正则表达式复选框，勾选后可使用正则表达式进行搜索')"
              @focus="handleElementHover('正则表达式复选框，勾选后可使用正则表达式进行搜索')"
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
            @mouseenter="handleElementHover('上一个搜索结果按钮，点击可跳转到上一个搜索结果')"
            @focus="handleElementHover('上一个搜索结果按钮，点击可跳转到上一个搜索结果')"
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
            @mouseenter="handleElementHover('下一个搜索结果按钮，点击可跳转到下一个搜索结果')"
            @focus="handleElementHover('下一个搜索结果按钮，点击可跳转到下一个搜索结果')"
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
              @mouseenter="handleElementHover('上一段按钮，点击可跳转到上一段内容')"
              @focus="handleElementHover('上一段按钮，点击可跳转到上一段内容')"
            >
              <i class="fa fa-step-backward" aria-hidden="true"></i>
            </button>
            <button 
              class="p-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:opacity-90 transition-tech focus-visible-outline"
              :aria-label="isPlaying ? '暂停' : '播放'"
              @click="togglePlay"
              :disabled="!currentDocument || isProcessing"
              @mouseenter="handleElementHover(isPlaying ? '暂停按钮，点击可暂停播放' : '播放按钮，点击可开始播放文档内容')"
              @focus="handleElementHover(isPlaying ? '暂停按钮，点击可暂停播放' : '播放按钮，点击可开始播放文档内容')"
            >
              <i :class="isPlaying ? 'fa fa-pause' : 'fa fa-play'" aria-hidden="true"></i>
            </button>
            <button 
              class="p-3 rounded-full bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="下一段"
              @click="nextSegment"
              :disabled="!currentDocument || isProcessing"
              @mouseenter="handleElementHover('下一段按钮，点击可跳转到下一段内容')"
              @focus="handleElementHover('下一段按钮，点击可跳转到下一段内容')"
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
                @mouseenter="handleElementHover('语速调节滑块，可通过拖动调节播放语速')"
                @focus="handleElementHover('语速调节滑块，可通过拖动调节播放语速')"
                :disabled="isPlaying"
              >
              <span id="speed-value" class="ml-2 text-sm font-medium">{{ playSpeed }}x</span>
            </div>

            <button 
              class="p-2.5 rounded-lg bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              :aria-label="isBookmarked ? '移除书签' : '添加书签'"
              @click="toggleBookmark"
              :disabled="!currentDocument || isProcessing"
              @mouseenter="handleElementHover(isBookmarked ? '移除书签按钮，点击可移除当前段落书签' : '添加书签按钮，点击可为当前段落添加书签')"
              @focus="handleElementHover(isBookmarked ? '移除书签按钮，点击可移除当前段落书签' : '添加书签按钮，点击可为当前段落添加书签')"
            >
              <i class="fa fa-bookmark" :class="{ 'text-accent': isBookmarked }" aria-hidden="true"></i>
            </button>
            <button 
              class="p-2.5 rounded-lg bg-darker border border-primary/30 text-primary hover:bg-primary/10 transition-tech focus-visible-outline"
              aria-label="生成摘要"
              @click="generateSummary"
              :disabled="!currentDocument || isProcessing"
              @mouseenter="handleElementHover('生成摘要按钮，点击可生成当前文档的摘要')"
              @focus="handleElementHover('生成摘要按钮，点击可生成当前文档的摘要')"
            >
              <i class="fa fa-list-ul" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 文档内容区 -->
      <div class="prose prose-invert max-w-none" v-if="currentDocument && currentDocument.content">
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
            @mouseenter="handleElementHover(`第${index + 1}段内容，点击可跳转到此段落`)"
            @focus="handleElementHover(`第${index + 1}段内容，点击可跳转到此段落`)"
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
                  @mouseenter="handleElementHover('删除书签按钮，点击可删除此书签')"
                  @focus="handleElementHover('删除书签按钮，点击可删除此书签')"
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
              @mouseenter="handleElementHover('清除所有书签按钮，点击可删除所有书签')"
              @focus="handleElementHover('清除所有书签按钮，点击可删除所有书签')"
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
          @mouseenter="handleElementHover('上一页按钮，点击可跳转到上一页')"
          @focus="handleElementHover('上一页按钮，点击可跳转到上一页')"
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
            @mouseenter="handleElementHover(`第${page}页按钮，点击可跳转到第${page}页`)"
            @focus="handleElementHover(`第${page}页按钮，点击可跳转到第${page}页`)"
          >
            {{ page }}
          </button>
        </div>

        <button 
          class="flex items-center text-primary hover:text-secondary transition-tech focus-visible-outline px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/40"
          aria-label="下一页"
          @click="nextPage"
          :disabled="!currentDocument || isProcessing"
          @mouseenter="handleElementHover('下一页按钮，点击可跳转到下一页')"
          @focus="handleElementHover('下一页按钮，点击可跳转到下一页')"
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
  props: {
    document: {
      type: Object,
      default: null
    },
    settings: {
      type: Object,
      default: () => ({})
    }
  },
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
    jumpToSearchResult(index) {
      if (index < 0 || index >= this.searchResults.length) return;
      
      this.currentSearchResultIndex = index;
      const result = this.searchResults[index];
      
      // 跳转到对应的段落
      this.jumpToSegment(result.paragraphIndex);
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`定位到第${index + 1}个搜索结果，位于第${result.paragraphIndex + 1}段`);
      }
    },
    previousSearchResult() {
      if (this.currentSearchResultIndex > 0) {
        this.jumpToSearchResult(this.currentSearchResultIndex - 1);
      }
    },
    nextSearchResult() {
      if (this.currentSearchResultIndex < this.searchResults.length - 1) {
        this.jumpToSearchResult(this.currentSearchResultIndex + 1);
      }
    },
    highlightSearchResults(text, paragraphIndex) {
      // 查找当前段落的搜索结果
      const paragraphResults = this.searchResults.filter(result => result.paragraphIndex === paragraphIndex);
      
      if (paragraphResults.length === 0) {
        return text;
      }
      
      // 应用高亮
      let highlightedText = text;
      paragraphResults.forEach(result => {
        result.matches.forEach(match => {
          const regex = new RegExp(`(${match.match})`, 'gi');
          highlightedText = highlightedText.replace(regex, '<mark class="bg-accent/20 border-b-2 border-accent">$1</mark>');
        });
      });
      
      return highlightedText;
    },
    formatBookmarkText(text) {
      if (!text) return '';
      return text.length > 50 ? text.substring(0, 50) + '...' : text;
    },
    formatTime(timestamp) {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    },
    isSegmentBookmarked(index) {
      return this.bookmarks.some(bookmark => bookmark.segmentIndex === index);
    },
    
    /**
     * 处理元素悬停事件
     * @param {string} description - 元素描述
     */
    handleElementHover(description) {
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.announce(description);
      }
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
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>