# GitHub Pages 部署指南

## 已完成配置

1. ✅ 已安装 `gh-pages` 依赖
2. ✅ 已更新 `package.json` 配置：
   - 添加了 `predeploy` 和 `deploy` 脚本
   - 设置了 `homepage` 为 `https://Wangmy2120.github.io/celestial-mys-portfolio`
3. ✅ 项目已构建成功

## 下一步操作

### 1. 创建GitHub仓库
访问 https://github.com/new 创建名为 `celestial-mys-portfolio` 的仓库。

### 2. 推送代码到GitHub
```bash
# 如果还没有添加远程仓库
git remote add origin https://github.com/Wangmy2120/celestial-mys-portfolio.git

# 推送代码
git push -u origin master
```

### 3. 启用GitHub Pages
1. 访问你的仓库：https://github.com/Wangmy2120/celestial-mys-portfolio
2. 点击 "Settings" → "Pages"
3. 在 "Source" 部分选择：
   - Branch: `gh-pages`
   - Folder: `/ (root)`
4. 点击 "Save"

### 4. 部署到GitHub Pages
```bash
npm run deploy
```

这个命令会：
1. 运行 `predeploy`：构建项目到 `build` 文件夹
2. 运行 `deploy`：将 `build` 文件夹推送到 `gh-pages` 分支

### 5. 访问你的网站
部署完成后，访问：https://wangmy2120.github.io/celestial-mys-portfolio

## 自动部署（可选）

要设置自动部署（每次推送到master分支时自动部署），创建 `.github/workflows/deploy-gh-pages.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main, master ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./build
```

## 故障排除

### 404错误
- 确保 `homepage` 在 `package.json` 中正确设置
- 等待几分钟让GitHub Pages生效
- 清除浏览器缓存

### 构建失败
```bash
# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 部署失败
```bash
# 清理gh-pages缓存
rm -rf node_modules/.cache/gh-pages

# 重新部署
npm run deploy
```

## 项目信息
- 项目名称：Celestial-Mys项目集
- 技术栈：React + TypeScript
- 构建工具：Create React App
- 部署平台：GitHub Pages