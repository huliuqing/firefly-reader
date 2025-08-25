/**
 * 文档处理器模块
 * 支持PDF、图片(JPG/PNG)和Word文档(DOCX)的处理
 */

// 动态导入Tesseract.js
let Tesseract = null;

/**
 * PDF文档处理器
 */
class PDFProcessor {
    /**
     * 处理PDF文档
     * @param {File} file - PDF文件对象
     * @returns {Promise<Object>} 处理结果
     */
    async process(file) {
        let pdfjsLib = null;

        try {
            console.log('开始处理PDF文件:', file.name);

            // 动态导入pdfjs-dist库
            const pdfjsLibModule = await
            import ('pdfjs-dist');
            pdfjsLib = pdfjsLibModule.default || pdfjsLibModule;

            // 设置PDF.js worker路径 - 使用CDN版本避免Vite开发环境问题
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.54/build/pdf.worker.min.mjs';

            // 读取文件为ArrayBuffer
            const arrayBuffer = await this.readFileAsArrayBuffer(file);

            // 加载PDF文档
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            const numPages = pdf.numPages;

            // 提取所有页面的文本内容
            const content = [];
            for (let pageNum = 1; pageNum <= numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const textContent = await page.getTextContent();

                // 将文本内容按段落组织
                const pageText = textContent.items
                    .map(item => item.str)
                    .join(' ')
                    .trim();

                if (pageText) {
                    // 将页面文本分割成段落
                    const paragraphs = pageText
                        .split(/\n\s*\n/) // 以空行分割段落
                        .filter(paragraph => paragraph.trim() !== '')
                        .map(paragraph => paragraph.trim());

                    content.push(...paragraphs);
                }
            }

            // 返回处理结果
            return {
                success: true,
                content: content,
                pages: numPages,
                metadata: {
                    title: file.name,
                    author: 'Unknown',
                    subject: 'PDF Document',
                    keywords: 'pdf,document,reader'
                }
            };
        } catch (error) {
            console.error('PDF处理失败:', error);
            return {
                success: false,
                error: '无法处理PDF文件: ' + error.message
            };
        }
    }

    /**
     * 将File对象读取为ArrayBuffer
     * @param {File} file - 要读取的文件
     * @returns {Promise<ArrayBuffer>} 文件的ArrayBuffer
     */
    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = event => resolve(event.target.result);
            reader.onerror = error => reject(error);
            reader.readAsArrayBuffer(file);
        });
    }
}

/**
 * 图片OCR处理器
 */
class ImageProcessor {
    /**
     * 处理图片文件
     * @param {File} file - 图片文件对象
     * @returns {Promise<Object>} 处理结果
     */
    async process(file) {
        try {
            // 动态加载Tesseract.js
            if (!Tesseract) {
                const tesseractModule = await
                import ('tesseract.js');
                Tesseract = tesseractModule.default || tesseractModule;
            }

            console.log('开始OCR处理图片文件:', file.name);

            // 使用Tesseract.js进行OCR识别
            const result = await Tesseract.recognize(
                file,
                'chi_sim+chi_tra+eng', // 支持简体中文、繁体中文和英文
                {
                    logger: info => console.log('OCR进度:', info)
                }
            );

            // 将识别结果按段落分隔
            const paragraphs = result.data.text.split('\n').filter(text => text.trim() !== '');

            return {
                success: true,
                content: paragraphs,
                language: result.data.language,
                confidence: result.data.confidence,
                metadata: {
                    ocrEngine: 'Tesseract.js',
                    ocrVersion: Tesseract.version
                }
            };
        } catch (error) {
            console.error('OCR处理失败:', error);
            return {
                success: false,
                error: 'OCR识别失败: ' + error.message
            };
        }
    }
}

/**
 * Word文档处理器
 */
class WordProcessor {
    /**
     * 处理Word文档
     * @param {File} file - Word文件对象
     * @returns {Promise<Object>} 处理结果
     */
    async process(file) {
        let mammoth = null;

        try {
            console.log('开始处理Word文件:', file.name);

            // 动态导入mammoth库
            const mammothModule = await
            import ('mammoth');
            mammoth = mammothModule.default || mammothModule;

            // 读取文件为ArrayBuffer
            const arrayBuffer = await this.readFileAsArrayBuffer(file);

            // 使用mammoth解析Word文档
            const result = await mammoth.extractRawText({ arrayBuffer });

            // 将文本按段落分割
            const paragraphs = result.value
                .split('\n')
                .filter(paragraph => paragraph.trim() !== '')
                .map(paragraph => paragraph.trim());

            // 返回处理结果
            return {
                success: true,
                content: paragraphs,
                metadata: {
                    title: file.name,
                    created: new Date().toISOString(),
                    modified: new Date().toISOString(),
                    pages: Math.ceil(paragraphs.length / 10) // 粗略估算页数
                }
            };
        } catch (error) {
            console.error('Word处理失败:', error);
            return {
                success: false,
                error: '无法处理Word文件: ' + error.message
            };
        }
    }

    /**
     * 将File对象读取为ArrayBuffer
     * @param {File} file - 要读取的文件
     * @returns {Promise<ArrayBuffer>} 文件的ArrayBuffer
     */
    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = event => resolve(event.target.result);
            reader.onerror = error => reject(error);
            reader.readAsArrayBuffer(file);
        });
    }
}

/**
 * 文档处理器主类
 */
class DocumentProcessor {
    constructor() {
        this.pdfProcessor = new PDFProcessor();
        this.imageProcessor = new ImageProcessor();
        this.wordProcessor = new WordProcessor();
    }

    /**
     * 根据文件类型选择相应的处理器
     * @param {File} file - 文件对象
     * @returns {Promise<Object>} 处理结果
     */
    async process(file) {
        const fileType = this.getFileType(file.name);

        switch (fileType) {
            case 'pdf':
                return await this.pdfProcessor.process(file);
            case 'image':
                return await this.imageProcessor.process(file);
            case 'word':
                return await this.wordProcessor.process(file);
            default:
                return {
                    success: false,
                    error: '不支持的文件类型: ' + file.name
                };
        }
    }

    /**
     * 获取文件类型
     * @param {string} filename - 文件名
     * @returns {string} 文件类型
     */
    getFileType(filename) {
        const ext = filename.split('.').pop().toLowerCase();

        if (ext === 'pdf') {
            return 'pdf';
        } else if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext)) {
            return 'image';
        } else if (['doc', 'docx'].includes(ext)) {
            return 'word';
        } else {
            return 'unknown';
        }
    }
}

// 导出文档处理器实例
export default new DocumentProcessor();