/**
 * 文档阅读器组件单元测试
 */

import { mount } from '@vue/test-utils';
import DocumentReader from '../../src/components/DocumentReader.vue';

// 模拟 speechSynthesizer
jest.mock('../../src/utils/speechSynthesizer.js', () => ({
  default: {
    isSupported: jest.fn(() => true),
    setRate: jest.fn(),
    speak: jest.fn((text, callback) => {
      setTimeout(() => {
        if (callback) callback();
      }, 10);
    }),
    pause: jest.fn(),
    resume: jest.fn()
  }
}));

// 模拟 accessibility
jest.mock('../../src/utils/accessibility.js', () => ({
  default: {
    isSupported: jest.fn(() => true),
    speak: jest.fn(),
    setVoiceGuide: jest.fn()
  }
}));

describe('DocumentReader', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(DocumentReader, {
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
    expect(wrapper.find('#reader').exists()).toBe(true);
    expect(wrapper.find('.fa-book').exists()).toBe(true);
  });

  test('should toggle play state', async () => {
    const mockDocument = {
      name: 'test.pdf',
      content: ['段落1', '段落2', '段落3'],
      metadata: { pages: 5 }
    };

    await wrapper.setProps({ document: mockDocument });
    
    // 初始状态应该是未播放
    expect(wrapper.vm.isPlaying).toBe(false);
    
    // 点击播放按钮
    await wrapper.find('button[aria-label="播放"]').trigger('click');
    
    // 应该开始播放
    expect(wrapper.vm.isPlaying).toBe(true);
    
    // 再次点击应该暂停
    await wrapper.find('button[aria-label="暂停"]').trigger('click');
    expect(wrapper.vm.isPlaying).toBe(false);
  });

  test('should navigate between segments', async () => {
    const mockDocument = {
      name: 'test.pdf',
      content: ['段落1', '段落2', '段落3'],
      metadata: { pages: 5 }
    };

    await wrapper.setProps({ document: mockDocument });
    
    // 初始段落索引应该是0
    expect(wrapper.vm.currentSegmentIndex).toBe(0);
    
    // 点击下一段按钮
    await wrapper.find('button[aria-label="下一段"]').trigger('click');
    expect(wrapper.vm.currentSegmentIndex).toBe(1);
    
    // 点击上一段按钮
    await wrapper.find('button[aria-label="上一段"]').trigger('click');
    expect(wrapper.vm.currentSegmentIndex).toBe(0);
  });

  test('should toggle bookmark', async () => {
    // 初始状态应该是未标记
    expect(wrapper.vm.isBookmarked).toBe(false);
    
    // 点击标记按钮
    await wrapper.find('button[aria-label="标记当前段落"]').trigger('click');
    expect(wrapper.vm.isBookmarked).toBe(true);
    
    // 再次点击应该取消标记
    await wrapper.find('button[aria-label="标记当前段落"]').trigger('click');
    expect(wrapper.vm.isBookmarked).toBe(false);
  });

  test('should handle page navigation', async () => {
    const mockDocument = {
      name: 'test.pdf',
      content: ['段落1', '段落2'],
      metadata: { pages: 5 }
    };

    await wrapper.setProps({ document: mockDocument });
    
    // 初始页码应该是1
    expect(wrapper.vm.currentPage).toBe(1);
    
    // 点击下一页按钮
    await wrapper.find('button[aria-label="下一页"]').trigger('click');
    expect(wrapper.vm.currentPage).toBe(2);
    
    // 点击上一页按钮
    await wrapper.find('button[aria-label="上一页"]').trigger('click');
    expect(wrapper.vm.currentPage).toBe(1);
  });

  test('should calculate page numbers correctly', async () => {
    const mockDocument = {
      name: 'test.pdf',
      content: ['段落1'],
      metadata: { pages: 5 }
    };

    await wrapper.setProps({ document: mockDocument });
    await wrapper.setData({ currentPage: 1 });
    
    // 应该显示当前页和后续页面
    expect(wrapper.vm.pageNumbers).toEqual([1, 2, 3]);
    
    // 切换到第3页
    await wrapper.setData({ currentPage: 3 });
    expect(wrapper.vm.pageNumbers).toEqual([2, 3, 4]);
  });

  test('should handle save and share actions', async () => {
    // 点击保存按钮
    await wrapper.find('button[aria-label="保存文档"]').trigger('click');
    expect(wrapper.vm.saveDocument).toHaveBeenCalled;
    
    // 点击分享按钮
    await wrapper.find('button[aria-label="分享文档"]').trigger('click');
    expect(wrapper.vm.shareDocument).toHaveBeenCalled;
  });

  test('should generate summary', async () => {
    // 点击生成摘要按钮
    await wrapper.find('button[aria-label="生成摘要"]').trigger('click');
    expect(wrapper.vm.generateSummary).toHaveBeenCalled;
  });

  test('should load document correctly', async () => {
    const mockDocument = {
      name: 'test.pdf',
      content: ['段落1'],
      metadata: { title: '测试文档' }
    };

    await wrapper.vm.loadDocument(mockDocument);
    
    expect(wrapper.vm.currentDocument).toEqual(mockDocument);
    expect(wrapper.vm.currentSegmentIndex).toBe(0);
    expect(wrapper.vm.currentPage).toBe(1);
    expect(wrapper.vm.currentSection.title).toBe('test.pdf');
  });
});