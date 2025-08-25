/**
 * 书签管理器模块
 * 管理文档阅读书签功能
 */

class BookmarkManager {
  constructor() {
    this.storageKey = 'firefly_reader_bookmarks';
  }

  /**
   * 为指定文档添加书签
   * @param {string} documentName - 文档名称
   * @param {Object} bookmark - 书签信息
   * @param {number} bookmark.segmentIndex - 段落索引
   * @param {string} bookmark.segmentText - 段落文本
   * @param {number} bookmark.timestamp - 时间戳
   * @returns {boolean} 是否添加成功
   */
  addBookmark(documentName, bookmark) {
    try {
      if (!documentName || !bookmark) {
        console.warn('书签信息不完整');
        return false;
      }

      // 获取现有书签
      const bookmarks = this.getBookmarks(documentName);
      
      // 检查是否已存在相同位置的书签
      const existingBookmark = bookmarks.find(
        b => b.segmentIndex === bookmark.segmentIndex
      );
      
      if (existingBookmark) {
        console.log('该位置已存在书签');
        return false;
      }
      
      // 添加新书签
      bookmarks.push({
        ...bookmark,
        id: this.generateId(),
        createdAt: Date.now()
      });
      
      // 保存书签
      this.saveBookmarks(documentName, bookmarks);
      
      console.log('书签添加成功');
      return true;
    } catch (error) {
      console.error('添加书签失败:', error);
      return false;
    }
  }

  /**
   * 从指定文档中移除书签
   * @param {string} documentName - 文档名称
   * @param {string} bookmarkId - 书签ID
   * @returns {boolean} 是否移除成功
   */
  removeBookmark(documentName, bookmarkId) {
    try {
      if (!documentName || !bookmarkId) {
        console.warn('书签信息不完整');
        return false;
      }

      // 获取现有书签
      const bookmarks = this.getBookmarks(documentName);
      
      // 过滤掉要移除的书签
      const updatedBookmarks = bookmarks.filter(
        bookmark => bookmark.id !== bookmarkId
      );
      
      // 保存更新后的书签
      this.saveBookmarks(documentName, updatedBookmarks);
      
      console.log('书签移除成功');
      return true;
    } catch (error) {
      console.error('移除书签失败:', error);
      return false;
    }
  }

  /**
   * 获取指定文档的所有书签
   * @param {string} documentName - 文档名称
   * @returns {Array} 书签数组
   */
  getBookmarks(documentName) {
    try {
      if (!documentName) {
        console.warn('文档名称不能为空');
        return [];
      }

      // 从localStorage获取书签数据
      const allBookmarks = this.getAllBookmarks();
      
      // 返回指定文档的书签
      return allBookmarks[documentName] || [];
    } catch (error) {
      console.error('获取书签失败:', error);
      return [];
    }
  }

  /**
   * 获取所有文档的书签
   * @returns {Object} 所有书签数据
   */
  getAllBookmarks() {
    try {
      const bookmarksData = localStorage.getItem(this.storageKey);
      return bookmarksData ? JSON.parse(bookmarksData) : {};
    } catch (error) {
      console.error('获取所有书签失败:', error);
      return {};
    }
  }

  /**
   * 保存指定文档的书签
   * @param {string} documentName - 文档名称
   * @param {Array} bookmarks - 书签数组
   */
  saveBookmarks(documentName, bookmarks) {
    try {
      if (!documentName) {
        console.warn('文档名称不能为空');
        return;
      }

      // 获取所有书签数据
      const allBookmarks = this.getAllBookmarks();
      
      // 更新指定文档的书签
      allBookmarks[documentName] = bookmarks;
      
      // 保存到localStorage
      localStorage.setItem(this.storageKey, JSON.stringify(allBookmarks));
      
      console.log('书签保存成功');
    } catch (error) {
      console.error('保存书签失败:', error);
    }
  }

  /**
   * 清除指定文档的所有书签
   * @param {string} documentName - 文档名称
   * @returns {boolean} 是否清除成功
   */
  clearBookmarks(documentName) {
    try {
      if (!documentName) {
        console.warn('文档名称不能为空');
        return false;
      }

      // 获取所有书签数据
      const allBookmarks = this.getAllBookmarks();
      
      // 删除指定文档的书签
      delete allBookmarks[documentName];
      
      // 保存更新后的数据
      localStorage.setItem(this.storageKey, JSON.stringify(allBookmarks));
      
      console.log('书签清除成功');
      return true;
    } catch (error) {
      console.error('清除书签失败:', error);
      return false;
    }
  }

  /**
   * 清除所有书签
   * @returns {boolean} 是否清除成功
   */
  clearAllBookmarks() {
    try {
      localStorage.removeItem(this.storageKey);
      console.log('所有书签已清除');
      return true;
    } catch (error) {
      console.error('清除所有书签失败:', error);
      return false;
    }
  }

  /**
   * 检查指定位置是否已添加书签
   * @param {string} documentName - 文档名称
   * @param {number} segmentIndex - 段落索引
   * @returns {Object|null} 书签对象，如果不存在则返回null
   */
  isBookmarked(documentName, segmentIndex) {
    try {
      if (!documentName || segmentIndex === undefined) {
        return null;
      }

      const bookmarks = this.getBookmarks(documentName);
      return bookmarks.find(b => b.segmentIndex === segmentIndex) || null;
    } catch (error) {
      console.error('检查书签状态失败:', error);
      return null;
    }
  }

  /**
   * 生成唯一ID
   * @returns {string} 唯一ID
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * 获取书签统计信息
   * @returns {Object} 统计信息
   */
  getStatistics() {
    try {
      const allBookmarks = this.getAllBookmarks();
      const documentCount = Object.keys(allBookmarks).length;
      let totalBookmarkCount = 0;
      
      Object.values(allBookmarks).forEach(bookmarks => {
        totalBookmarkCount += bookmarks.length;
      });
      
      return {
        documentCount,
        totalBookmarkCount
      };
    } catch (error) {
      console.error('获取书签统计信息失败:', error);
      return {
        documentCount: 0,
        totalBookmarkCount: 0
      };
    }
  }
}

// 导出书签管理器实例
export default new BookmarkManager();