<template>
    <div class="agv-monitor">
      <!-- SVG 工厂布局 -->
      <svg ref="factorySvg" :width="svgWidth" :height="svgHeight" class="factory-map">
        <!-- 立体库区 -->
        <rect v-for="(area, i) in warehouseAreas" :key="'area'+i"
              :x="area.x" :y="area.y" 
              :width="area.width" :height="area.height"
              fill="#e0e0e0" stroke="#999" />
        
        <!-- 路径系统 -->
        <path v-for="(path, i) in paths" :key="'path'+i"
              :d="path.d" 
              stroke="#4CAF50" stroke-width="8" fill="none" />
        
        <!-- 关键点位 -->
        <g v-for="(point, i) in keyPoints" :key="'point'+i">
          <circle :cx="point.x" :cy="point.y" r="5" fill="#FF5722" />
          <text :x="point.x + 8" :y="point.y - 8" 
                font-size="12" fill="#FF5722" font-weight="bold">
            {{ point.id }}
          </text>
        </g>
        
        <!-- AGV 小车 -->
        <g v-for="agv in agvs" :key="agv.id" 
           :transform="`translate(${agv.position.x}, ${agv.position.y}) rotate(${agv.direction})`">
          <rect x="-10" y="-8" width="20" height="16" rx="3"
                :fill="getAgvColor(agv.status)" />
          <text x="0" y="5" text-anchor="middle" fill="white" font-size="10">
            {{ agv.id }}
          </text>
        </g>
      </svg>
      
      <!-- 状态面板 -->
      <div class="status-panel">
        <div v-for="agv in agvs" :key="'status'+agv.id" class="agv-status">
          <span>AGV{{ agv.id }}：</span>
          <span :class="['status', agv.status]">{{ statusText[agv.status] }}</span>
          <span>位置：{{ currentPoint(agv) }}</span>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AgvMonitor',
    data() {
      return {
        svgWidth: 800,
        svgHeight: 600,
        warehouseAreas: [
          { id: 'A1', x: 50, y: 50, width: 200, height: 150 },
          { id: 'A2', x: 300, y: 50, width: 200, height: 150 },
          { id: 'B1', x: 50, y: 250, width: 200, height: 150 },
          { id: 'B2', x: 300, y: 250, width: 200, height: 150 }
        ],
        paths: [
          { id: 'P1', d: 'M100,230 L100,50 L500,50 L500,230' },
          { id: 'P2', d: 'M300,50 L300,450' },
          { id: 'P3', d: 'M100,450 L500,450' }
        ],
        keyPoints: [
          { id: 'K1', x: 100, y: 230 }, 
          { id: 'K2', x: 300, y: 230 },
          { id: 'K3', x: 500, y: 230 },
          { id: 'K4', x: 100, y: 450 },
          { id: 'K5', x: 300, y: 450 },
          { id: 'K6', x: 500, y: 450 },
          { id: 'K7', x: 100, y: 50 },
          { id: 'K8', x: 300, y: 50 },
          { id: 'K9', x: 500, y: 50 },
        ],
        agvs: [
          { id: '001', position: { x: 100, y: 230 }, direction: 0, status: 'moving', target: 'K7' },
          { id: '002', position: { x: 300, y: 450 }, direction: 90, status: 'loading', target: null },
          { id: '003', position: { x: 500, y: 230 }, direction: 180, status: 'idle', target: null }
        ],
        statusText: {
          moving: '运输中',
          loading: '装载中',
          unloading: '卸载中',
          idle: '待机',
          error: '故障'
        }
      }
    },
    mounted() {
      // 模拟实时数据更新（实际项目中使用 WebSocket）
      this.simulateRealTimeUpdates();
    },
    methods: {
      getAgvColor(status) {
        const colors = {
          moving: '#4CAF50',
          loading: '#FFC107',
          unloading: '#FF9800',
          idle: '#9E9E9E',
          error: '#F44336'
        };
        return colors[status] || '#000';
      },
      
      currentPoint(agv) {
        const point = this.keyPoints.find(p => 
          Math.abs(p.x - agv.position.x) < 10 && 
          Math.abs(p.y - agv.position.y) < 10
        );
        return point ? point.id : '路径中';
      },
      
      // 模拟实时更新（实际项目替换为 WebSocket 监听）
      simulateRealTimeUpdates() {
        setInterval(() => {
          this.agvs.forEach(agv => {
            if(agv.status === 'moving' && agv.target) {
              const targetPoint = this.keyPoints.find(p => p.id === agv.target);
              
              if(targetPoint) {
                // 计算移动方向
                const dx = targetPoint.x - agv.position.x;
                const dy = targetPoint.y - agv.position.y;
                agv.direction = Math.atan2(dy, dx) * 180 / Math.PI;
                
                // 计算新位置
                const distance = Math.sqrt(dx*dx + dy*dy);
                if(distance > 2) {
                  agv.position.x += dx * 0.05;
                  agv.position.y += dy * 0.05;
                } else {
                  // 到达目标点
                  agv.position = { ...targetPoint };
                  agv.status = 'loading';
                  setTimeout(() => {
                    agv.status = 'moving';
                    agv.target = agv.target === 'K8' ? 'K2' : 'K8';
                  }, 3000);
                //   setTimeout(() => {
                //     agv.status = 'moving';
                //     agv.target = agv.target === 'K3' ? 'K4' : 'K3';
                //   }, 3000);
                }
              }
            }
          });
        }, 100);
      }
    }
  }
  </script>
  
  <style>
  .agv-monitor {
    display: flex;
    font-family: Arial, sans-serif;
  }
  
  .factory-map {
    border: 1px solid #ccc;
    background: #f8f8f8;
    margin-right: 20px;
  }
  
  .status-panel {
    padding: 15px;
    background: #fff;
    border: 1px solid #ddd;
    min-width: 300px;
  }
  
  .agv-status {
    padding: 8px;
    margin-bottom: 10px;
    border-left: 4px solid;
  }
  
  .status {
    font-weight: bold;
    margin: 0 10px;
  }
  
  .moving { color: #4CAF50; border-color: #4CAF50; }
  .loading { color: #FFC107; border-color: #FFC107; }
  .unloading { color: #FF9800; border-color: #FF9800; }
  .idle { color: #9E9E9E; border-color: #9E9E9E; }
  .error { color: #F44336; border-color: #F44336; }
  </style>