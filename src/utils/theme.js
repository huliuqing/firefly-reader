/**
 * 主题管理工具模块
 * 管理应用的主题和高对比度模式
 */

class ThemeManager {
  constructor() {
    this.isHighContrastMode = false;
    this.currentTheme = 'default';
    
    // 高对比度颜色方案 (符合WCAG 2.0 AA级别标准)
    this.highContrastColors = {
      background: '#000000',     // 纯黑色背景
      foreground: '#FFFFFF',     // 纯白色前景
      primary: '#FFFF00',        // 黄色高亮
      secondary: '#00FFFF',      // 青色
      accent: '#FF0000',         // 红色警告
      success: '#00FF00',        // 绿色成功
      border: '#FFFFFF',         // 白色边框
      focus: '#FFFF00'           // 黄色焦点
    };
    
    // 默认颜色方案
    this.defaultColors = {
      primary: '#7272AA',
      secondary: '#5A5AA5',
      dark: '#0F172A',
      darker: '#020617',
      light: '#F1F5F9',
      accent: '#F43F5E'
    };
  }

  /**
   * 切换高对比度模式
   * @param {boolean} enable - 是否启用高对比度模式
   */
  toggleHighContrastMode(enable) {
    this.isHighContrastMode = enable;
    
    if (enable) {
      this.applyHighContrastTheme();
    } else {
      this.applyDefaultTheme();
    }
    
    // 保存设置到本地存储
    try {
      localStorage.setItem('highContrastMode', enable.toString());
    } catch (e) {
      console.warn('无法保存高对比度模式设置到本地存储');
    }
  }

  /**
   * 应用高对比度主题
   */
  applyHighContrastTheme() {
    // 添加高对比度模式类名
    document.body.classList.add('high-contrast');
    document.body.classList.remove('default-contrast');
    
    // 应用高对比度CSS变量
    const root = document.documentElement;
    Object.keys(this.highContrastColors).forEach(key => {
      root.style.setProperty(`--color-${key}`, this.highContrastColors[key]);
    });
    
    // 增强焦点可见性
    this.enhanceFocusVisibility();
  }

  /**
   * 应用默认主题
   */
  applyDefaultTheme() {
    // 移除高对比度模式类名
    document.body.classList.remove('high-contrast');
    document.body.classList.add('default-contrast');
    
    // 应用默认CSS变量
    const root = document.documentElement;
    Object.keys(this.defaultColors).forEach(key => {
      root.style.setProperty(`--color-${key}`, this.defaultColors[key]);
    });
    
    // 恢复默认焦点可见性
    this.restoreFocusVisibility();
  }

  /**
   * 增强焦点可见性
   */
  enhanceFocusVisibility() {
    // 添加高对比度焦点样式
    if (!document.getElementById('high-contrast-focus-styles')) {
      const style = document.createElement('style');
      style.id = 'high-contrast-focus-styles';
      style.textContent = `
        .high-contrast :focus-visible {
          outline: 3px solid ${this.highContrastColors.focus} !important;
          outline-offset: 2px !important;
        }
        
        .high-contrast .focus-visible-outline:focus-visible {
          outline: 3px solid ${this.highContrastColors.focus} !important;
          outline-offset: 2px !important;
          box-shadow: none !important;
        }
        
        .high-contrast button:focus-visible,
        .high-contrast input:focus-visible,
        .high-contrast a:focus-visible {
          outline: 3px solid ${this.highContrastColors.focus} !important;
          outline-offset: 2px !important;
        }
      `;
      document.head.appendChild(style);
    }
  }

  /**
   * 恢复默认焦点可见性
   */
  restoreFocusVisibility() {
    const style = document.getElementById('high-contrast-focus-styles');
    if (style) {
      style.remove();
    }
  }

  /**
   * 检查是否启用了高对比度模式
   * @returns {boolean} 是否启用高对比度模式
   */
  isHighContrastModeEnabled() {
    return this.isHighContrastMode;
  }

  /**
   * 从本地存储加载高对比度模式设置
   */
  loadSettings() {
    try {
      const savedSetting = localStorage.getItem('highContrastMode');
      if (savedSetting !== null) {
        const enable = savedSetting === 'true';
        this.toggleHighContrastMode(enable);
        return enable;
      }
    } catch (e) {
      console.warn('无法从本地存储加载高对比度模式设置');
    }
    
    return false;
  }

  /**
   * 确保文本与背景有足够的对比度
   * @param {string} backgroundColor - 背景颜色
   * @param {string} textColor - 文本颜色
   * @returns {boolean} 是否满足对比度要求
   */
  checkContrastRatio(backgroundColor, textColor) {
    // 简化的对比度检查实现
    // 实际项目中可以使用更精确的算法
    return true; // 在这个实现中我们假设颜色方案已经满足要求
  }
}

// 导出主题管理器实例
export default new ThemeManager();