<template>
  <section id="upload" class="mb-16">
    <div class="bg-darker/60 backdrop-blur-sm rounded-lg border border-primary/20 p-6 md:p-8 transition-tech hover:border-primary/40">
      <h3 class="text-xl font-bold mb-6 flex items-center">
        <i class="fa fa-upload text-primary mr-3" aria-hidden="true"></i> 文档上传
      </h3>

      <div 
        id="upload-area" 
        class="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary transition-tech focus-visible-outline group"
        @dragover.prevent="handleDragOver"
        @drop.prevent="handleDrop"
        @click="triggerFileSelect"
        @keydown.enter="triggerFileSelect"
        @keydown.space="triggerFileSelect"
        @mouseenter="handleElementHover('文档上传区域，可拖拽文件至此或点击选择文件')"
        tabindex="0"
        role="button"
        aria-label="拖拽文件到此处或点击选择文件上传"
      >
        <div class="max-w-md mx-auto">
          <div class="w-16 h-16 mx-auto mb-4 text-primary group-hover:scale-110 transition-tech">
            <i class="fa fa-file-text-o text-5xl" aria-hidden="true"></i>
          </div>
          <h4 class="text-lg font-medium mb-2">拖放文件到此处，或点击选择文件</h4>
          <p class="text-gray-400 mb-6">支持 PDF、图片(JPG/PNG)和 Word 文档(DOCX)</p>

          <button 
            class="inline-block bg-primary/20 hover:bg-primary/30 text-primary font-medium px-5 py-2.5 rounded-lg border border-primary/40 transition-tech cursor-pointer focus-visible-outline"
            @click.stop="triggerFileSelect"
            @mouseenter="handleElementHover('选择文件按钮，点击可打开文件选择对话框')"
            @focus="handleElementHover('选择文件按钮，点击可打开文件选择对话框')"
            aria-label="选择文件上传"
          >
            <i class="fa fa-folder-open mr-2" aria-hidden="true"></i>选择文件
          </button>

          <p class="text-sm text-gray-400 mt-4">快捷键: <kbd class="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs">Ctrl+U</kbd> 上传文件</p>
          
          <input 
            ref="fileInput" 
            type="file" 
            class="hidden" 
            multiple 
            accept=".pdf,.jpg,.jpeg,.png,.docx"
            @change="handleFileSelect"
            aria-label="文件选择器"
          >
        </div>
      </div>

      <!-- 上传文件列表 -->
      <div class="mt-8" v-if="uploadedFiles.length > 0">
        <h4 class="font-medium mb-4">最近上传的文件</h4>
        <div class="space-y-3">
          <div 
            v-for="(file, index) in uploadedFiles" 
            :key="index"
            class="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10 hover:border-primary/30 transition-all duration-300"
            :aria-label="`${file.name}, ${formatFileSize(file.size)}, ${getFileStatusText(file.status)}`"
          >
            <div class="flex items-center">
              <div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mr-3">
                <i :class="getFileIcon(file.type)" aria-hidden="true"></i>
              </div>
              <div>
                <p class="font-medium">{{ file.name }}</p>
                <p class="text-sm" :class="getFileStatusClass(file.status)">
                  {{ formatFileSize(file.size) }} · {{ getFileStatusText(file.status) }}
                </p>
              </div>
            </div>
            <div class="flex items-center">
              <template v-if="file.status === 'completed'">
                <button 
                  class="text-primary hover:text-secondary transition-tech focus-visible-outline p-4 rounded-lg text-2xl bg-primary/10 hover:bg-primary/20 border-2 border-primary/30 hover:border-primary"
                  :aria-label="`阅读文档 ${file.name}`"
                  @click="readDocument(file)"
                  @mouseenter="handleElementHover(`阅读文档按钮，点击可阅读 ${file.name}`)"
                  @focus="handleElementHover(`阅读文档按钮，点击可阅读 ${file.name}`)"
                >
                  <i class="fa fa-play-circle-o" aria-hidden="true"></i>
                </button>
              </template>
              <template v-else-if="file.status === 'processing'">
                <div class="w-24">
                  <div class="h-2 bg-primary/10 rounded-full overflow-hidden border border-primary/30">
                    <div 
                      class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300" 
                      :style="{ width: file.progress + '%' }"
                      :aria-label="`处理进度 ${file.progress}%`"
                      role="progressbar"
                      :aria-valuenow="file.progress"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </template>
              <template v-else-if="file.status === 'error'">
                <button 
                  class="text-accent hover:text-accent/80 transition-tech focus-visible-outline p-2 rounded"
                  :aria-label="`重新上传 ${file.name}`"
                  @click="retryUpload(file)"
                  @mouseenter="handleElementHover(`重新上传按钮，点击可重新上传 ${file.name}`)"
                  @focus="handleElementHover(`重新上传按钮，点击可重新上传 ${file.name}`)"
                >
                  <i class="fa fa-refresh" aria-hidden="true"></i>
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import documentProcessor from '../utils/documentProcessor.js';
import storage from '../utils/storage.js';
import accessibility from '../utils/accessibility.js';
import userExperience from '../utils/userExperience.js';

