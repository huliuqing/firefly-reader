<template>
  <section id="help" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <h3 class="text-xl font-bold mb-6 flex items-center">
        <i class="fa fa-question-circle text-primary mr-3" aria-hidden="true"></i> 帮助与反馈
      </h3>

      <div class="grid md:grid-cols-3 gap-6">
        <!-- 使用指南 -->
        <div 
          class="border border-primary/20 rounded-lg p-5 hover:border-primary/40 hover:bg-primary/5 transition-tech cursor-pointer"
          @click="showGuide"
        >
          <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
            <i class="fa fa-book" aria-hidden="true"></i>
          </div>
          <h4 class="text-lg font-medium mb-2">使用指南</h4>
          <p class="text-gray-400 mb-4 text-sm">详细了解如何使用萤火虫的各项功能，快速掌握操作技巧</p>
          <a href="#" class="text-primary hover:text-secondary text-sm font-medium flex items-center transition-tech focus-visible-outline">
            <span>查看指南</span>
            <i class="fa fa-arrow-right ml-1" aria-hidden="true"></i>
          </a>
        </div>

        <!-- 键盘操作 -->
        <div 
          class="border border-primary/20 rounded-lg p-5 hover:border-primary/40 hover:bg-primary/5 transition-tech cursor-pointer"
          @click="showKeyboardShortcuts"
        >
          <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
            <i class="fa fa-keyboard-o" aria-hidden="true"></i>
          </div>
          <h4 class="text-lg font-medium mb-2">键盘操作</h4>
          <p class="text-gray-400 mb-4 text-sm">完整的键盘快捷键列表，帮助您更高效地使用系统</p>
          <a href="#" class="text-primary hover:text-secondary text-sm font-medium flex items-center transition-tech focus-visible-outline">
            <span>查看快捷键</span>
            <i class="fa fa-arrow-right ml-1" aria-hidden="true"></i>
          </a>
        </div>

        <!-- 用户反馈 -->
        <div 
          class="border border-primary/20 rounded-lg p-5 hover:border-primary/40 hover:bg-primary/5 transition-tech cursor-pointer"
          @click="showFeedbackForm"
        >
          <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
            <i class="fa fa-comment-o" aria-hidden="true"></i>
          </div>
          <h4 class="text-lg font-medium mb-2">用户反馈</h4>
          <p class="text-gray-400 mb-4 text-sm">提交您的使用体验和建议，帮助我们不断改进</p>
          <a href="#" class="text-primary hover:text-secondary text-sm font-medium flex items-center transition-tech focus-visible-outline">
            <span>提交反馈</span>
            <i class="fa fa-arrow-right ml-1" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <!-- 快捷键参考 -->
      <div class="mt-8 p-5 bg-primary/5 rounded-lg border border-primary/10">
        <h4 class="text-lg font-medium mb-4">常用快捷键</h4>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          <div class="flex justify-between">
            <span>播放/暂停</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+P</kbd>
          </div>
          <div class="flex justify-between">
            <span>下一段</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+→</kbd>
          </div>
          <div class="flex justify-between">
            <span>上一段</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+Shift+←</kbd>
          </div>
          <div class="flex justify-between">
            <span>上传文档</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+U</kbd>
          </div>
          <div class="flex justify-between">
            <span>切换高对比度</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+H</kbd>
          </div>
          <div class="flex justify-between">
            <span>切换语音引导</span>
            <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+G</kbd>
          </div>
        </div>
      </div>

      <!-- 反馈表单模态框 -->
      <div 
        v-if="showFeedbackModal"
        class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      >
        <div 
          class="bg-darker rounded-lg border border-primary/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
        >
          <div class="p-6">
            <div class="flex justify-between items-center mb-4">
              <h3 id="feedback-modal-title" class="text-xl font-bold flex items-center">
                <i class="fa fa-comment-o text-primary mr-3" aria-hidden="true"></i> 用户反馈
              </h3>
              <button 
                class="text-gray-400 hover:text-white focus-visible-outline"
                @click="closeFeedbackModal"
                aria-label="关闭"
              >
                <i class="fa fa-times" aria-hidden="true"></i>
              </button>
            </div>

            <div class="space-y-4">
              <div>
                <label for="feedback-name" class="block text-sm font-medium mb-1">姓名（可选）</label>
                <input 
                  type="text" 
                  id="feedback-name"
                  v-model="feedbackForm.name"
                  class="w-full bg-dark border border-primary/20 rounded-lg px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="您的姓名"
                >
              </div>

              <div>
                <label for="feedback-email" class="block text-sm font-medium mb-1">邮箱（可选）</label>
                <input 
                  type="email" 
                  id="feedback-email"
                  v-model="feedbackForm.email"
                  class="w-full bg-dark border border-primary/20 rounded-lg px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="您的邮箱"
                >
              </div>

              <div>
                <label for="feedback-content" class="block text-sm font-medium mb-1">反馈内容 *</label>
                <textarea 
                  id="feedback-content"
                  v-model="feedbackForm.content"
                  rows="5"
                  class="w-full bg-dark border border-primary/20 rounded-lg px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="请详细描述您的使用体验、建议或遇到的问题..."
                  required
                ></textarea>
              </div>

              <div class="flex justify-end gap-3 pt-4">
                <button 
                  class="px-4 py-2 border border-primary/20 rounded-lg text-gray-300 hover:bg-primary/10 transition-tech focus-visible-outline"
                  @click="closeFeedbackModal"
                >
                  取消
                </button>
                <button 
                  class="px-4 py-2 bg-primary hover:bg-secondary text-white rounded-lg transition-tech focus-visible-outline"
                  @click="submitFeedback"
                  :disabled="!feedbackForm.content"
                >
                  提交反馈
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HelpAndFeedback',
  data() {
    return {
      showFeedbackModal: false,
      feedbackForm: {
        name: '',
        email: '',
        content: ''
      }
    }
  },
  methods: {
    showGuide() {
      // 显示使用指南
      console.log('显示使用指南');
    },
    showKeyboardShortcuts() {
      // 显示键盘快捷键
      console.log('显示键盘快捷键');
    },
    showFeedbackForm() {
      // 显示反馈表单
      this.showFeedbackModal = true;
    },
    closeFeedbackModal() {
      // 关闭反馈表单
      this.showFeedbackModal = false;
      this.resetFeedbackForm();
    },
    resetFeedbackForm() {
      // 重置反馈表单
      this.feedbackForm = {
        name: '',
        email: '',
        content: ''
      };
    },
    submitFeedback() {
      // 提交反馈
      if (!this.feedbackForm.content) {
        return;
      }
      
      // 在实际应用中，这里会将反馈发送到服务器
      console.log('提交反馈:', this.feedbackForm);
      
      // 关闭模态框并重置表单
      this.closeFeedbackModal();
      
      // 显示提交成功的提示
      alert('感谢您的反馈！');
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>