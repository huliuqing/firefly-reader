/**
 * 文档上传组件单元测试
 */

import { mount } from '@vue/test-utils';
import DocumentUploader from '../../src/components/DocumentUploader.vue';

// 模拟文件对象
const mockFile = {
  name: 'test.pdf',
  size: 1024,
  type: 'application/pdf'
};

describe('DocumentUploader', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(DocumentUploader);
  });

  afterEach(() => {
    wrapper.unmount();
  });

  test('should render correctly', () => {
    expect(wrapper.find('.fa-upload').exists()).toBe(true);
    expect(wrapper.find('#upload-area').exists()).toBe(true);
  });

  test('should trigger file select when upload area is clicked', async () => {
    const fileInput = wrapper.find('input[type="file"]');
    const clickSpy = jest.spyOn(fileInput.element, 'click');
    
    await wrapper.find('#upload-area').trigger('click');
    
    expect(clickSpy).toHaveBeenCalled();
  });

  test('should format file size correctly', () => {
    const component = wrapper.vm;
    
    expect(component.formatFileSize(0)).toBe('0 Bytes');
    expect(component.formatFileSize(1023)).toBe('1023.00 Bytes');
    expect(component.formatFileSize(1024)).toBe('1.00 KB');
    expect(component.formatFileSize(1048576)).toBe('1.00 MB');
    expect(component.formatFileSize(1073741824)).toBe('1.00 GB');
  });

  test('should get file type correctly', () => {
    const component = wrapper.vm;
    
    expect(component.getFileType('document.pdf')).toBe('pdf');
    expect(component.getFileType('image.jpg')).toBe('image');
    expect(component.getFileType('document.docx')).toBe('docx');
    expect(component.getFileType('unknown.xyz')).toBe('unknown');
  });

  test('should get file icon correctly', () => {
    const component = wrapper.vm;
    
    expect(component.getFileIcon('pdf')).toBe('fa fa-file-pdf-o');
    expect(component.getFileIcon('docx')).toBe('fa fa-file-word-o');
    expect(component.getFileIcon('image')).toBe('fa fa-file-image-o');
    expect(component.getFileIcon('unknown')).toBe('fa fa-file-o');
  });

  test('should handle file selection', async () => {
    const event = {
      target: {
        files: [mockFile]
      }
    };
    
    // 模拟处理文件
    const processFilesSpy = jest.spyOn(wrapper.vm, 'processFiles');
    
    await wrapper.vm.handleFileSelect(event);
    
    expect(processFilesSpy).toHaveBeenCalledWith(event.target.files);
  });

  test('should handle drag and drop', async () => {
    const event = {
      dataTransfer: {
        files: [mockFile]
      },
      preventDefault: jest.fn()
    };
    
    // 模拟处理文件
    const processFilesSpy = jest.spyOn(wrapper.vm, 'processFiles');
    
    await wrapper.vm.handleDrop(event);
    
    expect(processFilesSpy).toHaveBeenCalledWith(event.dataTransfer.files);
  });

  test('should emit read-document event when read button is clicked', async () => {
    // 添加一个测试文件
    const testFile = {
      name: 'test.pdf',
      size: 1024,
      type: 'pdf',
      status: 'completed'
    };
    
    wrapper.vm.uploadedFiles = [testFile];
    await wrapper.vm.$nextTick();
    
    // 点击阅读按钮
    await wrapper.find('button[aria-label^="阅读文档"]').trigger('click');
    
    // 检查事件是否被触发
    expect(wrapper.emitted('read-document')).toBeTruthy();
    expect(wrapper.emitted('read-document')[0]).toEqual([testFile]);
  });
});