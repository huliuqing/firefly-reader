/**
 * 文档搜索功能模块
 * 提供文档内容搜索功能
 */

class DocumentSearch {
  constructor() {
    this.searchHistory = [];
    this.maxHistoryLength = 20;
  }

  /**
   * 在文档内容中搜索关键词
   * @param {Array} content - 文档内容数组
   * @param {string} keyword - 搜索关键词
   * @param {Object} options - 搜索选项
   * @returns {Array} 搜索结果
   */
  search(content, keyword, options = {}) {
    if (!content || !keyword) {
      return [];
    }

    // 保存搜索历史
    this.saveSearchHistory(keyword);

    const {
      caseSensitive = false,
      wholeWord = false,
      regex = false
    } = options;

    // 处理关键词
    let searchKeyword = keyword;
    if (!caseSensitive) {
      searchKeyword = keyword.toLowerCase();
    }

    const results = [];

    // 遍历文档内容
    content.forEach((paragraph, index) => {
      if (!paragraph) return;

      let text = paragraph;
      if (!caseSensitive) {
        text = paragraph.toLowerCase();
      }

      let matchFound = false;
      let matchPositions = [];

      if (regex) {
        // 正则表达式搜索
        try {
          const flags = caseSensitive ? 'g' : 'gi';
          const regexPattern = new RegExp(searchKeyword, flags);
          const matches = text.match(regexPattern);
          
          if (matches) {
            matchFound = true;
            let match;
            while ((match = regexPattern.exec(text)) !== null) {
              matchPositions.push({
                start: match.index,
                end: match.index + match[0].length
              });
            }
          }
        } catch (e) {
          console.warn('正则表达式无效:', e);
        }
      } else if (wholeWord) {
        // 全词匹配搜索
        const escapedKeyword = this.escapeRegExp(searchKeyword);
        const regexPattern = new RegExp(`\\b${escapedKeyword}\\b`, caseSensitive ? 'g' : 'gi');
        const matches = text.match(regexPattern);
        
        if (matches) {
          matchFound = true;
          let match;
          while ((match = regexPattern.exec(text)) !== null) {
            matchPositions.push({
              start: match.index,
              end: match.index + match[0].length
            });
          }
        }
      } else {
        // 普通搜索
        let pos = 0;
        while ((pos = text.indexOf(searchKeyword, pos)) !== -1) {
          matchFound = true;
          matchPositions.push({
            start: pos,
            end: pos + searchKeyword.length
          });
          pos += searchKeyword.length;
        }
      }

      // 如果找到匹配项，添加到结果中
      if (matchFound) {
        results.push({
          paragraphIndex: index,
          paragraphText: paragraph,
          matchPositions: matchPositions,
          matchCount: matchPositions.length
        });
      }
    });

    return results;
  }

  /**
   * 高亮显示搜索结果
   * @param {string} text - 文本内容
   * @param {Array} matchPositions - 匹配位置数组
   * @returns {string} 高亮后的HTML文本
   */
  highlightText(text, matchPositions) {
    if (!text || !matchPositions || matchPositions.length === 0) {
      return text;
    }

    // 按位置排序
    matchPositions.sort((a, b) => a.start - b.start);

    let highlightedText = '';
    let lastIndex = 0;

    matchPositions.forEach((position) => {
      // 添加匹配前的文本
      highlightedText += text.slice(lastIndex, position.start);
      
      // 添加高亮的匹配文本
      const matchedText = text.slice(position.start, position.end);
      highlightedText += `<mark class="bg-accent/30">${matchedText}</mark>`;
      
      lastIndex = position.end;
    });

    // 添加剩余的文本
    highlightedText += text.slice(lastIndex);

    return highlightedText;
  }

  /**
   * 保存搜索历史
   * @param {string} keyword - 搜索关键词
   */
  saveSearchHistory(keyword) {
    if (!keyword) return;

    // 检查是否已存在
    const existingIndex = this.searchHistory.indexOf(keyword);
    if (existingIndex !== -1) {
      // 移除已存在的项
      this.searchHistory.splice(existingIndex, 1);
    }

    // 添加到开头
    this.searchHistory.unshift(keyword);

    // 限制历史记录数量
    if (this.searchHistory.length > this.maxHistoryLength) {
      this.searchHistory = this.searchHistory.slice(0, this.maxHistoryLength);
    }

    // 保存到localStorage
    try {
      localStorage.setItem('firefly_reader_search_history', JSON.stringify(this.searchHistory));
    } catch (e) {
      console.warn('无法保存搜索历史到localStorage:', e);
    }
  }

  /**
   * 获取搜索历史
   * @returns {Array} 搜索历史数组
   */
  getSearchHistory() {
    try {
      const history = localStorage.getItem('firefly_reader_search_history');
      if (history) {
        this.searchHistory = JSON.parse(history);
      }
    } catch (e) {
      console.warn('无法从localStorage加载搜索历史:', e);
    }

    return this.searchHistory;
  }

  /**
   * 清除搜索历史
   */
  clearSearchHistory() {
    this.searchHistory = [];
    try {
      localStorage.removeItem('firefly_reader_search_history');
    } catch (e) {
      console.warn('无法从localStorage清除搜索历史:', e);
    }
  }

  /**
   * 转义正则表达式特殊字符
   * @param {string} string - 输入字符串
   * @returns {string} 转义后的字符串
   */
  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * 获取搜索统计信息
   * @param {Array} results - 搜索结果
   * @returns {Object} 统计信息
   */
  getStatistics(results) {
    if (!results) {
      return {
        totalMatches: 0,
        paragraphCount: 0
      };
    }

    let totalMatches = 0;
    results.forEach(result => {
      totalMatches += result.matchCount;
    });

    return {
      totalMatches: totalMatches,
      paragraphCount: results.length
    };
  }
}

// 导出文档搜索实例
export default new DocumentSearch();