<template>
  <section id="help" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h3 class="text-xl font-bold mb-4 md:mb-0 flex items-center">
          <i class="fa fa-question-circle text-primary mr-3" aria-hidden="true"></i> 帮助与反馈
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
            class="flex items-center px-3 py-1.5 bg-primary hover:bg-secondary text-white rounded-lg border border-primary/20 transition-tech focus-visible-outline"
            aria-label="提交反馈"
            @click="submitFeedback"
          >
            <i class="fa fa-paper-plane mr-2" aria-hidden="true"></i>
            <span>提交反馈</span>
          </button>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- 使用指南 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">使用指南</h4>
          
          <div class="space-y-4">
            <div class="p-4 bg-primary/5 rounded-lg border border-primary/10 transition-all duration-300 hover:border-primary/30">
              <h5 class="font-medium mb-2 flex items-center">
                <i class="fa fa-upload text-primary mr-2" aria-hidden="true"></i>
                上传文档
              </h5>
              <ol class="list-decimal list-inside space-y-1 text-sm text-gray-300">
                <li>点击首页"文档上传"区域或使用快捷键 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+U</kbd></li>
                <li>选择PDF、图片或Word文档</li>
                <li>等待系统处理完成</li>
                <li>点击"播放"按钮开始阅读</li>
              </ol>
            </div>
            
            <div class="p-4 bg-primary/5 rounded-lg border border-primary/10 transition-all duration-300 hover:border-primary/30">
              <h5 class="font-medium mb-2 flex items-center">
                <i class="fa fa-book text-primary mr-2" aria-hidden="true"></i>
                阅读文档
              </h5>
              <ol class="list-decimal list-inside space-y-1 text-sm text-gray-300">
                <li>使用播放控制按钮控制朗读</li>
                <li>通过 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+P</kbd> 快捷键播放/暂停</li>
                <li>使用 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+←</kbd> 和 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+→</kbd> 切换段落</li>
                <li>调节语速滑块控制朗读速度</li>
              </ol>
            </div>
            
            <div class="p-4 bg-primary/5 rounded-lg border border-primary/10 transition-all duration-300 hover:border-primary/30">
              <h5 class="font-medium mb-2 flex items-center">
                <i class="fa fa-cog text-primary mr-2" aria-hidden="true"></i>
                个性化设置
              </h5>
              <ul class="list-disc list-inside space-y-1 text-sm text-gray-300">
                <li>在"设置"页面调整语音类型和默认语速</li>
                <li>开启高对比度模式以获得更好的视觉体验</li>
                <li>启用语音引导获取操作提示</li>
                <li>使用 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+H</kbd> 快捷键切换高对比度模式</li>
                <li>使用 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+G</kbd> 快捷键切换语音引导</li>
                <li>使用 <kbd class="px-1.5 py-0.5 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+N</kbd> 快捷键切换夜间模式</li>
              </ul>
            </div>
          </div>
        </div>
        
        <!-- 键盘快捷键 -->
        <div>
          <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">键盘快捷键</h4>
          
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="bg-primary/10">
                  <th class="p-3 text-left font-medium">快捷键</th>
                  <th class="p-3 text-left font-medium">功能说明</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+U</kbd>
                  </td>
                  <td class="p-3">上传文档</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+Shift+P</kbd>
                  </td>
                  <td class="p-3">播放/暂停</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+Shift+←</kbd>
                  </td>
                  <td class="p-3">上一段</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+Shift+→</kbd>
                  </td>
                  <td class="p-3">下一段</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+H</kbd>
                  </td>
                  <td class="p-3">切换高对比度模式</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+G</kbd>
                  </td>
                  <td class="p-3">切换语音引导</td>
                </tr>
                <tr class="border-b border-primary/10 hover:bg-primary/5 transition-colors duration-200">
                  <td class="p-3 font-mono">
                    <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Ctrl+N</kbd>
                  </td>
                  <td class="p-3">切换夜间模式</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <!-- 用户反馈 -->
          <div class="mt-8">
            <h4 class="text-lg font-medium mb-4 pb-2 border-b border-primary/20">用户反馈</h4>
            
            <form @submit.prevent="submitFeedback">
              <div class="mb-4">
                <label for="feedback" class="block text-sm font-medium mb-2">反馈内容</label>
                <textarea 
                  id="feedback" 
                  rows="4" 
                  class="w-full bg-dark border border-primary/30 rounded-lg p-3 text-gray-300 focus:border-primary focus:ring-1 focus:ring-primary focus-visible-outline transition-all duration-200"
                  placeholder="请在此输入您的反馈意见..."
                  v-model="feedbackContent"
                  aria-label="反馈内容输入框"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                class="w-full bg-primary hover:bg-secondary text-white font-medium py-2.5 rounded-lg transition-all duration-300 focus-visible-outline shadow-glow hover:shadow-glow-sm"
                :disabled="isSubmitting"
                aria-label="提交反馈"
              >
                {{ isSubmitting ? '提交中...' : '提交反馈' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import accessibility from '../utils/accessibility.js';
import userExperience from '../utils/userExperience.js';

export default {
  name: 'HelpAndFeedback',
  data() {
    return {
      feedbackContent: '',
      isSubmitting: false
    }
  },
  methods: {
    // 返回到上传界面
    goBack() {
      this.$emit('back');
    },
    async submitFeedback() {
      if (!this.feedbackContent.trim()) {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('请输入反馈内容');
        }
        
        // 显示提示
        userExperience.showToast('请输入反馈内容', 'warning');
        return;
      }
      
      this.isSubmitting = true;
      
      try {
        // 模拟提交反馈
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log('反馈已提交:', this.feedbackContent);
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('反馈已提交，感谢您的意见');
        }
        
        // 显示提示
        userExperience.showToast('反馈已提交，感谢您的意见', 'success');
        
        // 清空反馈内容
        this.feedbackContent = '';
      } catch (error) {
        console.error('提交反馈失败:', error);
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak('提交反馈失败，请稍后重试');
        }
        
        // 显示提示
        userExperience.showToast('提交反馈失败，请稍后重试', 'error');
      } finally {
        this.isSubmitting = false;
      }
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>