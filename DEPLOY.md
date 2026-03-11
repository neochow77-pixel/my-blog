# 博客部署指南

## 部署方式对比

| 方式 | 难度 | 成本 | 适合人群 | 推荐度 |
|-----|------|------|---------|--------|
| **Vercel** | ⭐ 简单 | 免费 | 个人博客 | ⭐⭐⭐⭐⭐ |
| **Railway** | ⭐ 简单 | 免费额度 | 个人/小型项目 | ⭐⭐⭐⭐⭐ |
| **阿里云/腾讯云** | ⭐⭐⭐ 中等 | 50-100元/月 | 正式运营 | ⭐⭐⭐⭐ |
| **自建服务器** | ⭐⭐⭐⭐ 困难 | 硬件成本 | 技术爱好者 | ⭐⭐⭐ |

---

## 推荐方案一：Vercel部署（免费，最简单）

### 步骤：

1. **注册Vercel账号**
   - 访问 https://vercel.com
   - 用GitHub账号登录

2. **安装Vercel CLI**
   ```bash
   npm i -g vercel
   ```

3. **部署**
   ```bash
   cd E:\traecode\my-blog
   vercel
   ```

4. **按提示操作**
   - 确认项目路径
   - 选择框架（选"Other"）
   - 设置构建命令（留空）
   - 设置输出目录（留空）

5. **完成！** 会获得一个 `.vercel.app` 的域名

---

## 推荐方案二：Railway部署（免费额度）

### 步骤：

1. **注册Railway账号**
   - 访问 https://railway.app
   - 用GitHub登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 上传代码到GitHub

3. **部署**
   - Railway自动检测Node.js项目
   - 自动部署并分配域名

---

## 推荐方案三：阿里云/腾讯云（国内访问快）

### 需要准备：
- 云服务器（1核2G即可，约50-100元/月）
- 域名（可选，约50元/年）

### 部署步骤：

1. **购买云服务器**
   - 阿里云：https://www.aliyun.com
   - 腾讯云：https://cloud.tencent.com

2. **连接到服务器**
   ```bash
   ssh root@你的服务器IP
   ```

3. **安装Node.js**
   ```bash
   # Ubuntu/Debian
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **上传代码**
   - 使用FTP工具（如FileZilla）
   - 或使用Git克隆

5. **启动服务**
   ```bash
   cd /var/www/my-blog
   npm install
   npm start
   ```

6. **使用PM2保持运行**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "my-blog"
   pm2 startup
   pm2 save
   ```

7. **配置Nginx（推荐）**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## 数据备份提醒

部署前请备份 `data/` 目录下的文件：
- `posts.json` - 文章数据
- `comments.json` - 评论数据
- `guestbook.json` - 留言数据

---

## 快速部署脚本（Windows）

我为您准备了自动部署脚本：

### 1. Vercel一键部署
双击运行 `deploy-vercel.bat`

### 2. 导出静态文件
双击运行 `export-static.bat`
可以将博客导出为纯静态文件，上传到任何静态托管服务

---

## 推荐选择

**如果您想快速上线，免费使用：**
→ 选择 **Vercel** 或 **Railway**

**如果您想要国内访问速度快，正式运营：**
→ 选择 **阿里云/腾讯云**

**您倾向于哪种方案？** 我可以帮您：
1. 准备Vercel部署配置
2. 准备阿里云部署脚本
3. 或者导出静态文件
