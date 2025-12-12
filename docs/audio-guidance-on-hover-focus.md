# 鼠标悬停和焦点聚焦时的语音播报引导功能需求文档

## 1. 需求概述

### 1.1 背景
Firefly Reader 是一款专为视障人士设计的在线文档阅读器。虽然目前已有基本的语音合成功能，但在界面交互方面仍有改进空间。当用户使用鼠标悬停在界面元素上或者通过 Tab 键导航到某个控件时，应该提供即时的语音播报引导，帮助用户了解当前所处的位置以及该元素的功能。

### 1.2 目标
实现一套完整的语音播报引导系统，在用户进行鼠标悬停或键盘导航聚焦时自动播报相关信息，提升视障用户的操作体验和效率。

## 2. 功能需求

### 2.1 鼠标悬停语音播报
- 当用户将鼠标悬停在任何可交互元素上时，自动播报该元素的用途和功能
- 支持的元素类型包括但不限于：
  - 导航链接
  - 操作按钮（上传、播放、暂停等）
  - 设置选项
  - 表单控件
  - 文档内容区域

### 2.2 键盘焦点语音播报
- 当用户通过 Tab 键或方向键导航到任何可交互元素时，自动播报该元素的相关信息
- 需要兼容屏幕阅读器，避免重复播报
- 支持标准键盘导航操作

### 2.3 播报内容规范
- 元素名称：清晰描述当前元素的标识
- 元素类型：说明这是按钮、链接还是其他类型的控件
- 功能描述：简要说明该元素的作用
- 状态信息（如适用）：例如按钮是否禁用、复选框是否选中等

### 2.4 特殊场景处理
- 对于动态内容区域，应播报内容摘要而非完整内容
- 对于列表项，应包含当前位置信息（如"第1项，共10项"）
- 对于进度条等控件，应播报当前进度值

## 3. 用户体验要求

### 3.1 时效性
- 悬停或聚焦触发播报的延迟应小于 200ms
- 如果用户快速移动鼠标或切换焦点，应取消之前的播报任务

### 3.2 可访问性
- 符合 WCAG 2.0 AA 级别标准
- 与主流屏幕阅读器（如 NVDA、JAWS）兼容
- 提供开关选项，允许用户启用或禁用此功能

### 3.3 语音控制
- 应与现有语音朗读功能协调工作
- 不打断正在进行的文档内容朗读
- 可设置不同的语音、语调或音量区别于主要内容播报

## 4. 技术实现要求

### 4.1 实现方式
- 利用 HTML 的 aria-label、aria-describedby 等属性增强语义
- 使用 JavaScript 事件监听器监控 mouseover/focus 事件
- 集成现有的 speechSynthesizer.js 模块

### 4.2 性能要求
- 事件监听不应影响页面响应速度
- 语音队列管理，防止多个语音播报冲突
- 内存泄漏预防机制

### 4.3 兼容性要求
- 支持 Chrome、Firefox、Safari 等主流浏览器
- 在移动端触摸屏上有相应适配（触碰时播报）

## 5. 现有组件影响分析

### 5.1 需要修改的组件
- [DocumentUploader.vue](file:///Users/huliuqing/workspace/html/firefly-reader/src/components/DocumentUploader.vue) - 文件上传区域和按钮
- [DocumentReader.vue](file:///Users/huliuqing/workspace/html/firefly-reader/src/components/DocumentReader.vue) - 播放控制按钮和内容区域
- [Settings.vue](file:///Users/huliuqing/workspace/html/firefly-reader/src/components/Settings.vue) - 所有设置选项
- [HelpAndFeedback.vue](file:///Users/huliuqing/workspace/html/firefly-reader/src/components/HelpAndFeedback.vue) - 帮助和反馈相关控件

### 5.2 工具类扩展
- [speechSynthesizer.js](file:///Users/huliuqing/workspace/html/firefly-reader/src/utils/speechSynthesizer.js) - 需要增加短文本播报接口
- [accessibility.js](file:///Users/huliuqing/workspace/html/firefly-reader/src/utils/accessibility.js) - 可能需要添加相关辅助功能

## 6. 测试要求

### 6.1 功能测试
- 验证各种控件的悬停和聚焦播报功能
- 确认播报内容准确且有用
- 测试快速切换场景下的表现

### 6.2 兼容性测试
- 在不同浏览器中测试功能一致性
- 与屏幕阅读器的协同工作测试

### 6.3 用户体验测试
- 邀请视障用户参与测试
- 收集关于播报时机和内容的反馈
- 优化播报内容的自然性和易理解性

## 7. 后续迭代建议

### 7.1 个性化设置
- 允许用户自定义播报详细程度
- 提供播报语音的选择功能
- 支持播报速度调节

### 7.2 智能上下文播报
- 根据用户操作历史提供上下文相关的指导信息
- 对复杂界面区域提供概览式播报