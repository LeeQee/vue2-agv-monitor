// WebSocket 配置文件 - 动态获取地址
function getWebSocketUrl() {
  // 获取当前访问的主机名/IP
  const host = '118.118.5.129'
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  const port = process.env.VUE_APP_WS_PORT || '3002'
  
  // 如果是本地开发环境
  // if (host === 'localhost' || host === '127.0.0.1') {
  //   return `${protocol}//localhost:${port}`
  // }
  
  // 如果是其他 IP 访问，使用访问者的 IP
  return `${protocol}//${host}:${port}`
}

const config = {
  wsUrl: getWebSocketUrl()
}

// 调试信息
console.log('🔧 当前访问主机:', window.location.hostname)
console.log('🔧 动态生成的 WebSocket URL:', config.wsUrl)

export default config
