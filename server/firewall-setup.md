# 防火墙配置说明

## Windows 防火墙配置

### 1. 开放端口 3002
```cmd
# 以管理员身份运行命令提示符
netsh advfirewall firewall add rule name="ChatRoom WebSocket" dir=in action=allow protocol=TCP localport=3002
```

### 2. 或者通过图形界面配置
1. 打开 "Windows Defender 防火墙"
2. 点击 "高级设置"
3. 选择 "入站规则" → "新建规则"
4. 选择 "端口" → "TCP" → "特定本地端口" → 输入 "3002"
5. 选择 "允许连接"
6. 选择所有配置文件（域、专用、公用）
7. 命名规则为 "ChatRoom WebSocket"

## 路由器配置

### 1. 端口转发
- 登录路由器管理界面
- 找到 "端口转发" 或 "Port Forwarding"
- 添加规则：
  - 外部端口：3002
  - 内部端口：3002
  - 内部 IP：你的电脑 IP 地址
  - 协议：TCP

### 2. 获取公网 IP
```cmd
# 查看公网 IP
curl ifconfig.me
# 或者访问：https://whatismyipaddress.com/
```

## 测试连接

### 1. 本地测试
```bash
# 在服务器上测试
telnet localhost 3002
```

### 2. 外部测试
```bash
# 从其他机器测试
telnet 你的公网IP 3002
```

## 安全注意事项

1. **仅开放必要端口**：只开放 3002 端口
2. **使用强密码**：如果添加身份验证
3. **定期更新**：保持系统和依赖包更新
4. **监控日志**：关注异常连接

## 常见问题

### Q: 端口已开放但仍然无法连接？
A: 检查：
- 防火墙规则是否正确
- 路由器端口转发是否配置
- 服务器是否正在运行
- 网络提供商是否阻止了端口

### Q: 如何查看当前开放的端口？
A: 
```cmd
# Windows
netstat -an | findstr 3002

# 或者使用 PowerShell
Get-NetTCPConnection -LocalPort 3002
```
