# 深圳市晶凡硕新材料科技有限公司官网 - 部署指南

## ☁️ Cloudflare Pages 部署

### 部署步骤

1. **登录 Cloudflare**
   - 访问 https://dash.cloudflare.com/
   - 使用账号登录

2. **创建 Pages 项目**
   - 点击左侧菜单的 "Pages"
   - 点击 "Create a project"
   - 选择 "Connect to Git"

3. **连接 GitHub 仓库**
   - 选择 `huajunlin1990/jingfanshuo-website` 仓库
   - 点击 "Begin setup"

4. **配置构建设置**
   - **Project name**: `jingfanshuo-website`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: 留空
   - 点击 "Save and Deploy"

5. **等待部署完成**
   - Cloudflare 会自动构建并部署
   - 部署完成后会显示项目 URL

### 访问网站

部署完成后，网站将在以下地址访问：
```
https://jingfanshuo-website.pages.dev
```

### 自定义域名（可选）
- 在 Cloudflare Pages 项目设置中添加自定义域名
- 配置 DNS 记录指向 Cloudflare

---

## 🚀 GitHub Pages 部署

### 部署步骤

1. **添加远程仓库**
   ```bash
   cd d:\workspace\jingfanshuo-website
   git remote add origin https://github.com/huajunlin1990/jingfanshuo-website.git
   ```

2. **推送代码**
   ```bash
   git push -u origin main
   ```

3. **配置 vite.config.ts**
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/jingfanshuo-website/',
   })
   ```

4. **部署到 GitHub Pages**
   ```bash
   npm run deploy
   ```

5. **配置 GitHub Pages**
   - 进入仓库 → Settings → Pages
   - Source 选择 `gh-pages` 分支
   - 点击 "Save"

### 访问网站

```
https://huajunlin1990.github.io/jingfanshuo-website/
```

---

## ✅ 已完成的配置

- ✅ 安装了 `gh-pages` 依赖
- ✅ 添加了 `deploy` 脚本
- ✅ 配置支持 Cloudflare Pages 和 GitHub Pages

## 📁 项目结构

```
jingfanshuo-website/
├── src/
│   ├── components/
│   ├── pages/
│   ├── data/
│   └── index.css
├── dist/              # 构建产物
└── package.json
```
