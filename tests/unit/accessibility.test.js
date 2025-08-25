/**
 * 无障碍功能单元测试
 */

import accessibility from '../../src/utils/accessibility.js';

describe('AccessibilityHelper', () => {
  let originalSpeechSynthesis;

  beforeEach(() => {
    // 保存原始的 speechSynthesis 对象
    originalSpeechSynthesis = window.speechSynthesis;
    
    // 模拟 speechSynthesis 对象
    window.speechSynthesis = {
      speak: jest.fn(),
      cancel: jest.fn(),
      pause: jest.fn(),
      resume: jest.fn(),
      getVoices: jest.fn().mockReturnValue([
        { name: 'Microsoft David Desktop - English (United States)', lang: 'en-US' },
        { name: 'Microsoft Zira Desktop - English (United States)', lang: 'en-US' }
      ]),
      onvoiceschanged: null,
      speaking: false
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
    // 恢复原始的 speechSynthesis 对象
    window.speechSynthesis = originalSpeechSynthesis;
    jest.clearAllMocks();
  });

  test('should be defined', () => {
    expect(accessibility).toBeDefined();
  });

  test('should speak text when voice guide is enabled', () => {
    accessibility.setVoiceGuide(true);
    const text = '测试文本';
    const onEnd = jest.fn();
    
    accessibility.speak(text, onEnd);
    
    expect(window.SpeechSynthesisUtterance).toHaveBeenCalledWith(text);
    expect(window.speechSynthesis.speak).toHaveBeenCalled();
  });

  test('should not speak text when voice guide is disabled', () => {
    accessibility.setVoiceGuide(false);
    const text = '测试文本';
    const onEnd = jest.fn();
    
    accessibility.speak(text, onEnd);
    
    expect(window.SpeechSynthesisUtterance).not.toHaveBeenCalled();
    expect(window.speechSynthesis.speak).not.toHaveBeenCalled();
  });

  test('should stop speaking', () => {
    accessibility.stopSpeaking();
    
    expect(window.speechSynthesis.cancel).toHaveBeenCalled();
  });

  test('should set voice guide correctly', () => {
    accessibility.setVoiceGuide(true);
    expect(accessibility.isVoiceGuideEnabled).toBe(true);
    
    accessibility.setVoiceGuide(false);
    expect(accessibility.isVoiceGuideEnabled).toBe(false);
  });

  test('should check if supported correctly', () => {
    expect(accessibility.isSupported()).toBe(true);
    
    // 测试不支持的情况
    const original = window.speechSynthesis;
    window.speechSynthesis = undefined;
    expect(accessibility.isSupported()).toBe(false);
    window.speechSynthesis = original;
  });

  test('should enhance focus visibility', () => {
    document.body.innerHTML = '<div id="test-element"></div>';
    const element = document.getElementById('test-element');
    
    accessibility.enhanceFocusVisibility(element);
    
    expect(element.classList.contains('focus-visible-enhanced')).toBe(true);
  });

  test('should set screen reader label', () => {
    document.body.innerHTML = '<div id="test-element"></div>';
    const element = document.getElementById('test-element');
    const label = '测试标签';
    
    accessibility.setScreenReaderLabel(element, label);
    
    expect(element.getAttribute('aria-label')).toBe(label);
  });

  test('should set screen reader description', () => {
    document.body.innerHTML = '<div id="test-element"></div>';
    const element = document.getElementById('test-element');
    const description = '测试描述';
    
    accessibility.setScreenReaderDescription(element, description);
    
    expect(element.getAttribute('aria-describedby')).toBeTruthy();
    const descId = element.getAttribute('aria-describedby');
    const descElement = document.getElementById(descId);
    expect(descElement).toBeTruthy();
    expect(descElement.textContent).toBe(description);
  });
});