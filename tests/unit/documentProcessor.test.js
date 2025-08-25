/**
 * 文档处理器单元测试
 */

// 模拟文件对象
const mockPDFFile = {
  name: 'test.pdf',
  size: 1024,
  type: 'application/pdf'
};

const mockImageFile = {
  name: 'test.jpg',
  size: 2048,
  type: 'image/jpeg'
};

const mockWordFile = {
  name: 'test.docx',
  size: 4096,
  type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

describe('DocumentProcessor', () => {
  beforeEach(() => {
    // 在每个测试前的设置
  });

  afterEach(() => {
    // 在每个测试后的清理
  });

  test('should identify file types correctly', () => {
    const DocumentProcessor = require('../../src/utils/documentProcessor.js').default;
    
    expect(DocumentProcessor.getFileType('document.pdf')).toBe('pdf');
    expect(DocumentProcessor.getFileType('image.jpg')).toBe('image');
    expect(DocumentProcessor.getFileType('document.docx')).toBe('word');
    expect(DocumentProcessor.getFileType('unknown.xyz')).toBe('unknown');
  });

  test('should process PDF files', async () => {
    const DocumentProcessor = require('../../src/utils/documentProcessor.js').default;
    
    const result = await DocumentProcessor.pdfProcessor.process(mockPDFFile);
    
    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('content');
    expect(result).toHaveProperty('pages');
    expect(Array.isArray(result.content)).toBe(true);
  });

  test('should process image files', async () => {
    const DocumentProcessor = require('../../src/utils/documentProcessor.js').default;
    
    const result = await DocumentProcessor.imageProcessor.process(mockImageFile);
    
    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('content');
    expect(result).toHaveProperty('language');
    expect(Array.isArray(result.content)).toBe(true);
  });

  test('should process Word files', async () => {
    const DocumentProcessor = require('../../src/utils/documentProcessor.js').default;
    
    const result = await DocumentProcessor.wordProcessor.process(mockWordFile);
    
    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('content');
    expect(result).toHaveProperty('metadata');
    expect(Array.isArray(result.content)).toBe(true);
  });

  test('should handle unsupported file types', async () => {
    const DocumentProcessor = require('../../src/utils/documentProcessor.js').default;
    
    const unsupportedFile = {
      name: 'test.xyz',
      size: 1024,
      type: 'application/xyz'
    };
    
    const result = await DocumentProcessor.process(unsupportedFile);
    
    expect(result).toHaveProperty('success', false);
    expect(result).toHaveProperty('error');
  });
});