# GitHub + Vercel 部署指南

## 步骤一：创建GitHub仓库

### 1. 注册/登录GitHub
- 访问 https://github.com
- 注册账号或登录

### 2. 创建新仓库
- 点击右上角 "+" → "New repository"
- 仓库名称：`my-blog`（或您喜欢的名字）
- 选择 "Public"（公开）
- 勾选 "Add a README file"
- 点击 "Create repository"

### 3. 上传代码到GitHub

#### 方式A：使用Git命令（推荐）

在博客目录打开命令行，执行：

```bash
cd E:\traecode\my-blog

# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库（将下面的URL换成您的仓库地址）
git remote add origin https://github.com/您的用户名/my-blog.git

# 推送代码
git push -u origin main
```

#### 方式B：直接上传（更简单）

1. 在GitHub仓库页面，点击 "Add file" → "Upload files"
2. 将博客文件夹中的所有文件打包成ZIP
3. 上传ZIP文件
4. 点击 "Commit changes"

---

## 步骤二：在Vercel部署

### 1. 注册/登录Vercel
- 访问 https://vercel.com
- 点击 "Sign Up"
- 选择 "Continue with GitHub"
- 授权Vercel访问您的GitHub账号

### 2. 导入项目
- 点击 "Add New Project"
- 选择您的 `my-blog` 仓库
- 点击 "Import"

### 3. 配置项目
- **Framework Preset**: 选择 `Other`
- **Build Command**: 留空（不填）
- **Output Directory**: 留空（不填）
- 点击 "Deploy"

### 4. 等待部署完成
- Vercel会自动构建和部署
- 约1-2分钟后，会显示部署成功的链接
- 链接格式：`https://my-blog-xxx.vercel.app`

---

## 步骤三：自定义域名（可选）

### 使用Vercel提供的域名
- 默认就是 `https://xxx.vercel.app`
- 免费使用

### 使用自己的域名
1. 在Vercel项目设置中，点击 "Domains"
2. 输入您的域名，如 `www.yourdomain.com`
3. 按提示在域名服务商处添加DNS记录
4. 等待DNS生效（通常几分钟到几小时）

---

## 更新博客内容

以后更新博客，只需要：

1. 修改本地代码
2. 提交到GitHub：
   ```bash
   git add .
   git commit -m "更新内容"
   git push
   ```
3. Vercel会自动重新部署

---

## 常见问题

### Q1: 部署失败怎么办？
A: 检查以下几点：
- 确保 `vercel.json` 文件存在
- 确保 `server.js` 在根目录
- 检查Vercel的部署日志

### Q2: 数据会丢失吗？
A: 目前数据存储在JSON文件中，每次重新部署会保留。但建议定期备份 `data/` 目录。

### Q3: 如何备份数据？
A: 定期下载 `data/` 目录下的JSON文件，或设置自动备份。

---

## 快速检查清单

- [ ] 创建GitHub账号
- [ ] 创建仓库并上传代码
- [ ] 注册Vercel并连接GitHub
- [ ] 导入项目并部署
- [ ] 获得访问链接
- [ ] 测试网站功能

---

**有问题随时问我！**
