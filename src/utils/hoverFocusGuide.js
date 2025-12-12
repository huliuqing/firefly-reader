/**
 * 鼠标悬停和焦点聚焦语音引导工具模块
 * 实现当用户鼠标悬停或键盘聚焦在界面元素上时的语音播报功能
 */

import accessibility from './accessibility.js';

class HoverFocusGuide {
  constructor() {
    // 存储当前正在播报的内容，用于避免重复播报
    this.currentlyAnnounced = '';
    // 存储播报队列，用于处理快速切换的情况
    this.announcementQueue = [];
    // 防抖延时ID
    this.debounceTimer = null;
    // 防抖延时时间（毫秒）
    this.debounceDelay = 200;
  }

  /**
   * 初始化鼠标悬停和焦点聚焦语音引导功能
   */
  init() {
    // 添加全局事件监听器
    this.addEventListeners();
  }

  /**
   * 添加事件监听器
   */
  addEventListeners() {
    // 使用事件委托，在document上监听鼠标悬停和焦点事件
    document.addEventListener('mouseover', (event) => {
      this.handleMouseOver(event);
    });

    document.addEventListener('focusin', (event) => {
      this.handleFocusIn(event);
    });

    // 监听焦点离开事件，用于清理
    document.addEventListener('focusout', (event) => {
      this.handleFocusOut(event);
    });
  }

  /**
   * 处理鼠标悬停事件
   * @param {MouseEvent} event - 鼠标事件对象
   */
  handleMouseOver(event) {
    const target = event.target;
    
    // 获取需要播报的文本
    const announcement = this.getElementAnnouncement(target);
    
    // 如果有需要播报的文本，则进行播报
    if (announcement && announcement !== this.currentlyAnnounced) {
      this.announce(announcement);
    }
  }

  /**
   * 处理焦点进入事件
   * @param {FocusEvent} event - 焦点事件对象
   */
  handleFocusIn(event) {
    const target = event.target;
    
    // 获取需要播报的文本
    const announcement = this.getElementAnnouncement(target);
    
    // 如果有需要播报的文本，则进行播报
    if (announcement && announcement !== this.currentlyAnnounced) {
      this.announce(announcement);
    }
  }

  /**
   * 处理焦点离开事件
   * @param {FocusEvent} event - 焦点事件对象
   */
  handleFocusOut(event) {
    // 可以在这里添加焦点离开时的处理逻辑
    // 比如清除当前播报内容等
  }

  /**
   * 获取元素应该播报的文本
   * @param {HTMLElement} element - 目标元素
   * @returns {string|null} 应该播报的文本，如果没有则返回null
   */
  getElementAnnouncement(element) {
    // 检查元素是否有自定义的语音播报文本
    if (element.dataset.voiceLabel) {
      return element.dataset.voiceLabel;
    }

    // 检查元素是否有aria-label属性
    const ariaLabel = element.getAttribute('aria-label');
    if (ariaLabel) {
      return ariaLabel;
    }

    // 检查元素是否有title属性
    const title = element.getAttribute('title');
    if (title) {
      return title;
    }

    // 根据元素类型生成适当的播报文本
    if (element.tagName === 'BUTTON') {
      // 对于按钮，使用按钮文本加上"按钮"
      const buttonText = element.textContent.trim();
      if (buttonText) {
        return `${buttonText}按钮`;
      }
      return '按钮';
    } else if (element.tagName === 'A' && element.href) {
      // 对于链接，使用链接文本加上"链接"
      const linkText = element.textContent.trim();
      if (linkText) {
        return `${linkText}链接`;
      }
      return '链接';
    } else if (element.tagName === 'INPUT') {
      // 对于输入框，根据类型生成播报文本
      const inputType = element.type || 'text';
      const inputLabel = element.placeholder || '输入框';
      return `${inputLabel}${this.getInputTypeDescription(inputType)}`;
    } else if (element.tagName === 'SELECT') {
      return '下拉选择框';
    } else if (element.tagName === 'TEXTAREA') {
      return '多行文本输入框';
    }

    // 如果以上条件都不满足，返回null表示不需要播报
    return null;
  }

  /**
   * 获取输入框类型的描述
   * @param {string} type - 输入框类型
   * @returns {string} 类型描述
   */
  getInputTypeDescription(type) {
    const typeDescriptions = {
      'text': '文本输入框',
      'password': '密码输入框',
      'email': '邮箱输入框',
      'number': '数字输入框',
      'tel': '电话号码输入框',
      'search': '搜索框',
      'url': '网址输入框',
      'file': '文件选择框'
    };

    return typeDescriptions[type] || '输入框';
  }

  /**
   * 播报文本
   * @param {string} text - 要播报的文本
   */
  announce(text) {
    // 如果文本为空或语音引导未启用，则直接返回
    if (!text || !accessibility.isVoiceGuideEnabled) {
      return;
    }

    // 防抖处理：200毫秒内只播报最新的内容
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      // 检查浏览器是否支持Web Speech API
      if (!accessibility.isSupported()) {
        console.warn('浏览器不支持Web Speech API');
        return;
      }

      // 避免重复播报相同内容
      if (text === this.currentlyAnnounced) {
        return;
      }

      // 更新当前播报内容
      this.currentlyAnnounced = text;

      // 使用现有的无障碍工具进行播报
      accessibility.announce(text);
    }, this.debounceDelay);
  }

  /**
   * 设置防抖延时
   * @param {number} delay - 延时时间（毫秒）
   */
  setDebounceDelay(delay) {
    this.debounceDelay = delay;
  }
}

// 导出HoverFocusGuide实例
export default new HoverFocusGuide();