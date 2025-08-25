/**
 * 无障碍功能工具模块
 * 提供屏幕阅读器支持、键盘导航增强等功能
 */

class AccessibilityHelper {
  constructor() {
    this.speechSynthesis = window.speechSynthesis;
    this.isVoiceGuideEnabled = true;
  }

  /**
   * 语音播报文本
   * @param {string} text - 要播报的文本
   * @param {Function} onEnd - 播报结束回调函数
   */
  speak(text, onEnd) {
    if (!this.speechSynthesis || !this.isVoiceGuideEnabled) {
      return;
    }

    // 取消当前正在播报的内容
    this.speechSynthesis.cancel();

    // 创建新的语音对象
    const utterance = new SpeechSynthesisUtterance(text);
    
    // 设置语音参数
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    // 设置事件处理函数
    if (onEnd && typeof onEnd === 'function') {
      utterance.onend = onEnd;
    }
    
    // 开始播报
    this.speechSynthesis.speak(utterance);
  }

  /**
   * 停止当前语音播报
   */
  stopSpeaking() {
    if (this.speechSynthesis) {
      this.speechSynthesis.cancel();
    }
  }

  /**
   * 设置语音引导开关
   * @param {boolean} enabled - 是否启用语音引导
   */
  setVoiceGuide(enabled) {
    this.isVoiceGuideEnabled = enabled;
  }

  /**
   * 检查是否支持Web Speech API
   * @returns {boolean} 是否支持
   */
  isSupported() {
    return !!window.speechSynthesis;
  }

  /**
   * 为元素添加焦点可见性增强
   * @param {HTMLElement} element - 目标元素
   */
  enhanceFocusVisibility(element) {
    if (element) {
      element.classList.add('focus-visible-enhanced');
    }
  }

  /**
   * 为元素添加屏幕阅读器友好的标签
   * @param {HTMLElement} element - 目标元素
   * @param {string} label - 标签文本
   */
  setScreenReaderLabel(element, label) {
    if (element && label) {
      element.setAttribute('aria-label', label);
    }
  }

  /**
   * 为元素添加描述信息
   * @param {HTMLElement} element - 目标元素
   * @param {string} description - 描述文本
   */
  setScreenReaderDescription(element, description) {
    if (element && description) {
      const descId = 'sr-desc-' + Math.random().toString(36).substr(2, 9);
      element.setAttribute('aria-describedby', descId);
      
      // 创建描述元素
      let descElement = document.getElementById(descId);
      if (!descElement) {
        descElement = document.createElement('div');
        descElement.id = descId;
        descElement.className = 'sr-only';
        descElement.textContent = description;
        document.body.appendChild(descElement);
      }
    }
  }
}

// 导出无障碍助手实例
export default new AccessibilityHelper();