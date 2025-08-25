/**
 * 帮助与反馈组件单元测试
 */

import { mount } from '@vue/test-utils';
import HelpAndFeedback from '../../src/components/HelpAndFeedback.vue';

// 模拟 accessibility
jest.mock('../../src/utils/accessibility.js', () => ({
  default: {
    isSupported: jest.fn(() => true),
    speak: jest.fn(),
    setVoiceGuide: jest.fn()
  }
}));

describe('HelpAndFeedback', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(HelpAndFeedback, {
      global: {
        mocks: {
          $parent: {
            voiceGuideEnabled: true
          }
        }
      }
    });
  });

  afterEach(() => {
    wrapper.unmount();
    jest.clearAllMocks();
  });

  test('should render correctly', () => {
    expect(wrapper.find('#help').exists()).toBe(true);
    expect(wrapper.find('.fa-question-circle').exists()).toBe(true);
    expect(wrapper.find('form').exists()).toBe(true);
  });

  test('should display help content', () => {
    // 检查使用指南部分
    expect(wrapper.find('h4').text()).toContain('使用指南');
    
    // 检查快捷键表格
    expect(wrapper.find('table').exists()).toBe(true);
    expect(wrapper.find('tbody').findAll('tr').length).toBeGreaterThan(0);
  });

  test('should submit feedback', async () => {
    const feedbackText = '这是一个测试反馈';
    
    // 设置反馈内容
    const textarea = wrapper.find('textarea');
    await textarea.setValue(feedbackText);
    
    // 提交表单
    await wrapper.find('form').trigger('submit.prevent');
    
    // 检查反馈内容是否正确设置
    expect(wrapper.vm.feedbackContent).toBe(feedbackText);
    
    // 等待异步操作完成
    await wrapper.vm.$nextTick();
    
    // 检查提交状态
    expect(wrapper.vm.isSubmitting).toBe(false);
    expect(wrapper.vm.feedbackContent).toBe('');
  });

  test('should not submit empty feedback', async () => {
    // 提交空反馈
    await wrapper.find('form').trigger('submit.prevent');
    
    // 检查反馈内容是否仍然为空
    expect(wrapper.vm.feedbackContent).toBe('');
  });

  test('should handle feedback submission error', async () => {
    // 模拟提交失败
    wrapper.vm.submitFeedback = jest.fn(async () => {
      throw new Error('提交失败');
    });
    
    const feedbackText = '测试反馈';
    const textarea = wrapper.find('textarea');
    await textarea.setValue(feedbackText);
    
    // 提交表单
    await wrapper.find('form').trigger('submit.prevent');
    
    // 等待异步操作完成
    await wrapper.vm.$nextTick();
  });
});