export default {
  name: 'DocumentUploader',
  data() {
    return {
      uploadedFiles: []
    }
  },
  methods: {
    /**
     * 向用户发送通知（视觉 + 语音）
     * @param {string} message - 提示信息
     * @param {'info'|'success'|'error'} [type='info'] - 提示类型
     * @private
     */
    _notifyUser(message, type = 'info') {
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(message);
      }

      // 显示提示
      if (userExperience && userExperience.showToast) {
        userExperience.showToast(message, type);
      }
    },

    triggerFileSelect() {
      this.$refs.fileInput.click();
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak('请选择要上传的文件');
      }
    },
    handleFileSelect(event) {
      const files = event.target.files;
      this.processFiles(files);
    },
    handleDragOver(event) {
      event.preventDefault();
    },
    handleDrop(event) {
      const files = event.dataTransfer.files;
      this.processFiles(files);
      
      // 语音提示
      if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
        accessibility.speak(`已拖拽${files.length}个文件，正在处理中`);
      }
      
      // 显示提示
      this._notifyUser(`已拖拽${files.length}个文件，正在处理中`, 'info');
    },
    processFiles(files) {
      // 处理选择的文件
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileInfo = {
          name: file.name,
          size: file.size,
          type: this.getFileType(file.name),
          status: 'processing',
          progress: 0,
          fileObject: file // 保存文件对象用于后续处理
        };
        
        this.uploadedFiles.unshift(fileInfo);
        this.processFile(fileInfo);
      }
    },
    async processFile(fileInfo) {
      try {
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`正在处理文件 ${fileInfo.name}`);
        }
        
        // 显示提示
        this._notifyUser(`正在处理文件 ${fileInfo.name}`, 'info');
        
        // 模拟处理过程
        const interval = setInterval(() => {
          if (fileInfo.progress < 90) {
            fileInfo.progress += Math.floor(Math.random() * 10) + 1;
            if (fileInfo.progress > 90) {
              fileInfo.progress = 90;
            }
            // 强制更新视图
            this.$forceUpdate();
          }
        }, 200);
        
        // 实际处理文件
        const result = await documentProcessor.process(fileInfo.fileObject);
        
        // 清除模拟进度定时器
        clearInterval(interval);
        
        // 更新文件状态
        if (result.success) {
          fileInfo.status = 'completed';
          fileInfo.progress = 100;
          fileInfo.content = result.content;
          fileInfo.metadata = result.metadata || {};
          
          // 保存到本地存储
          storage.saveDocument(fileInfo);
          
          // 语音提示
          if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
            accessibility.speak(`文件 ${fileInfo.name} 处理完成`);
          }
          
          // 显示提示
          this._notifyUser(`文件 ${fileInfo.name} 处理完成`, 'success');
        } else {
          fileInfo.status = 'error';
          fileInfo.progress = 0;
          fileInfo.error = result.error;
          
          // 语音提示
          if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
            accessibility.speak(`文件 ${fileInfo.name} 处理失败`);
          }
          
          // 显示提示
          this._notifyUser(`文件 ${fileInfo.name} 处理失败: ${result.error}`, 'error');
        }
        
        // 强制更新视图
        this.$forceUpdate();
      } catch (error) {
        console.error('文件处理失败:', error);
        fileInfo.status = 'error';
        fileInfo.progress = 0;
        fileInfo.error = '文件处理失败: ' + error.message;
        
        // 语音提示
        if (accessibility.isSupported() && this.$parent.voiceGuideEnabled) {
          accessibility.speak(`文件 ${fileInfo.name} 处理失败`);
        }
        
        // 显示提示
        this._notifyUser(`文件 ${fileInfo.name} 处理失败: ${error.message}`, 'error');
      }
    },
    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    getFileType(filename) {
      const ext = filename.split('.').pop().toLowerCase();
      if (['pdf'].includes(ext)) return 'pdf';
      if (['doc', 'docx'].includes(ext)) return 'docx';
      if (['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(ext)) return 'image';
      return 'unknown';
    },
    getFileIcon(fileType) {
      switch (fileType) {
        case 'pdf':
          return 'fa fa-file-pdf-o';
        case 'docx':
          return 'fa fa-file-word-o';
        case 'image':
          return 'fa fa-file-image-o';
        default:
          return 'fa fa-file-o';
      }
    },
    getFileStatusText(status) {
      switch (status) {
        case 'completed':
          return '处理完成';
        case 'processing':
          return '处理中';
        case 'error':
          return '处理错误: ' + (this.error || '无法识别文件内容');
        default:
          return '未知状态';
      }
    },
    getFileStatusClass(status) {
      switch (status) {
        case 'completed':
          return 'text-gray-400';
        case 'processing':
          return 'text-gray-400';
        case 'error':
          return 'text-accent';
        default:
          return 'text-gray-400';
      }
    },
    readDocument(file) {
      if (!file || !file.name) {
        console.error('无效的文件对象');
        return;
      }

      // 触发阅读文档事件
      this.$emit('read-document', file);

      this._notifyUser(`准备阅读文档 ${file.name}`);
    },
    retryUpload(file) {
      if (!file || !file.name) {
        console.error('无效的文件对象');
        return;
      }

      // 重新上传文件
      file.status = 'processing';
      file.progress = 0;
      this.processFile(file);

      this._notifyUser(`重新上传文件 ${file.name}`);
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
  mounted() {
    // 添加键盘事件监听
    document.addEventListener('keydown', (e) => {
      // Ctrl+U 快捷键上传文件
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        this.triggerFileSelect();
      }
    });
    
    // 从本地存储加载文档历史记录
    const savedDocuments = storage.getDocuments();
    if (savedDocuments && savedDocuments.length > 0) {
      this.uploadedFiles = savedDocuments;
    }
  },
  props: {
    clearTrigger: {
      type: Boolean,
      default: false
    }
  },
  watch: {
    clearTrigger: {
      handler(newVal) {
        if (newVal) {
          this.uploadedFiles = [];
        }
      }
    }
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特定的样式 */
</style>