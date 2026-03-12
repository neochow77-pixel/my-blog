const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// 数据文件路径
const DATA_DIR = path.join(__dirname, 'data');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const COMMENTS_FILE = path.join(DATA_DIR, 'comments.json');
const GUESTBOOK_FILE = path.join(DATA_DIR, 'guestbook.json');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// 初始化数据文件
function initDataFile(filePath, defaultData = []) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
}

initDataFile(POSTS_FILE);
initDataFile(COMMENTS_FILE);
initDataFile(GUESTBOOK_FILE);

// 读取数据
function readData(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// 写入数据
function writeData(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ========== 文章API ==========

// 获取所有文章
app.get('/api/posts', (req, res) => {
    const posts = readData(POSTS_FILE);
    // 按时间倒序排列
    posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(posts);
});

// 获取单篇文章
app.get('/api/posts/:id', (req, res) => {
    const posts = readData(POSTS_FILE);
    const post = posts.find(p => p.id === req.params.id);
    if (post) {
        // 增加浏览量
        post.views = (post.views || 0) + 1;
        writeData(POSTS_FILE, posts);
        res.json(post);
    } else {
        res.status(404).json({ error: '文章不存在' });
    }
});

// 创建文章
app.post('/api/posts', (req, res) => {
    const { title, content, summary, tags } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ error: '标题和内容不能为空' });
    }
    
    const posts = readData(POSTS_FILE);
    const newPost = {
        id: uuidv4(),
        title,
        content,
        summary: summary || content.substring(0, 100) + '...',
        tags: tags || [],
        createdAt: new Date().toISOString(),
        views: 0
    };
    
    posts.push(newPost);
    writeData(POSTS_FILE, posts);
    
    res.json(newPost);
});

// 删除文章
app.delete('/api/posts/:id', (req, res) => {
    const posts = readData(POSTS_FILE);
    const updatedPosts = posts.filter(p => p.id !== req.params.id);
    
    if (updatedPosts.length === posts.length) {
        return res.status(404).json({ error: '文章不存在' });
    }
    
    writeData(POSTS_FILE, updatedPosts);
    res.json({ message: '文章已删除' });
});

// 更新文章
app.put('/api/posts/:id', (req, res) => {
    const { title, content, summary, tags } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ error: '标题和内容不能为空' });
    }
    
    const posts = readData(POSTS_FILE);
    const postIndex = posts.findIndex(p => p.id === req.params.id);
    
    if (postIndex === -1) {
        return res.status(404).json({ error: '文章不存在' });
    }
    
    posts[postIndex] = {
        ...posts[postIndex],
        title,
        content,
        summary: summary || content.substring(0, 100) + '...',
        tags: tags || []
    };
    
    writeData(POSTS_FILE, posts);
    res.json(posts[postIndex]);
});

// ========== 评论API ==========

// 获取文章评论
app.get('/api/posts/:postId/comments', (req, res) => {
    const comments = readData(COMMENTS_FILE);
    const postComments = comments.filter(c => c.postId === req.params.postId);
    // 按时间正序排列
    postComments.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    res.json(postComments);
});

// 添加评论
app.post('/api/posts/:postId/comments', (req, res) => {
    const { author, content } = req.body;
    
    if (!author || !content) {
        return res.status(400).json({ error: '昵称和评论内容不能为空' });
    }
    
    const comments = readData(COMMENTS_FILE);
    const newComment = {
        id: uuidv4(),
        postId: req.params.postId,
        author: author.substring(0, 20), // 限制长度
        content: content.substring(0, 500), // 限制长度
        createdAt: new Date().toISOString()
    };
    
    comments.push(newComment);
    writeData(COMMENTS_FILE, comments);
    
    res.json(newComment);
});

// ========== 留言板API ==========

// 获取所有留言
app.get('/api/guestbook', (req, res) => {
    const messages = readData(GUESTBOOK_FILE);
    // 按时间倒序排列
    messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(messages);
});

// 添加留言
app.post('/api/guestbook', (req, res) => {
    const { author, content, email } = req.body;
    
    if (!author || !content) {
        return res.status(400).json({ error: '昵称和留言内容不能为空' });
    }
    
    const messages = readData(GUESTBOOK_FILE);
    const newMessage = {
        id: uuidv4(),
        author: author.substring(0, 20),
        content: content.substring(0, 1000),
        email: email ? email.substring(0, 50) : '',
        createdAt: new Date().toISOString(),
        replies: []
    };
    
    messages.push(newMessage);
    writeData(GUESTBOOK_FILE, messages);
    
    res.json(newMessage);
});

// 回复留言
app.post('/api/guestbook/:id/reply', (req, res) => {
    const { author, content } = req.body;
    
    if (!author || !content) {
        return res.status(400).json({ error: '昵称和回复内容不能为空' });
    }
    
    const messages = readData(GUESTBOOK_FILE);
    const message = messages.find(m => m.id === req.params.id);
    
    if (!message) {
        return res.status(404).json({ error: '留言不存在' });
    }
    
    const reply = {
        id: uuidv4(),
        author: author.substring(0, 20),
        content: content.substring(0, 500),
        createdAt: new Date().toISOString()
    };
    
    if (!message.replies) {
        message.replies = [];
    }
    message.replies.push(reply);
    
    writeData(GUESTBOOK_FILE, messages);
    
    res.json(reply);
});

// 所有其他路由返回index.html（支持前端路由）
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`🚀 博客服务器已启动！`);
    console.log(`📍 访问地址: http://localhost:${PORT}`);
    console.log('');
    console.log('功能列表：');
    console.log('  - 首页: 展示文章列表');
    console.log('  - 文章: 阅读文章 + 评论');
    console.log('  - 留言板: 访客留言互动');
    console.log('  - 关于: 个人介绍');
});
