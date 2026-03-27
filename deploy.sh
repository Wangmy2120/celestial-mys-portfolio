#!/bin/bash

# Celestial-Mys项目集部署脚本
# 使用方法: ./deploy.sh [平台]
# 可选平台: vercel, netlify, github, cloudflare

set -e  # 遇到错误时退出

echo "🚀 Celestial-Mys项目集部署脚本"
echo "=================================="

# 检查参数
PLATFORM=${1:-vercel}

# 清理之前的构建
echo "🧹 清理旧构建文件..."
rm -rf build
rm -rf .vercel
rm -rf .netlify

# 安装依赖
echo "📦 安装依赖..."
npm ci --only=production

# 生产环境构建
echo "🔨 执行生产环境构建..."
npm run build

echo "✅ 构建完成！"
echo "📁 构建文件大小:"
du -sh build/

# 根据平台执行部署
case $PLATFORM in
  vercel)
    echo "🌐 部署到 Vercel..."
    if ! command -v vercel &> /dev/null; then
      echo "📦 安装 Vercel CLI..."
      npm install -g vercel
    fi
    
    echo "🔑 请登录 Vercel (如果尚未登录)..."
    vercel login
    
    echo "🚀 开始部署..."
    vercel --prod
    ;;
    
  netlify)
    echo "🌐 部署到 Netlify..."
    if ! command -v netlify &> /dev/null; then
      echo "📦 安装 Netlify CLI..."
      npm install -g netlify-cli
    fi
    
    echo "🔑 请登录 Netlify (如果尚未登录)..."
    netlify login
    
    echo "🚀 开始部署..."
    netlify deploy --prod --dir=build
    ;;
    
  github)
    echo "🌐 部署到 GitHub Pages..."
    
    # 检查是否在Git仓库中
    if [ ! -d ".git" ]; then
      echo "❌ 当前目录不是Git仓库"
      echo "请先初始化Git仓库: git init && git add . && git commit -m 'Initial commit'"
      exit 1
    fi
    
    # 安装gh-pages
    echo "📦 安装 gh-pages..."
    npm install --save-dev gh-pages
    
    # 更新package.json
    echo "📝 更新package.json配置..."
    if ! grep -q "homepage" package.json; then
      # 需要手动设置homepage为你的GitHub Pages URL
      echo "⚠️  请在package.json中添加: \"homepage\": \"https://[你的用户名].github.io/[仓库名]\""
      exit 1
    fi
    
    # 添加部署脚本
    if ! grep -q "predeploy" package.json; then
      echo "📝 添加部署脚本到package.json..."
      # 这里需要手动编辑package.json
      echo "请手动在package.json的scripts中添加:"
      echo "\"predeploy\": \"npm run build\","
      echo "\"deploy\": \"gh-pages -d build\""
      exit 1
    fi
    
    echo "🚀 开始部署到GitHub Pages..."
    npm run deploy
    ;;
    
  cloudflare)
    echo "🌐 部署到 Cloudflare Pages..."
    echo "📋 请按照以下步骤操作:"
    echo "1. 访问 https://dash.cloudflare.com/"
    echo "2. 点击 'Pages' -> 'Create a project'"
    echo "3. 连接你的Git仓库或直接上传build文件夹"
    echo "4. 构建命令: npm run build"
    echo "5. 输出目录: build"
    echo "6. 点击 'Save and Deploy'"
    ;;
    
  *)
    echo "❌ 未知平台: $PLATFORM"
    echo "可用平台: vercel, netlify, github, cloudflare"
    exit 1
    ;;
esac

echo "🎉 部署完成！"
echo "=================================="
echo "📋 后续步骤:"
echo "1. 配置自定义域名 (可选)"
echo "2. 设置环境变量 (如果需要)"
echo "3. 启用自动部署 (推荐)"
echo "4. 测试网站功能"
echo "=================================="