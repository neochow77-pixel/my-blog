# 个人博客网站

一个简洁、美观、支持留言互动的个人博客系统。

## 功能特点

- ✅ **文章发布** - 支持Markdown格式，标签分类
- ✅ **留言互动** - 访客可以留言，支持回复
- ✅ **暗色主题** - 支持亮色/暗色主题切换
- ✅ **响应式设计** - 完美适配手机、平板、电脑
- ✅ **无需数据库** - 使用JSON文件存储，部署简单

## 快速开始

### 方式一：一键启动（推荐）

1. 确保已安装 [Node.js](https://nodejs.org/)（建议16+版本）
2. 双击运行 `START.bat`
3. 浏览器访问 http://localhost:3000

### 方式二：命令行启动

```bash
# 安装依赖
npm install

# 启动服务器
npm start

# 开发模式（自动重启）
npm run dev
```

## 使用说明

### 访问博客
- 首页：http://localhost:3000
- 留言板：http://localhost:3000/guestbook.html
- 关于页面：http://localhost:3000/about.html

### 发布文章

通过API接口发布文章：

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "文章标题",
    "content": "文章内容...",
    "summary": "文章摘要",
    "tags": ["标签1", "标签2"]
  }'
```

或者使用管理后台（待开发）

### 数据存储

所有数据存储在 `data/` 目录下：
- `posts.json` - 文章数据
- `comments.json` - 评论数据
- `guestbook.json` - 留言数据

## 项目结构

```
my-blog/
├── data/                   # 数据文件
│   ├── posts.json
│   ├── comments.json
│   └── guestbook.json
├── public/                 # 前端文件
│   ├── index.html         # 首页
│   ├── guestbook.html     # 留言板
│   ├── about.html         # 关于页面
│   ├── style.css          # 样式文件
│   └── main.js            # JavaScript功能
├── server.js              # 后端服务器
├── package.json           # 项目配置
├── START.bat              # Windows启动脚本
└── README.md              # 说明文档
```

## 技术栈

- **前端**：HTML5 + CSS3 + JavaScript（原生）
- **后端**：Node.js + Express
- **数据存储**：JSON文件
- **部署**：支持任何支持Node.js的平台

## 自定义配置

### 修改博客标题

编辑 `public/index.html`：
```html
<a href="index.html" class="nav-logo">你的博客名称</a>
```

### 修改个人介绍

编辑 `public/about.html` 中的内容。

### 修改主题颜色

编辑 `public/style.css` 中的CSS变量：
```css
:root {
    --primary-color: #4a90e2;  /* 主题色 */
    --bg-color: #f5f5f5;       /* 背景色 */
    --card-bg: #ffffff;        /* 卡片背景 */
    --text-color: #333333;     /* 文字颜色 */
}
```

## 部署到服务器

### 使用 PM2（推荐）

```bash
# 安装PM2
npm install -g pm2

# 启动服务
pm2 start server.js --name "my-blog"

# 设置开机自启
pm2 startup
pm2 save
```

### 使用 Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

## 注意事项

1. **数据备份**：定期备份 `data/` 目录下的JSON文件
2. **安全性**：生产环境建议添加用户认证
3. **性能**：文章数量过多时建议改用数据库存储

## 更新日志

### v1.0.0 (2024-03-08)
- ✨ 初始版本发布
- ✨ 文章发布和浏览
- ✨ 留言板功能
- ✨ 暗色主题支持
- ✨ 响应式设计

## 许可证

MIT License

---

**Enjoy blogging!** 🎉
