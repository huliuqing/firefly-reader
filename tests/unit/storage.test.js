/**
 * 存储管理器单元测试
 */

describe('StorageManager', () => {
  let storageManager;
  let localStorageMock;

  beforeEach(() => {
    // 模拟 localStorage
    localStorageMock = {
      store: {},
      getItem: function(key) {
        return this.store[key] || null;
      },
      setItem: function(key, value) {
        this.store[key] = value.toString();
      },
      removeItem: function(key) {
        delete this.store[key];
      },
      clear: function() {
        this.store = {};
      }
    };

    // 替换全局 localStorage
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true
    });

    storageManager = require('../../src/utils/storage.js').default;
  });

  afterEach(() => {
    // 清理模拟数据
    localStorageMock.clear();
  });

  test('should save settings correctly', () => {
    const settings = {
      selectedVoice: 'default',
      defaultSpeed: 1.0,
      autoPlayNext: true
    };

    storageManager.saveSettings(settings);
    
    const savedSettings = localStorageMock.getItem('firefly_reader_settings');
    expect(savedSettings).toBe(JSON.stringify(settings));
  });

  test('should get settings correctly', () => {
    const settings = {
      selectedVoice: 'male',
      defaultSpeed: 1.2,
      autoPlayNext: false
    };

    localStorageMock.setItem('firefly_reader_settings', JSON.stringify(settings));
    
    const retrievedSettings = storageManager.getSettings();
    expect(retrievedSettings).toEqual(settings);
  });

  test('should handle getSettings when no settings exist', () => {
    const settings = storageManager.getSettings();
    expect(settings).toBeNull();
  });

  test('should save document correctly', () => {
    const document = {
      name: 'test.pdf',
      size: 1024,
      type: 'pdf'
    };

    storageManager.saveDocument(document);
    
    const savedDocuments = localStorageMock.getItem('firefly_reader_documents');
    const documentsArray = JSON.parse(savedDocuments);
    
    expect(documentsArray).toHaveLength(1);
    expect(documentsArray[0]).toEqual(document);
  });

  test('should get documents correctly', () => {
    const documents = [
      { name: 'test1.pdf', size: 1024, type: 'pdf' },
      { name: 'test2.docx', size: 2048, type: 'docx' }
    ];

    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    const retrievedDocuments = storageManager.getDocuments();
    expect(retrievedDocuments).toEqual(documents);
  });

  test('should get document by name correctly', () => {
    const documents = [
      { name: 'test1.pdf', size: 1024, type: 'pdf' },
      { name: 'test2.docx', size: 2048, type: 'docx' }
    ];

    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    const document = storageManager.getDocumentByName('test2.docx');
    expect(document).toEqual({ name: 'test2.docx', size: 2048, type: 'docx' });
  });

  test('should return null when document not found', () => {
    const documents = [
      { name: 'test1.pdf', size: 1024, type: 'pdf' }
    ];

    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    const document = storageManager.getDocumentByName('nonexistent.docx');
    expect(document).toBeNull();
  });

  test('should remove document correctly', () => {
    const documents = [
      { name: 'test1.pdf', size: 1024, type: 'pdf' },
      { name: 'test2.docx', size: 2048, type: 'docx' }
    ];

    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    storageManager.removeDocument('test1.pdf');
    
    const remainingDocuments = storageManager.getDocuments();
    expect(remainingDocuments).toHaveLength(1);
    expect(remainingDocuments[0]).toEqual({ name: 'test2.docx', size: 2048, type: 'docx' });
  });

  test('should clear documents correctly', () => {
    const documents = [
      { name: 'test1.pdf', size: 1024, type: 'pdf' },
      { name: 'test2.docx', size: 2048, type: 'docx' }
    ];

    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    storageManager.clearDocuments();
    
    const retrievedDocuments = storageManager.getDocuments();
    expect(retrievedDocuments).toHaveLength(0);
  });

  test('should clear all data correctly', () => {
    const settings = { selectedVoice: 'default' };
    const documents = [{ name: 'test.pdf' }];
    
    localStorageMock.setItem('firefly_reader_settings', JSON.stringify(settings));
    localStorageMock.setItem('firefly_reader_documents', JSON.stringify(documents));
    
    storageManager.clearAll();
    
    const retrievedSettings = storageManager.getSettings();
    const retrievedDocuments = storageManager.getDocuments();
    
    expect(retrievedSettings).toBeNull();
    expect(retrievedDocuments).toHaveLength(0);
  });
});