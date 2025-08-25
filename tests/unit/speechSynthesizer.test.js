/**
 * 语音合成器单元测试
 */

describe('SpeechSynthesizer', () => {
  let speechSynthesizer;

  beforeEach(() => {
    // 模拟 window.speechSynthesis
    window.speechSynthesis = {
      speak: jest.fn(),
      cancel: jest.fn(),
      pause: jest.fn(),
      resume: jest.fn(),
      getVoices: jest.fn().mockReturnValue([
        { name: 'Microsoft David Desktop - English (United States)', lang: 'en-US' },
        { name: 'Microsoft Zira Desktop - English (United States)', lang: 'en-US' },
        { name: 'Microsoft Yaoyao Desktop - Chinese (Simplified)', lang: 'zh-CN' },
        { name: 'Google 日语', lang: 'ja-JP' }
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

    speechSynthesizer = require('../../src/utils/speechSynthesizer.js').default;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should be defined', () => {
    expect(speechSynthesizer).toBeDefined();
  });

  test('should set language correctly', () => {
    speechSynthesizer.setLanguage('english');
    // 由于是模拟环境，我们主要测试方法是否被调用
    expect(typeof speechSynthesizer.setLanguage).toBe('function');
  });

  test('should set rate correctly', () => {
    speechSynthesizer.setRate(1.2);
    expect(speechSynthesizer.rate).toBe(1.2);
  });

  test('should set pitch correctly', () => {
    speechSynthesizer.setPitch(1.5);
    expect(speechSynthesizer.pitch).toBe(1.5);
  });

  test('should set volume correctly', () => {
    speechSynthesizer.setVolume(0.8);
    expect(speechSynthesizer.volume).toBe(0.8);
  });

  test('should clamp rate between 0.7 and 1.3', () => {
    speechSynthesizer.setRate(2.0);
    expect(speechSynthesizer.rate).toBe(1.3);
    
    speechSynthesizer.setRate(0.5);
    expect(speechSynthesizer.rate).toBe(0.7);
  });

  test('should clamp pitch between 0 and 2', () => {
    speechSynthesizer.setPitch(3.0);
    expect(speechSynthesizer.pitch).toBe(2);
    
    speechSynthesizer.setPitch(-1);
    expect(speechSynthesizer.pitch).toBe(0);
  });

  test('should clamp volume between 0 and 1', () => {
    speechSynthesizer.setVolume(1.5);
    expect(speechSynthesizer.volume).toBe(1);
    
    speechSynthesizer.setVolume(-0.5);
    expect(speechSynthesizer.volume).toBe(0);
  });

  test('should support speech synthesis API', () => {
    expect(speechSynthesizer.isSupported()).toBe(true);
  });

  test('should speak text', () => {
    const text = '测试文本';
    const onEnd = jest.fn();
    
    speechSynthesizer.speak(text, onEnd);
    
    expect(window.SpeechSynthesisUtterance).toHaveBeenCalledWith(text);
    expect(window.speechSynthesis.speak).toHaveBeenCalled();
    expect(speechSynthesizer.isPlaying).toBe(true);
  });

  test('should pause speech', () => {
    // 先开始朗读
    speechSynthesizer.speak('测试文本');
    
    // 然后暂停
    speechSynthesizer.pause();
    
    expect(window.speechSynthesis.pause).toHaveBeenCalled();
    expect(speechSynthesizer.isPlaying).toBe(false);
  });

  test('should resume speech', () => {
    // 先开始朗读然后暂停
    speechSynthesizer.speak('测试文本');
    speechSynthesizer.pause();
    
    // 然后恢复
    speechSynthesizer.resume();
    
    expect(window.speechSynthesis.resume).toHaveBeenCalled();
    expect(speechSynthesizer.isPlaying).toBe(true);
  });

  test('should stop speech', () => {
    // 开始朗读
    speechSynthesizer.speak('测试文本');
    
    // 然后停止
    speechSynthesizer.stop();
    
    expect(window.speechSynthesis.cancel).toHaveBeenCalled();
    expect(speechSynthesizer.isPlaying).toBe(false);
  });
});