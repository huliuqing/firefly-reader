/**
 * 跨浏览器兼容性测试
 * 注意：这些测试需要在不同浏览器环境中运行
 */

describe('Cross-browser Compatibility', () => {
  test('should support modern browsers', () => {
    // 检查是否支持必要的现代浏览器特性
    expect(typeof Promise).toBe('function');
    expect(typeof fetch).toBe('function');
    expect(typeof localStorage).toBe('object');
    expect(typeof sessionStorage).toBe('object');
  });

  test('should handle missing SpeechSynthesis API gracefully', () => {
    // 保存原始API
    const originalSpeechSynthesis = window.speechSynthesis;
    const originalSpeechSynthesisUtterance = window.SpeechSynthesisUtterance;
    
    // 模拟不支持的环境
    window.speechSynthesis = undefined;
    window.SpeechSynthesisUtterance = undefined;
    
    // 动态导入speechSynthesizer模块
    jest.isolateModules(() => {
      const speechSynthesizer = require('../../src/utils/speechSynthesizer.js').default;
      expect(speechSynthesizer.isSupported()).toBe(false);
    });
    
    // 恢复原始API
    window.speechSynthesis = originalSpeechSynthesis;
    window.SpeechSynthesisUtterance = originalSpeechSynthesisUtterance;
  });

  test('should handle missing File API gracefully', () => {
    // 保存原始API
    const originalFile = window.File;
    
    // 模拟不支持的环境
    window.File = undefined;
    
    // 检查是否能正常处理
    expect(() => {
      // 动态导入相关模块
      jest.isolateModules(() => {
        require('../../src/utils/documentProcessor.js').default;
      });
    }).not.toThrow();
    
    // 恢复原始API
    window.File = originalFile;
  });

  test('should support localStorage gracefully when unavailable', () => {
    // 保存原始API
    const originalLocalStorage = window.localStorage;
    
    // 模拟不支持的环境
    Object.defineProperty(window, 'localStorage', {
      value: undefined,
      writable: true
    });
    
    // 动态导入storage模块
    jest.isolateModules(() => {
      const storage = require('../../src/utils/storage.js').default;
      
      // 测试保存设置
      expect(() => storage.saveSettings({ test: 'value' })).not.toThrow();
      
      // 测试获取设置
      expect(storage.getSettings()).toBeNull();
      
      // 测试保存文档
      expect(() => storage.saveDocument({ name: 'test' })).not.toThrow();
      
      // 测试获取文档
      expect(storage.getDocuments()).toEqual([]);
    });
    
    // 恢复原始API
    Object.defineProperty(window, 'localStorage', {
      value: originalLocalStorage,
      writable: true
    });
  });
});