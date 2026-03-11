const http = require('http');

// 测试留言功能
const postData = JSON.stringify({
    author: "测试用户",
    email: "test@example.com",
    content: "这是一个测试留言！博客看起来很不错，期待更多内容！"
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/guestbook',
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
        console.log('留言发表成功！');
        console.log('响应:', data);
        
        // 继续测试获取留言列表
        console.log('\n正在获取留言列表...');
        getGuestbookList();
    });
});

req.on('error', (e) => {
    console.error(`请求失败: ${e.message}`);
});

req.write(postData);
req.end();

// 获取留言列表
function getGuestbookList() {
    http.get('http://localhost:3000/api/guestbook', (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            const messages = JSON.parse(data);
            console.log(`获取到 ${messages.length} 条留言`);
            messages.forEach((msg, index) => {
                console.log(`\n[留言 ${index + 1}]`);
                console.log(`  作者: ${msg.author}`);
                console.log(`  内容: ${msg.content}`);
                console.log(`  时间: ${msg.createdAt}`);
            });
        });
    }).on('error', (e) => {
        console.error(`获取留言列表失败: ${e.message}`);
    });
}
