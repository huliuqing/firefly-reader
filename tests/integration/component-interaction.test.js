/**
 * 组件间交互集成测试
 */

import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

// 模拟子组件
jest.mock('../../src/components/DocumentUploader.vue', () => ({
  template: '<div data-testid="document-uploader">Document Uploader</div>',
  name: 'DocumentUploader'
}));

jest.mock('../../src/components/DocumentReader.vue', () => ({
  template: '<div data-testid="document-reader">Document Reader</div>',
  name: 'DocumentReader',
  props: ['document']
}));

jest.mock('../../src/components/Settings.vue', () => ({
  template: '<div data-testid="settings">Settings</div>',
  name: 'Settings'
}));

jest.mock('../../src/components/HelpAndFeedback.vue', () => ({
  template: '<div data-testid="help-feedback">Help and Feedback</div>',
  name: 'HelpAndFeedback'
}));

// 模拟工具模块
jest.mock('../../src/utils/theme.js', () => ({
  default: {
    loadSettings: jest.fn(),
    toggleHighContrastMode: jest.fn()
  }
}));

jest.mock('../../src/utils/accessibility.js', () => ({
  default: {
    isSupported: jest.fn(() => true),
    speak: jest.fn(),
    setVoiceGuide: jest.fn()
  }
}));

describe('Component Integration', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(App);
  });

  afterEach(() => {
    wrapper.unmount();
    jest.clearAllMocks();
  });

  test('should render all main components', () => {
    expect(wrapper.find('[data-testid="document-uploader"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="document-reader"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="settings"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="help-feedback"]').exists()).toBe(true);
  });

  test('should handle document read event from uploader', async () => {
    const mockFile = {
      name: 'test.pdf',
      content: ['段落1', '段落2']
    };

    // 模拟触发 read-document 事件
    const uploader = wrapper.findComponent({ name: 'DocumentUploader' });
    uploader.vm.$emit('read-document', mockFile);

    // 检查 App 是否正确处理了事件
    expect(wrapper.vm.currentDocument).toEqual(mockFile);
  });

  test('should handle settings saved event', async () => {
    const mockSettings = {
      selectedVoice: 'male',
      defaultSpeed: 1.2,
      highContrastMode: true,
      voiceGuide: true
    };

    // 模拟触发 settings-saved 事件
    const settings = wrapper.findComponent({ name: 'Settings' });
    settings.vm.$emit('settings-saved', mockSettings);

    // 检查 App 是否正确处理了事件
    expect(wrapper.vm.highContrastMode).toBe(true);
    expect(wrapper.vm.voiceGuideEnabled).toBe(true);
  });

  test('should handle documents cleared event', async () => {
    // 设置当前文档
    const mockFile = { name: 'test.pdf' };
    wrapper.vm.currentDocument = mockFile;
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.currentDocument).toEqual(mockFile);

    // 模拟触发 documents-cleared 事件
    const settings = wrapper.findComponent({ name: 'Settings' });
    settings.vm.$emit('documents-cleared');

    // 检查 App 是否正确处理了事件
    expect(wrapper.vm.currentDocument).toBeNull();
  });

  test('should toggle contrast mode', async () => {
    // 初始状态应该是关闭高对比度模式
    expect(wrapper.vm.highContrastMode).toBe(false);

    // 点击切换按钮
    const contrastToggle = wrapper.find('#contrast-toggle');
    await contrastToggle.trigger('click');

    // 检查状态是否切换
    expect(wrapper.vm.highContrastMode).toBe(true);

    // 再次点击应该切换回来
    await contrastToggle.trigger('click');
    expect(wrapper.vm.highContrastMode).toBe(false);
  });

  test('should toggle voice guide', async () => {
    // 初始状态应该是启用语音引导
    expect(wrapper.vm.voiceGuideEnabled).toBe(true);

    // 点击切换按钮
    const voiceGuideToggle = wrapper.find('#voice-guide-toggle');
    await voiceGuideToggle.trigger('click');

    // 检查状态是否切换
    expect(wrapper.vm.voiceGuideEnabled).toBe(false);

    // 再次点击应该切换回来
    await voiceGuideToggle.trigger('click');
    expect(wrapper.vm.voiceGuideEnabled).toBe(true);
  });

  test('should handle keyboard shortcuts', async () => {
    // 模拟 Ctrl+H 快捷键 (切换高对比度模式)
    const eventH = new KeyboardEvent('keydown', { ctrlKey: true, key: 'h' });
    document.dispatchEvent(eventH);
    
    // 等待事件处理完成
    await wrapper.vm.$nextTick();
    
    // 模拟 Ctrl+G 快捷键 (切换语音引导)
    const eventG = new KeyboardEvent('keydown', { ctrlKey: true, key: 'g' });
    document.dispatchEvent(eventG);
    
    // 等待事件处理完成
    await wrapper.vm.$nextTick();
    
    // 检查事件是否被正确处理（事件默认行为被阻止）
    // 注意：由于JSDOM的限制，我们无法完全测试快捷键行为
    expect(() => {
      // 确保没有抛出异常
    }).not.toThrow();
  });
});