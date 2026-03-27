# Celestial-Mys项目集部署测试指南

## 🧪 本地测试

### 1. 生产环境构建测试
```bash
# 清理并构建
npm run clean-build

# 检查构建文件
ls -la build/

# 检查文件大小
du -sh build/
du -sh build/static/js/*.js
du -sh build/static/css/*.css
```

### 2. 本地服务测试
```bash
# 安装serve
npm install -g serve

# 在本地运行生产版本
serve -s build -l 3000

# 访问 http://localhost:3000 测试
```

### 3. 功能测试清单
- [ ] 页面加载正常
- [ ] 默认RDR项目显示
- [ ] 添加新项目功能
- [ ] 编辑项目功能
- [ ] 删除项目功能
- [ ] 图片上传功能
- [ ] 响应式设计
- [ ] 本地存储功能

## 🌐 线上部署测试

### 部署后立即检查
1. **基本功能**
   - [ ] 网站可访问
   - [ ] HTTPS正常工作
   - [ ] 重定向正确

2. **性能测试**
   ```bash
   # 使用curl测试响应时间
   curl -w "@curl-format.txt" -o /dev/null -s https://你的域名.com
   
   # 使用PageSpeed Insights
   # 访问: https://pagespeed.web.dev/
   ```

3. **安全测试**
   - [ ] SSL证书有效
   - [ ] 安全头正确设置
   - [ ] 无混合内容警告
   - [ ] CSP策略正确

### 跨浏览器测试
- [ ] Chrome (最新版)
- [ ] Firefox (最新版)
- [ ] Safari (最新版)
- [ ] Edge (最新版)
- [ ] 移动端 Chrome
- [ ] 移动端 Safari

### 设备测试
- [ ] 桌面电脑 (1920x1080)
- [ ] 笔记本电脑 (1366x768)
- [ ] 平板电脑 (iPad)
- [ ] 手机 (iPhone/Android)
- [ ] 横屏/竖屏模式

## 📊 监控配置

### 1. Google Analytics
```javascript
// 在index.html中添加
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Vercel Analytics (如果使用Vercel)
- 在Vercel控制台启用Analytics
- 查看实时用户数据
- 监控性能指标

### 3. 错误监控
```bash
# 安装Sentry
npm install @sentry/react @sentry/tracing
```

## 🚨 故障排除

### 常见问题及解决方案

#### 1. 部署失败
**症状**: 构建失败或部署超时
**解决**:
```bash
# 检查构建日志
vercel logs

# 清理缓存重新构建
rm -rf node_modules/.cache
npm run build --verbose
```

#### 2. SSL证书问题
**症状**: 浏览器显示"不安全"
**解决**:
1. 检查DNS记录是否正确
2. 等待DNS传播 (最多48小时)
3. 强制刷新SSL证书
   ```bash
   # Vercel
   vercel domains renew yourdomain.com
   ```

#### 3. 图片不显示
**症状**: 默认RDR图片显示为空白
**解决**:
1. 检查网络连接
2. 确认Unsplash API可用
3. 添加备用图片源

#### 4. 本地存储问题
**症状**: 项目数据不保存
**解决**:
1. 检查浏览器控制台错误
2. 确认localStorage可用
3. 测试隐私模式

## 📈 性能基准

### 目标指标
- **首次内容绘制 (FCP)**: < 1.5秒
- **最大内容绘制 (LCP)**: < 2.5秒
- **首次输入延迟 (FID)**: < 100毫秒
- **累积布局偏移 (CLS)**: < 0.1

### 测试工具
1. **Lighthouse** (Chrome DevTools)
2. **WebPageTest**
3. **GTmetrix**
4. **Pingdom**

## 🔄 持续集成

### GitHub Actions工作流
已配置自动部署到Vercel，每次推送到main分支时:
1. 自动运行测试
2. 构建生产版本
3. 部署到Vercel
4. 运行Lighthouse测试

### 手动触发部署
```bash
# 使用部署脚本
chmod +x deploy.sh
./deploy.sh vercel

# 或直接使用Vercel
vercel --prod
```

## 📱 PWA测试

### 安装测试
1. 在Chrome中访问网站
2. 点击地址栏的安装图标
3. 确认应用可以安装

### 离线功能测试
1. 安装PWA
2. 关闭网络连接
3. 重新打开应用
4. 确认基本功能可用

### 更新测试
1. 部署新版本
2. 重新访问网站
3. 确认自动更新

## 🎯 用户体验测试

### 导航测试
- [ ] 主页加载速度
- [ ] 项目列表滚动
- [ ] 表单交互流畅
- [ ] 图片加载优化

### 功能测试
- [ ] 添加项目流程
- [ ] 编辑项目流程
- [ ] 删除确认对话框
- [ ] 图片上传体验

### 无障碍测试
- [ ] 键盘导航
- [ ] 屏幕阅读器兼容
- [ ] 颜色对比度
- [ ] 焦点管理

## 📝 部署检查清单

### 部署前
- [ ] 代码审查完成
- [ ] 测试通过
- [ ] 版本号更新
- [ ] 文档更新

### 部署中
- [ ] 构建成功
- [ ] 部署日志正常
- [ ] 域名解析正确
- [ ] SSL证书生效

### 部署后
- [ ] 功能测试通过
- [ ] 性能测试达标
- [ ] 监控配置完成
- [ ] 备份策略就绪

## 🆘 紧急回滚

如果部署出现问题，立即回滚:

### Vercel回滚
```bash
# 查看部署历史
vercel list

# 回滚到上一个版本
vercel rollback <deployment-id>
```

### Netlify回滚
1. 进入Netlify控制台
2. 选择站点 → Deploys
3. 点击要回滚的版本
4. 选择 "Publish deploy"

### 通用回滚
1. 恢复上一个Git提交
2. 重新部署
3. 通知用户维护窗口