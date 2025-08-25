/**
 * OCR处理器模块
 * 使用Tesseract.js实现真实的OCR识别功能
 */

// 动态导入Tesseract.js
let Tesseract = null;

class OCRProcessor {
  constructor() {
    this.isInitialized = false;
    this.initializationPromise = null;
  }

  /**
   * 初始化OCR处理器
   * @returns {Promise} 初始化完成的Promise
   */
  async initialize() {
    if (this.isInitialized) {
      return Promise.resolve();
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = this.loadTesseract()
      .then(() => {
        this.isInitialized = true;
        console.log('OCR处理器初始化完成');
      })
      .catch((error) => {
        console.error('OCR处理器初始化失败:', error);
        throw new Error('OCR处理器初始化失败: ' + error.message);
      });

    return this.initializationPromise;
  }

  /**
   * 动态加载Tesseract.js
   * @returns {Promise} 加载完成的Promise
   */
  async loadTesseract() {
    try {
      // 动态导入Tesseract.js
      const tesseractModule = await import('tesseract.js');
      Tesseract = tesseractModule.default || tesseractModule;
      console.log('Tesseract.js加载成功');
    } catch (error) {
      console.error('Tesseract.js加载失败:', error);
      throw new Error('Tesseract.js加载失败，请检查网络连接或依赖配置');
    }
  }

  /**
   * 处理图片文件并提取文本内容
   * @param {File} file - 图片文件对象
   * @param {Object} options - OCR处理选项
   * @returns {Promise<Object>} 处理结果
   */
  async processImage(file, options = {}) {
    try {
      // 确保OCR处理器已初始化
      await this.initialize();

      // 检查文件类型
      if (!file.type.match(/^image\/(jpeg|jpg|png|bmp|gif|webp)$/i)) {
        throw new Error('不支持的图片格式');
      }

      console.log('开始处理图片文件:', file.name);

      // 执行OCR识别
      const result = await Tesseract.recognize(
        file,
        options.lang || 'chi_sim+eng', // 默认识别中文和英文
        {
          logger: (info) => {
            console.log('OCR处理进度:', info);
          },
          ...options
        }
      );

      // 提取识别结果
      const text = result.data.text || '';
      const lines = text.split('\n').filter(line => line.trim() !== '');
      
      console.log('OCR处理完成，识别到文本行数:', lines.length);

      return {
        success: true,
        content: lines,
        metadata: {
          pages: 1,
          language: result.data.textLanguage || options.lang || 'chi_sim+eng',
          confidence: result.data.confidence || 0
        }
      };
    } catch (error) {
      console.error('OCR处理失败:', error);
      return {
        success: false,
        error: 'OCR处理失败: ' + error.message,
        content: []
      };
    }
  }

  /**
   * 处理多页图片文档
   * @param {Array<File>} files - 图片文件数组
   * @param {Object} options - OCR处理选项
   * @returns {Promise<Object>} 处理结果
   */
  async processMultiPage(files, options = {}) {
    try {
      // 确保OCR处理器已初始化
      await this.initialize();

      console.log('开始处理多页图片文档，页数:', files.length);

      // 并行处理所有页面
      const pagePromises = files.map((file, index) => {
        return this.processImage(file, options)
          .then(result => ({
            index,
            result
          }))
          .catch(error => ({
            index,
            result: {
              success: false,
              error: error.message,
              content: []
            }
          }));
      });

      // 等待所有页面处理完成
      const pageResults = await Promise.all(pagePromises);

      // 按顺序合并结果
      const allContent = [];
      const pageMetadata = [];

      pageResults.forEach(({ index, result }) => {
        if (result.success) {
          allContent.push(...result.content);
          pageMetadata.push({
            page: index + 1,
            lines: result.content.length,
            confidence: result.metadata?.confidence || 0
          });
        }
      });

      console.log('多页文档处理完成，总行数:', allContent.length);

      return {
        success: true,
        content: allContent,
        metadata: {
          pages: files.length,
          pageDetails: pageMetadata
        }
      };
    } catch (error) {
      console.error('多页文档处理失败:', error);
      return {
        success: false,
        error: '多页文档处理失败: ' + error.message,
        content: []
      };
    }
  }

  /**
   * 检查OCR处理器是否可用
   * @returns {boolean} 是否可用
   */
  isSupported() {
    return !!Tesseract;
  }

  /**
   * 获取支持的语言列表
   * @returns {Array} 支持的语言列表
   */
  getSupportedLanguages() {
    // 返回常用语言列表
    return [
      { code: 'eng', name: '英语' },
      { code: 'chi_sim', name: '简体中文' },
      { code: 'chi_tra', name: '繁体中文' },
      { code: 'jpn', name: '日语' },
      { code: 'kor', name: '韩语' },
      { code: 'fra', name: '法语' },
      { code: 'deu', name: '德语' },
      { code: 'spa', name: '西班牙语' },
      { code: 'rus', name: '俄语' },
      { code: 'ara', name: '阿拉伯语' }
    ];
  }

  /**
   * 设置OCR语言
   * @param {string} lang - 语言代码
   */
  async setLanguage(lang) {
    try {
      await this.initialize();
      // Tesseract.js会在识别时使用指定语言，无需额外设置
      console.log('OCR语言设置为:', lang);
    } catch (error) {
      console.error('设置OCR语言失败:', error);
    }
  }
}

// 导出OCR处理器实例
export default new OCRProcessor();