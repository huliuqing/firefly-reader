# 萤火虫 - 智能语音阅读器

"萤火虫：让声音更有温度" 是一个专为视障人士设计的在线文档阅读器，支持多种文档格式的上传和语音朗读功能。该项目旨在通过技术手段帮助视障人士更好地获取和处理文档信息，提升他们的阅读体验。

## 功能特性

- 📄 **多格式支持**: 支持 PDF、图片(JPG/PNG)和 Word 文档(DOCX)等多种文档格式
- 🔊 **语音朗读**: 将文档内容转换为语音进行播放
- ♿ **无障碍设计**: 专为视障人士设计，支持屏幕阅读器和键盘导航
- ⚙️ **个性化设置**: 允许用户根据个人喜好调整语音参数和界面设置
- 🎛️ **便捷操作**: 提供键盘导航和快捷键操作支持

## 技术栈

- **前端框架**: Vue 3
- **构建工具**: Vite
- **样式框架**: Tailwind CSS
- **图标库**: Font Awesome
- **浏览器API**: Web Speech API, File API

## 目录结构

```
firefly-reader/
├── index.html
├── README.md
├── package.json
├── vite.config.js
├── jest.config.js
├── .gitignore
├── scripts/
│   ├── start-dev.sh            # 启动测试服务脚本
│   └── start-prod.sh           # 启动生产服务脚本
├── docs/
│   ├── prd.md                  # 产品需求文档
│   ├── ui-design.md            # UI设计规范
│   ├── v0.0.2_tasks.md         # 版本任务列表
│   └── project-guidelines.md   # 项目开发规范
├── src/
│   ├── main.js                 # 项目入口文件
│   ├── App.vue                 # 主应用组件
│   ├── components/             # 组件目录
│   │   ├── DocumentUploader.vue # 文档上传组件
│   │   ├── DocumentReader.vue   # 文档阅读组件
│   │   ├── Settings.vue         # 设置组件
│   │   └── HelpAndFeedback.vue  # 帮助与反馈组件
│   ├── pages/                  # 页面目录
│   ├── assets/                 # 静态资源目录
│   └── utils/                  # 工具函数目录
│       ├── documentProcessor.js # 文档处理工具
│       ├── speechSynthesizer.js # 语音合成工具
│       ├── storage.js          # 本地存储工具
│       ├── accessibility.js    # 无障碍功能工具
│       └── theme.js            # 主题管理工具
├── tests/
│   ├── setup.js                # 测试环境设置
│   ├── unit/                   # 单元测试
│   ├── integration/            # 集成测试
│   ├── performance/            # 性能测试
│   └── e2e/                    # 端到端测试
└── coverage/                   # 测试覆盖率报告
```

## 开发规范

### 设计规范

