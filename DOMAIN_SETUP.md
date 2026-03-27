# Celestial-Mys项目集域名配置指南

## 🌐 自定义域名设置

### 选项1：使用免费子域名
- **Vercel**: `celestial-mys-portfolio.vercel.app`
- **Netlify**: `celestial-mys-portfolio.netlify.app`
- **GitHub Pages**: `[用户名].github.io/celestial-mys-portfolio`

### 选项2：购买自定义域名
推荐域名注册商：
1. **Namecheap** - 性价比高
2. **Google Domains** - 简洁易用
3. **Cloudflare Registrar** - 成本价+免费隐私保护

建议域名：
- `celestial-mys.com`
- `celestial-mys.dev`
- `celestial-mys.work`
- `celestial-mys.site`

## 🔒 SSL证书配置

所有推荐平台都提供**免费自动SSL**：

### Vercel SSL配置
```bash
# 自动为所有部署启用SSL
# 无需额外配置
```

### Netlify SSL配置
1. 进入站点设置 → 域名管理
2. 添加自定义域名
3. Netlify自动申请Let's Encrypt证书
4. 等待DNS传播（最多24小时）

### Cloudflare SSL配置
1. 添加域名到Cloudflare
2. 更改Nameservers到Cloudflare
3. 在SSL/TLS设置中选择：
   - **Flexible** (推荐) - 仅加密浏览器到Cloudflare
   - **Full** - 端到端加密
   - **Full (strict)** - 最严格，需要有效证书

## 📝 DNS记录配置

### 对于根域名 (celestial-mys.com)
```
类型    名称      值
A       @        76.76.21.21 (Vercel IP)
CNAME   www      cname.vercel-dns.com
```

### 对于子域名 (portfolio.celestial-mys.com)
```
类型    名称      值
CNAME   portfolio cname.vercel-dns.com
```

## 🚀 快速部署步骤

### 使用Vercel（最简单）
```bash
# 1. 安装Vercel CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 部署
vercel --prod

# 4. 添加域名（部署后）
vercel domains add celestial-mys.com
```

### 使用Netlify
```bash
# 1. 安装Netlify CLI
npm install -g netlify-cli

# 2. 登录
netlify login

# 3. 初始化
netlify init

# 4. 部署
netlify deploy --prod

# 5. 在Netlify控制台添加域名
```

## ⚡ 性能优化建议

### 1. 启用CDN缓存
```http
# 在响应头中添加
Cache-Control: public, max-age=31536000
```

### 2. 图片优化
- 使用WebP格式
- 实现懒加载
- 设置合适的图片尺寸

### 3. 代码分割
- React默认支持代码分割
- 考虑按路由分割

### 4. 监控和分析
- 添加Google Analytics
- 使用Vercel Analytics（免费）
- 配置错误监控（Sentry）

## 🛡️ 安全建议

1. **内容安全策略 (CSP)**
2. **XSS防护头**
3. **HTTPS重定向**
4. **子资源完整性 (SRI)**
5. **定期更新依赖**

## 📊 监控和维护

### 定期检查
- [ ] SSL证书有效期
- [ ] 域名续费状态
- [ ] 依赖安全更新
- [ ] 网站性能评分
- [ ] 用户反馈收集

### 备份策略
1. 代码备份到GitHub
2. 数据库备份（如果需要）
3. 配置文件备份
4. 用户数据导出功能

## 🆘 故障排除

### 常见问题
1. **DNS传播延迟** - 等待24-48小时
2. **SSL证书未生效** - 检查CAA记录
3. **混合内容警告** - 确保所有资源使用HTTPS
4. **CORS问题** - 配置正确的CORS头

### 联系支持
- Vercel: support@vercel.com
- Netlify: support@netlify.com
- Cloudflare: https://dash.cloudflare.com/?to=/:account/support