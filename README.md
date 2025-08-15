# Vue2 项目管理系统

这是一个基于 Vue2 的项目管理系统，集成了多种实用功能。

## 🚀 功能特性

### 📊 LogicFlow 流程图设计
- 支持节点拖拽和连线
- 丰富的节点类型
- 可导出流程图数据

### 💬 在线聊天室
- 基于 WebSocket 的实时聊天
- 多人在线交流
- 在线用户列表
- 系统消息通知

### 📝 文档管理（计划中）
- 文档的创建、编辑和管理

### 👥 用户管理（计划中）
- 用户信息管理和权限控制

### ⚙️ 系统设置（计划中）
- 系统配置和参数设置

## 🛠️ 技术栈

### 前端
- Vue 2.6.14
- Vue Router 3.6.5
- LogicFlow 2.0.16
- Remix Icon
- Sass

### 后端
- Node.js
- WebSocket (ws)
- CORS

## 📦 安装和运行

### 前端
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run serve

# 构建生产版本
npm run build
```

### 后端聊天室服务器
```bash
# 进入服务器目录
cd server

# 安装依赖
npm install

# 启动服务器
npm start

# 开发模式（需要 nodemon）
npm run dev
```

## 🌐 访问地址

### 本地访问
- **前端应用**: http://localhost:8080
- **聊天室**: http://localhost:8080/chat
- **LogicFlow**: http://localhost:8080/logicflow
- **WebSocket 服务器**: ws://localhost:3002

### 外部访问
- **前端应用**: http://你的公网IP:8080
- **聊天室**: http://你的公网IP:8080/chat
- **LogicFlow**: http://你的公网IP:8080/logicflow
- **WebSocket 服务器**: ws://你的公网IP:3002

> ⚠️ **注意**: 外部访问需要配置防火墙和端口转发，详见 `server/firewall-setup.md`

### 🔧 WebSocket 连接说明

- **本地访问**: 自动连接到 `ws://localhost:3002`
- **外部访问**: 自动连接到 `ws://访问者IP:3002`
- **生产环境**: 可配置固定服务器 IP

## 📱 使用说明

### 聊天室功能
1. 访问聊天室页面
2. 输入你的昵称
3. 开始聊天！
4. 查看在线用户列表
5. 实时接收消息

### LogicFlow 功能
1. 访问 LogicFlow 页面
2. 从左侧面板拖拽节点到画布
3. 连接节点创建流程图
4. 导出流程图数据

## 🔧 开发说明

### 项目结构
```
vue2-project/
├── src/
│   ├── components/          # 组件
│   │   ├── HelloWorld.vue   # LogicFlow 组件
│   │   └── ChatRoom.vue     # 聊天室组件
│   ├── views/               # 页面
│   │   └── Home.vue         # 主页面
│   ├── router/              # 路由配置
│   │   └── index.js
│   ├── App.vue              # 主应用组件
│   └── main.js              # 入口文件
├── server/                  # 后端服务器
│   ├── server.js            # WebSocket 服务器
│   └── package.json
└── package.json
```

### 添加新功能
1. 在 `src/components/` 创建新组件
2. 在 `src/router/index.js` 添加路由
3. 在 `src/views/Home.vue` 添加菜单项
4. 更新相关文档

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
