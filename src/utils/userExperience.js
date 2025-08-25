/**
 * 用户体验优化工具模块
 * 提供界面交互优化、性能优化和用户体验增强功能
 */

class UserExperienceOptimizer {
  constructor() {
    this.isNightMode = false;
    this.isAutoPlayEnabled = true;
    this.animationEnabled = true;
    this.performanceMode = 'balanced'; // 'performance' | 'balanced' | 'quality'
  }

  /**
   * 优化语音合成的自然度
   * @param {string} text - 要优化的文本
   * @returns {string} 优化后的文本
   */
  optimizeSpeechText(text) {
    if (!text) return text;

    // 添加适当的停顿符号以提高语音自然度
    return text
      // 在句号、问号、感叹号后添加短暂停顿
      .replace(/([。！？?!])\s*/g, '$1\PauseShort ')
      // 在逗号、分号后添加轻微停顿
      .replace(/([,，;；])\s*/g, '$1\PauseTiny ')
      // 在段落结尾添加较长停顿
      .replace(/(\n\s*){2,}/g, '\n\PauseLong\n');
  }

  /**
   * 平滑滚动到指定元素
   * @param {string} elementId - 元素ID
   * @param {number} duration - 滚动持续时间（毫秒）
   */
  smoothScrollTo(elementId, duration = 500) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = this.ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  }

  /**
   * 缓动函数
   * @param {number} t - 当前时间
   * @param {number} b - 起始值
   * @param {number} c - 变化量
   * @param {number} d - 持续时间
   * @returns {number} 计算后的值
   */
  ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  /**
   * 切换夜间模式
   * @param {boolean} enable - 是否启用夜间模式
   */
  toggleNightMode(enable) {
    this.isNightMode = enable;
    
    if (enable) {
      document.body.classList.add('night-mode');
      document.body.classList.remove('day-mode');
    } else {
      document.body.classList.remove('night-mode');
      document.body.classList.add('day-mode');
    }
    
    // 保存设置到本地存储
    try {
      localStorage.setItem('nightMode', enable.toString());
    } catch (e) {
      console.warn('无法保存夜间模式设置到本地存储');
    }
  }

  /**
   * 从本地存储加载夜间模式设置
   * @returns {boolean} 是否启用夜间模式
   */
  loadNightModeSetting() {
    try {
      const savedSetting = localStorage.getItem('nightMode');
      if (savedSetting !== null) {
        const enable = savedSetting === 'true';
        this.toggleNightMode(enable);
        return enable;
      }
    } catch (e) {
      console.warn('无法从本地存储加载夜间模式设置');
    }
    
    return false;
  }

  /**
   * 优化文档处理性能
   * @param {Function} processorFunction - 文档处理函数
   * @param {Object} file - 文件对象
   * @returns {Promise} 处理结果
   */
  async optimizeDocumentProcessing(processorFunction, file) {
    // 根据性能模式调整处理策略
    switch (this.performanceMode) {
      case 'performance':
        // 性能优先模式 - 分块处理大文件
        return await this.chunkedProcessing(processorFunction, file);
      case 'quality':
        // 质量优先模式 - 完整处理
        return await processorFunction(file);
      case 'balanced':
      default:
        // 平衡模式 - 根据文件大小选择处理方式
        if (file.size > 5 * 1024 * 1024) { // 大于5MB
          return await this.chunkedProcessing(processorFunction, file);
        }
        return await processorFunction(file);
    }
  }

  /**
   * 分块处理大文件
   * @param {Function} processorFunction - 文档处理函数
   * @param {Object} file - 文件对象
   * @returns {Promise} 处理结果
   */
  async chunkedProcessing(processorFunction, file) {
    // 这里可以实现分块处理逻辑
    // 为了简化，我们直接调用处理器函数
    // 在实际应用中，可以将大文件分块处理以避免阻塞UI
    return await processorFunction(file);
  }

  /**
   * 设置性能模式
   * @param {string} mode - 性能模式 ('performance' | 'balanced' | 'quality')
   */
  setPerformanceMode(mode) {
    if (['performance', 'balanced', 'quality'].includes(mode)) {
      this.performanceMode = mode;
    }
  }

  /**
   * 获取性能模式
   * @returns {string} 当前性能模式
   */
  getPerformanceMode() {
    return this.performanceMode;
  }

  /**
   * 显示临时提示信息
   * @param {string} message - 提示信息
   * @param {string} type - 提示类型 ('info' | 'success' | 'warning' | 'error')
   * @param {number} duration - 显示持续时间（毫秒）
   */
  showToast(message, type = 'info', duration = 3000) {
    // 创建提示元素
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    
    // 添加样式
    Object.assign(toast.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 20px',
      borderRadius: '8px',
      color: 'white',
      backgroundColor: this.getToastColor(type),
      zIndex: '9999',
      opacity: '0',
      transform: 'translateY(-20px)',
      transition: 'opacity 0.3s, transform 0.3s',
      maxWidth: '300px',
      wordWrap: 'break-word'
    });
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 10);
    
    // 自动隐藏
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }

  /**
   * 根据提示类型获取颜色
   * @param {string} type - 提示类型
   * @returns {string} 颜色值
   */
  getToastColor(type) {
    switch (type) {
      case 'success':
        return '#10B981'; // 绿色
      case 'warning':
        return '#F59E0B'; // 黄色
      case 'error':
        return '#EF4444'; // 红色
      case 'info':
      default:
        return '#7272AA'; // 紫色
    }
  }

  /**
   * 防抖函数
   * @param {Function} func - 要防抖的函数
   * @param {number} wait - 等待时间（毫秒）
   * @returns {Function} 防抖后的函数
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * 节流函数
   * @param {Function} func - 要节流的函数
   * @param {number} limit - 限制时间（毫秒）
   * @returns {Function} 节流后的函数
   */
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// 导出用户体验优化器实例
export default new UserExperienceOptimizer();