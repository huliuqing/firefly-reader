#!/bin/bash

# 启动测试服务脚本
# 用于在开发环境中运行萤火虫应用

echo "正在启动萤火虫应用的测试服务..."

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
  echo "检测到未安装依赖，正在安装依赖..."
  npm install
fi

# 启动开发服务器
echo "正在启动开发服务器..."
echo "请在浏览器中访问 http://localhost:5173 查看应用"
npm run dev