/**
 * 本地存储工具模块
 * 用于保存用户设置和文档历史记录
 */

class StorageManager {
  constructor() {
    this.storage = window.localStorage;
    this.settingsKey = 'firefly_reader_settings';
    this.documentsKey = 'firefly_reader_documents';
  }
  
  /**
   * 保存用户设置
   * @param {Object} settings - 用户设置对象
   */
  saveSettings(settings) {
    try {
      this.storage.setItem(this.settingsKey, JSON.stringify(settings));
      console.log('设置已保存');
    } catch (error) {
      console.error('保存设置失败:', error);
    }
  }
  
  /**
   * 获取用户设置
   * @returns {Object|null} 用户设置对象
   */
  getSettings() {
    try {
      const settings = this.storage.getItem(this.settingsKey);
      return settings ? JSON.parse(settings) : null;
    } catch (error) {
      console.error('获取设置失败:', error);
      return null;
    }
  }
  
  /**
   * 保存文档历史记录
   * @param {Object} document - 文档对象
   */
  saveDocument(document) {
    try {
      const documents = this.getDocuments();
      // 检查文档是否已存在
      const existingIndex = documents.findIndex(doc => doc.name === document.name);
      
      if (existingIndex >= 0) {
        // 更新现有文档
        documents[existingIndex] = document;
      } else {
        // 添加新文档
        documents.unshift(document);
      }
      
      // 限制最多保存50个文档记录
      if (documents.length > 50) {
        documents.splice(50);
      }
      
      this.storage.setItem(this.documentsKey, JSON.stringify(documents));
      console.log('文档记录已保存');
    } catch (error) {
      console.error('保存文档记录失败:', error);
    }
  }
  
  /**
   * 获取文档历史记录
   * @returns {Array} 文档数组
   */
  getDocuments() {
    try {
      const documents = this.storage.getItem(this.documentsKey);
      return documents ? JSON.parse(documents) : [];
    } catch (error) {
      console.error('获取文档记录失败:', error);
      return [];
    }
  }
  
  /**
   * 根据文档名获取特定文档
   * @param {string} name - 文档名
   * @returns {Object|null} 文档对象
   */
  getDocumentByName(name) {
    try {
      const documents = this.getDocuments();
      return documents.find(doc => doc.name === name) || null;
    } catch (error) {
      console.error('获取文档失败:', error);
      return null;
    }
  }
  
  /**
   * 删除文档记录
   * @param {string} name - 文档名
   */
  removeDocument(name) {
    try {
      const documents = this.getDocuments();
      const filteredDocuments = documents.filter(doc => doc.name !== name);
      this.storage.setItem(this.documentsKey, JSON.stringify(filteredDocuments));
      console.log('文档记录已删除');
    } catch (error) {
      console.error('删除文档记录失败:', error);
    }
  }
  
  /**
   * 清除所有文档记录
   */
  clearDocuments() {
    try {
      this.storage.removeItem(this.documentsKey);
      console.log('所有文档记录已清除');
    } catch (error) {
      console.error('清除文档记录失败:', error);
    }
  }
  
  /**
   * 清除所有数据
   */
  clearAll() {
    try {
      this.storage.removeItem(this.settingsKey);
      this.storage.removeItem(this.documentsKey);
      console.log('所有数据已清除');
    } catch (error) {
      console.error('清除数据失败:', error);
    }
  }
}

// 导出存储管理器实例
export default new StorageManager();