- **主色调**: 紫色 (#7272AA)
- **圆角设计**: 统一使用 8px 圆角
- **无障碍优先**: 所有设计都以无障碍访问为首要考虑

### 组件开发规范

1. 所有组件使用 Vue 3 单文件组件格式
2. 组件需包含完整的无障碍访问支持（键盘导航、屏幕阅读器标签等）
3. 组件需提供清晰的事件接口
4. 组件样式需符合设计规范

### 键盘快捷键

- `Ctrl+U`: 上传文档
- `Ctrl+Shift+P`: 播放/暂停
- `Ctrl+Shift+→`: 下一段
- `Ctrl+Shift+←`: 上一段
- `Ctrl+H`: 切换高对比度模式
- `Ctrl+G`: 切换语音引导

## 安装和运行

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

### 使用脚本启动（推荐）

```bash
# 启动测试服务
./scripts/start-dev.sh

# 启动生产服务
./scripts/start-prod.sh
```

### 手动运行命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

访问 `http://localhost:5173` 查看应用。

### 运行测试

```bash
# 运行所有单元测试
npm run test:unit

# 运行集成测试
npm run test:integration

# 运行性能测试
npm run test:performance

# 运行端到端测试
npm run test:e2e

# 运行测试并监视文件变化
npm run test:watch

# 运行所有测试并生成覆盖率报告
npm run test:coverage

# 运行所有测试
npm test
```

### 直接在浏览器中打开

您也可以直接在浏览器中打开 `index.html` 文件来查看应用效果：

```
file:///Users/huliuqing/workspace/html/firefly-reader/index.html
```

## 项目任务进度

当前已完成 v0.0.2 版本的前三个阶段任务：

### 第一阶段：UI/UX实现与设计统一 ✅
- [x] 将现有青色主题(#06B6D4)调整为紫色主题(#7272AA)
- [x] 统一圆角设计为8px
- [x] 确保所有组件符合设计规范
- [x] 实现基本HTML结构
- [x] 完成CSS样式设计
- [x] 确保无障碍访问特性（焦点管理、键盘导航）

### 第二阶段：核心功能实现 ✅
- [x] 实现PDF文档处理（使用模拟实现）
- [x] 实现图片OCR识别（使用模拟实现）
- [x] 实现Word文档处理（使用模拟实现）
- [x] 实现文本内容提取与格式化
- [x] 实现文件选择功能
- [x] 实现拖拽上传功能
- [x] 实现多格式文件支持（PDF、图片、Word）
- [x] 实现文件处理状态提示（处理中、错误提示）
- [x] 实现键盘导航支持
- [x] 实现快捷键操作支持
- [x] 实现文档内容分段显示
- [x] 实现语音播放控制（播放/暂停、上一段/下一段）
- [x] 实现语速调节功能（0.7x-1.3x）
- [x] 实现内容标记功能
- [x] 实现段落高亮显示
- [x] 实现语音类型选择（默认、男声、女声）
- [x] 实现默认语速设置
- [x] 实现自动播放开关
- [x] 实现高对比度模式
- [x] 实现语音引导开关
- [x] 实现最近文档清除功能

### 第三阶段：无障碍优化 ✅
- [x] 完善键盘导航支持
- [x] 实现快捷键操作
- [x] 优化焦点管理
- [x] 实现页面加载语音提示
- [x] 实现焦点变化自动播报
- [x] 实现操作完成语音反馈
- [x] 实现高对比度主题切换
- [x] 确保文本与背景有足够对比度
- [x] 符合WCAG 2.0 AA级别标准

## 核心功能模块

### 文档处理模块
- **PDFProcessor**: 处理PDF文档
- **ImageProcessor**: 处理图片文件（OCR识别）
- **WordProcessor**: 处理Word文档
- **DocumentProcessor**: 主处理器，根据文件类型分发处理任务

### 语音合成模块
- **SpeechSynthesizer**: 使用Web Speech API实现文本到语音转换
- 支持语速调节（0.7x-1.3x）
- 支持语音类型选择（默认、男声、女声）

### 存储模块
- **StorageManager**: 管理本地存储
- 保存用户设置
- 保存文档历史记录

### 无障碍功能模块
- **AccessibilityHelper**: 提供屏幕阅读器支持和键盘导航增强
- **ThemeManager**: 管理应用主题和高对比度模式

## 测试

本项目包含全面的测试套件，确保代码质量和功能正确性：

- **单元测试**: 针对每个独立模块和功能进行测试
- **集成测试**: 测试多个模块之间的交互
- **性能测试**: 确保应用在各种负载下的性能表现
- **跨浏览器兼容性测试**: 确保在不同浏览器中的兼容性
- **覆盖率报告**: 确保大部分代码都被测试覆盖

## 后续迭代方向

### 功能增强
- 集成真实的OCR API（如阿里云OCR API）替代模拟实现
- 增加更多文档格式支持（如EPUB、TXT等）
- 添加书签功能，方便用户回到特定位置
- 增加文档搜索功能
- 支持文档内容的复制和导出

### 用户体验优化
- 优化语音合成的自然度和流畅性
- 增强键盘导航的便捷性
- 提供更多个性化设置选项
- 改进界面的无障碍访问性
- 增加夜间模式

## 许可证

本项目仅供学习和参考使用。