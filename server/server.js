const WebSocket = require('ws');
const http = require('http');
const cors = require('cors');

// 创建 HTTP 服务器
const server = http.createServer();

// 创建 WebSocket 服务器
const wss = new WebSocket.Server({ server });

// 存储连接的客户端
const clients = new Map();
const onlineUsers = new Set();

console.log('🚀 WebSocket 聊天室服务器启动中...');

// WebSocket 连接处理
wss.on('connection', (ws, req) => {
  console.log('🔗 新的客户端连接');
  
  let currentUser = null;
  
  // 发送欢迎消息
  ws.send(JSON.stringify({
    type: 'system',
    content: '欢迎来到聊天室！请输入你的昵称开始聊天。'
  }));
  
  // 处理消息
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      console.log('📨 收到消息:', data);
      
      switch (data.type) {
        case 'join':
          // 用户加入聊天室
          if (data.username && data.username.trim()) {
            const username = data.username.trim();
            
            // 检查用户名是否已存在
            if (onlineUsers.has(username)) {
              ws.send(JSON.stringify({
                type: 'error',
                content: '用户名已存在，请选择其他昵称'
              }));
              return;
            }
            
            currentUser = username;
            clients.set(ws, username);
            onlineUsers.add(username);
            
            // 广播用户加入消息
            broadcast({
              type: 'userJoined',
              username: username
            });
            
            // 发送当前在线用户列表
            broadcastUserList();
            
            console.log(`👋 ${username} 加入了聊天室`);
          }
          break;
          
        case 'message':
          // 聊天消息
          if (currentUser && data.content && data.content.trim()) {
            const messageData = {
              type: 'message',
              username: currentUser,
              content: data.content.trim(),
              timestamp: new Date().toISOString()
            };
            
            // 广播消息给所有用户
            broadcast(messageData);
            console.log(`💬 ${currentUser}: ${data.content}`);
          }
          break;
          
        case 'typing':
          // 用户正在输入
          if (currentUser) {
            broadcast({
              type: 'typing',
              username: currentUser
            });
          }
          break;
          
        default:
          console.log('❓ 未知消息类型:', data.type);
      }
    } catch (error) {
      console.error('❌ 消息解析错误:', error);
      ws.send(JSON.stringify({
        type: 'error',
        content: '消息格式错误'
      }));
    }
  });
  
  // 处理连接关闭
  ws.on('close', () => {
    if (currentUser) {
      console.log(`👋 ${currentUser} 离开了聊天室`);
      
      // 从在线用户列表中移除
      onlineUsers.delete(currentUser);
      clients.delete(ws);
      
      // 广播用户离开消息
      broadcast({
        type: 'userLeft',
        username: currentUser
      });
      
      // 更新在线用户列表
      broadcastUserList();
    }
  });
  
  // 处理错误
  ws.on('error', (error) => {
    console.error('❌ WebSocket 错误:', error);
  });
});

// 广播消息给所有连接的客户端
function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// 广播在线用户列表
function broadcastUserList() {
  const userList = Array.from(onlineUsers);
  broadcast({
    type: 'userList',
    users: userList
  });
}

// 启动服务器
const PORT = process.env.PORT || 3002;
const HOST = '0.0.0.0'; // 监听所有网络接口，允许外部访问

server.listen(PORT, HOST, () => {
  console.log(`✅ 聊天室服务器运行在端口 ${PORT}`);
  console.log(`🌐 WebSocket 地址: ws://localhost:${PORT}`);
  console.log(`📱 外部访问地址: ws://${HOST}:${PORT}`);
  console.log(`🔒 注意：服务器已配置为接受外部连接`);
});

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭服务器...');
  wss.close(() => {
    console.log('✅ WebSocket 服务器已关闭');
    server.close(() => {
      console.log('✅ HTTP 服务器已关闭');
      process.exit(0);
    });
  });
});

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('❌ 未捕获的异常:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ 未处理的 Promise 拒绝:', reason);
});
