const http = require('http');

http.get('http://localhost:3000/api/posts', (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        const posts = JSON.parse(data);
        console.log(`获取到 ${posts.length} 篇文章\n`);
        
        posts.forEach((post, index) => {
            console.log(`[文章 ${index + 1}]`);
            console.log(`  标题: ${post.title}`);
            console.log(`  摘要: ${post.summary}`);
            console.log(`  标签: ${post.tags.join(', ')}`);
            console.log(`  浏览: ${post.views} 次`);
            console.log(`  时间: ${post.createdAt}`);
            console.log('');
        });
    });
}).on('error', (e) => {
    console.error(`获取文章列表失败: ${e.message}`);
});
