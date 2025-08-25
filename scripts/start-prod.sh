#!/bin/bash

# 启动生产服务脚本
# 用于构建并启动萤火虫应用的生产版本

echo "正在启动萤火虫应用的生产服务..."

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
  echo "检测到未安装依赖，正在安装依赖..."
  npm install
fi

# 构建生产版本
echo "正在构建生产版本..."
npm run build

# 检查构建是否成功
if [ $? -eq 0 ]; then
  echo "构建成功！"
  echo "正在启动生产服务器..."
  echo "请在浏览器中访问 http://localhost:5173 查看应用"
  npm run preview
else
  echo "构建失败，请检查代码和依赖。"
  exit 1
fi