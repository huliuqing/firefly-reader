/**
 * 应用集成测试
 */

describe('Application Integration', () => {
  test('should upload document and read it', async () => {
    // 模拟整个应用流程：上传文档 -> 处理文档 -> 阅读文档
    const mockFile = {
      name: 'test.pdf',
      size: 1024,
      type: 'application/pdf'
    };

    // 1. 测试文档上传
    const documentProcessor = require('../../src/utils/documentProcessor.js').default;
    const result = await documentProcessor.process(mockFile);
    
    expect(result.success).toBe(true);
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);

    // 2. 测试文档存储
    const storage = require('../../src/utils/storage.js').default;
    const docToSave = {
      name: mockFile.name,
      size: mockFile.size,
      type: 'pdf',
      content: result.content,
      metadata: result.metadata
    };
    
    storage.saveDocument(docToSave);
    const savedDoc = storage.getDocumentByName(mockFile.name);
    
    expect(savedDoc).toEqual(docToSave);

    // 3. 测试语音合成
    const speechSynthesizer = require('../../src/utils/speechSynthesizer.js').default;
    
    // 检查是否支持语音合成功能
    expect(speechSynthesizer.isSupported()).toBe(true);
    
    // 设置语速
    speechSynthesizer.setRate(1.2);
    expect(speechSynthesizer.rate).toBe(1.2);
    
    // 测试朗读第一段内容
    if (result.content && result.content.length > 0) {
      const onEnd = jest.fn();
      speechSynthesizer.speak(result.content[0], onEnd);
      
      expect(speechSynthesizer.isPlaying).toBe(true);
    }
  });

  test('should save and load settings', () => {
    const storage = require('../../src/utils/storage.js').default;
    
    // 保存设置
    const settings = {
      selectedVoice: 'male',
      defaultSpeed: 1.1,
      autoPlayNext: false,
      highContrastMode: true,
      voiceGuide: true
    };
    
    storage.saveSettings(settings);
    
    // 读取设置
    const loadedSettings = storage.getSettings();
    
    expect(loadedSettings).toEqual(settings);
  });

  test('should handle multiple documents', () => {
    const storage = require('../../src/utils/storage.js').default;
    
    // 创建多个文档
    const documents = [
      { name: 'doc1.pdf', size: 1024, type: 'pdf' },
      { name: 'doc2.docx', size: 2048, type: 'docx' },
      { name: 'doc3.jpg', size: 4096, type: 'image' }
    ];
    
    // 保存所有文档
    documents.forEach(doc => storage.saveDocument(doc));
    
    // 获取所有文档
    const savedDocuments = storage.getDocuments();
    
    expect(savedDocuments).toHaveLength(3);
    expect(savedDocuments).toEqual(documents);
    
    // 删除一个文档
    storage.removeDocument('doc2.docx');
    
    // 检查剩余文档
    const remainingDocuments = storage.getDocuments();
    expect(remainingDocuments).toHaveLength(2);
    expect(remainingDocuments.find(d => d.name === 'doc2.docx')).toBeUndefined();
  });
});