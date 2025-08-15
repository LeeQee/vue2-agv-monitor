<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-brand">Vue2 项目管理系统</div>
              <div class="nav-menu">
          <router-link to="/" class="nav-item" active-class="active">首页</router-link>
          <router-link to="/logicflow" class="nav-item" active-class="active">LogicFlow</router-link>
          <router-link to="/chat" class="nav-item" active-class="active">聊天室</router-link>
        </div>
    </nav>
    
    <div class="main-content">
      <div class="welcome-section">
        <h1>欢迎使用 Vue2 项目管理系统</h1>
        <p>这是一个集成了多种功能的项目管理系统</p>
        
        <div class="feature-grid">
          <div class="feature-card" @click="$router.push('/logicflow')">
            <div class="feature-icon">📊</div>
            <h3>LogicFlow</h3>
            <p>流程图设计工具，支持节点拖拽和连线</p>
          </div>
          
          <div class="feature-card" @click="$router.push('/chat')">
            <div class="feature-icon">💬</div>
            <h3>在线聊天室</h3>
            <p>实时聊天功能，支持多人在线交流</p>
          </div>
          
          <div class="feature-card"  @click="$router.push('/agv')">
            <div class="feature-icon">📝</div>
            <h3>文档管理</h3>
            <p>文档的创建、编辑和管理功能</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">👥</div>
            <h3>用户管理</h3>
            <p>用户信息管理和权限控制</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">⚙️</div>
            <h3>系统设置</h3>
            <p>系统配置和参数设置</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      
    }
  }
}
</script>

<style scoped>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
}

.nav-menu {
  display: flex;
  gap: 1rem;
}

.nav-item {
  padding: 0.5rem 1rem;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-item.active {
  background: rgba(255, 255, 255, 0.3);
}

.main-content {
  padding: 2rem;
}

.welcome-section {
  text-align: center;
  color: white;
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.welcome-section p {
  font-size: 1.2rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: white;
}

.feature-card p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  
  .welcome-section h1 {
    font-size: 2rem;
  }
  
  .feature-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
