<template>
  <div class="chat-container">
    <div class="header">
      <button class="back-btn" @click="$router.push('/')">
        <i class="ri-arrow-left-line"></i>
        返回首页
      </button>
      <h2>在线聊天室</h2>
      <div class="status">
        <span :class="['status-dot', { 'connected': isConnected }]"></span>
        {{ isConnected ? '已连接' : '未连接' }}
      </div>
    </div>

    <div class="chat-main">
      <div class="chat-messages" ref="messageContainer">
        <div v-for="(message, index) in messages" :key="index" class="message-item">
          <div class="message-info">
            <span class="username" :class="{ 'self': message.username === username }">
              {{ message.username }}
            </span>
            <span class="time">{{ formatTime(message.timestamp) }}</span>
          </div>
          <div class="message-content" :class="{ 'self': message.username === username }">
            {{ message.content }}
          </div>
        </div>
      </div>

      <div class="chat-input-area">
        <div class="user-info">
          <input 
            v-model="username" 
            placeholder="请输入你的昵称" 
            class="username-input"
            :disabled="hasJoined"
          />
        </div>
        <div class="message-input-container">
          <input 
            v-model="newMessage" 
            placeholder="输入消息..." 
            class="message-input"
            @keyup.enter="sendMessage"
            :disabled="!isConnected"
          />
          <button 
            @click="sendMessage" 
            class="send-btn"
            :disabled="!isConnected || !newMessage.trim()"
          >
            <i class="ri-send-plane-fill"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="online-users">
      <h3>在线用户 ({{ onlineUsers.length }})</h3>
      <div class="user-list">
        <div v-for="user in onlineUsers" :key="user" class="user-item">
          <i class="ri-user-line"></i>
          {{ user }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import config from '../config/websocket.js'

export default {
  name: 'ChatRoom',
  data() {
    return {
      username: '',
      newMessage: '',
      messages: [],
      onlineUsers: [],
      isConnected: false,
      hasJoined: false,
      ws: null
    }
  },
  mounted() {
    this.initWebSocket()
  },
  beforeDestroy() {
    if (this.ws) {
      this.ws.close()
    }
  },
  methods: {
    initWebSocket() {
      // 使用配置文件中的 WebSocket 地址
      const wsUrl = config.wsUrl
      console.log('🔗 当前访问地址:', window.location.href)
      console.log('🔗 主机名/IP:', window.location.hostname)
      console.log('🔗 尝试连接到:', wsUrl)
      
      this.ws = new WebSocket(wsUrl)
      
      this.ws.onopen = () => {
        this.isConnected = true
        this.addSystemMessage('已连接到聊天室，请输入昵称开始聊天')
      }
      
      this.ws.onmessage = (event) => {
        const data = JSON.parse(event.data)
        this.handleWebSocketMessage(data)
      }
      
      this.ws.onclose = () => {
        this.isConnected = false
        this.addSystemMessage('连接已断开')
      }
      
      this.ws.onerror = (error) => {
        console.error('WebSocket 错误:', error)
        this.addSystemMessage('连接发生错误')
      }
    },
    
    handleWebSocketMessage(data) {
      switch (data.type) {
        case 'message':
          this.messages.push({
            username: data.username,
            content: data.content,
            timestamp: new Date()
          })
          break
        case 'userList':
          this.onlineUsers = data.users
          break
        case 'userJoined':
          this.addSystemMessage(`${data.username} 加入了聊天室`)
          break
        case 'userLeft':
          this.addSystemMessage(`${data.username} 离开了聊天室`)
          break
      }
      this.scrollToBottom()
    },
    
    sendMessage() {
      if (!this.newMessage.trim() || !this.username.trim()) return
      
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        // 如果还没有加入聊天室，先发送加入请求
        if (!this.hasJoined) {
          this.ws.send(JSON.stringify({
            type: 'join',
            username: this.username
          }))
          this.hasJoined = true
        }
        
        // 发送聊天消息
        this.ws.send(JSON.stringify({
          type: 'message',
          username: this.username,
          content: this.newMessage
        }))
        this.newMessage = ''
      }
    },
    
    addSystemMessage(content) {
      this.messages.push({
        username: '系统',
        content,
        timestamp: new Date(),
        isSystem: true
      })
      this.scrollToBottom()
    },
    
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.messageContainer
        container.scrollTop = container.scrollHeight
      })
    },
    
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleTimeString()
    }
  }
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #e9ecef;
  gap: 1rem;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.back-btn:hover {
  background: #0056b3;
}

.header h2 {
  margin: 0;
  color: #333;
  flex: 1;
}

.status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #666;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #dc3545;
}

.status-dot.connected {
  background: #28a745;
}

.chat-main {
  display: flex;
  flex: 1;
  gap: 1rem;
  padding: 1rem;
}

.chat-messages {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 1rem;
  overflow-y: auto;
  max-height: calc(100vh - 200px);
}

.message-item {
  margin-bottom: 1rem;
}

.message-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.username {
  font-weight: bold;
  color: #007bff;
}

.username.self {
  color: #28a745;
}

.time {
  font-size: 0.8rem;
  color: #999;
}

.message-content {
  background: #f8f9fa;
  padding: 0.75rem;
  border-radius: 8px;
  border-left: 3px solid #007bff;
  word-wrap: break-word;
}

.message-content.self {
  background: #e8f5e8;
  border-left-color: #28a745;
  text-align: right;
}

.chat-input-area {
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-info {
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
}

.username-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.message-input-container {
  display: flex;
  gap: 0.5rem;
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
}

.message-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.send-btn {
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.send-btn:hover:not(:disabled) {
  background: #0056b3;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.online-users {
  width: 250px;
  background: #fff;
  border-radius: 8px;
  padding: 1rem;
}

.online-users h3 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.1rem;
}

.user-list {
  max-height: 300px;
  overflow-y: auto;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-bottom: 1px solid #f0f0f0;
  color: #666;
}

.user-item:last-child {
  border-bottom: none;
}

.user-item i {
  color: #007bff;
}

@media (max-width: 768px) {
  .chat-main {
    flex-direction: column;
  }
  
  .chat-input-area,
  .online-users {
    width: 100%;
  }
  
  .header {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
