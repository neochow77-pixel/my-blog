const http = require('http');

const postData = JSON.stringify({
    title: "欢迎使用我的个人博客",
    content: "这是我的第一篇博客文章！\n\n这个博客支持：\n- 📝 文章发布和浏览\n- 💬 留言互动\n- 🌙 暗色/亮色主题切换\n- 📱 响应式设计\n\n欢迎大家留言交流！",
    summary: "欢迎来到我的个人博客，这里将记录我的想法和创作。",
    tags: ["博客", "介绍", "测试"]
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/posts',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('文章发布成功！');
        console.log('响应:', data);
    });
});

req.on('error', (e) => {
    console.error(`请求失败: ${e.message}`);
});

req.write(postData);
req.end();
