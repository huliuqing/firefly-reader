/**
 * 性能测试
 */

import documentProcessor from '../../src/utils/documentProcessor.js';
import speechSynthesizer from '../../src/utils/speechSynthesizer.js';

describe('Performance Tests', () => {
  beforeEach(() => {
    // 模拟 window.speechSynthesis
    window.speechSynthesis = {
      speak: jest.fn(),
      cancel: jest.fn(),
      pause: jest.fn(),
      resume: jest.fn(),
      getVoices: jest.fn().mockReturnValue([
        { name: 'Microsoft David Desktop - English (United States)', lang: 'en-US' },
        { name: 'Microsoft Zira Desktop - English (United States)', lang: 'en-US' }
      ]),
      onvoiceschanged: null
    };

    // 模拟 SpeechSynthesisUtterance
    window.SpeechSynthesisUtterance = jest.fn().mockImplementation((text) => ({
      text,
      lang: 'zh-CN',
      voice: null,
      volume: 1,
      rate: 1,
      pitch: 1,
      onstart: null,
      onend: null,
      onerror: null
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should process documents within acceptable time', async () => {
    // 创建模拟大文件
    const largeFile = {
      name: 'large-document.pdf',
      size: 10 * 1024 * 1024, // 10MB
      type: 'application/pdf'
    };

    const startTime = performance.now();
    const result = await documentProcessor.process(largeFile);
    const endTime = performance.now();
    
    const processingTime = endTime - startTime;
    
    // 处理时间应该在合理范围内（这里设置为5秒）
    expect(processingTime).toBeLessThan(5000);
    
    expect(result).toHaveProperty('success', true);
  }, 10000); // 增加超时时间到10秒

  test('should handle speech synthesis efficiently', async () => {
    const longText = '这是很长的文本内容，用于测试语音合成的性能。'.repeat(50);
    
    const startTime = performance.now();
    
    speechSynthesizer.speak(longText, () => {
      const endTime = performance.now();
      const synthesisTime = endTime - startTime;
      
      // 语音合成初始化应该很快
      expect(synthesisTime).toBeLessThan(100);
    });
    
    // 等待语音合成完成
    await new Promise(resolve => setTimeout(resolve, 200));
  });

  test('should maintain responsive UI during processing', async () => {
    // 模拟同时处理多个文件
    const files = Array.from({ length: 5 }, (_, i) => ({
      name: `document-${i}.pdf`,
      size: 1024 * 1024, // 1MB
      type: 'application/pdf'
    }));

    // 记录开始时间
    const startTime = performance.now();
    
    // 同时处理多个文件
    const promises = files.map(file => documentProcessor.process(file));
    await Promise.all(promises);
    
    const endTime = performance.now();
    const totalTime = endTime - startTime;
    
    // 处理5个文件的总时间应该在合理范围内
    expect(totalTime).toBeLessThan(10000);
  }, 15000); // 设置超时时间为15秒
});