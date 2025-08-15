<template>
  <div id="logic-container">
    <div class="header">
      <button class="back-btn" @click="$router.push('/')">
        <i class="ri-arrow-left-line"></i>
        返回首页
      </button>
      <h2>LogicFlow 流程图设计</h2>
    </div>
    <div class="container" ref="container"></div>
    <div class="aside">
      <div class="aside-top">
        <div>流程名称：新增未命名流程</div>
        <div>流程类型：未选择流程类型</div>
        <div>流程ID:xxxx</div>
      </div>
      <div class="aside-content">
        <div class="title">节点列表</div>
        <div class="aside-content-list">
          <div v-for="categoryItem,index in nodeList" :key="index">
            <div style="margin:10px 0;font-weight: 700;padding: 10px 5px;background-color: #eee;">{{categoryItem.dictLabel}}</div>
            <div v-for="nodeItem,index1 in categoryItem.children" :key="index1" class="node-item" @mousedown="setDrag(nodeItem)">
              <div class="node-icon"><i :class="nodeItem.icon"></i></div>
              <div class="node-name">{{nodeItem.name}}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <button @click="getLogicFlowData">获取流程图数据</button>
    <button @click="addNode">添加节点</button>
    <button @click="getNode">获取节点数据</button> -->
  </div>
</template>

<script>
  import LogicFlow from "@logicflow/core";
  import { Control, Menu, SelectionSelect  } from '@logicflow/extension'
  import "@logicflow/extension/lib/style/index.css";
  import "@logicflow/core/lib/style/index.css";
  import "remixicon/fonts/remixicon.css";
  import {categoryData,nodeListData} from './api.js'
  import start from './models/startPoint'
  import model from './models/model'
  import branch from './models/branch'
  import edge from './models/edge'
  import UserTask  from './models/UserTaskNode'
  import './logicflow.scss'
  
  LogicFlow.use(Control) // 控制面板
  LogicFlow.use(Menu) // 右键菜单
  // LogicFlow.use(DndPanel) // 拖拽面板
  LogicFlow.use(SelectionSelect)
  export default {
    name: 'lf-Demo',
    data() {
      return {
        categoryData:categoryData,
        nodeListData:nodeListData,
        renderData: {
          // 节点数据
          nodes: [
            {
              id: '21', // 节点ID，需要全局唯一，不传入内部会自动生成一个ID
              type: 'branch-node', // 节点类型，可以传入LogicFlow内置的7种节点类型，也可以注册自定义节点后传入自定义类型
              x: 400, // 节点形状中心在x轴位置
              y: 100, // 节点形状中心在y轴的位置
              text: 'Origin Usage-rect', // 节点文本
              properties: { // 自定义属性，用于存储需要这个节点携带的信息，可以传入宽高以重设节点的宽高
                width: 160,
                height: 80,
              }
            },
            {
              id: '50',
              type: 'model-node',
              x: 600,
              y: 300,
              properties: {
                r: 60,
              }
            },
            {
              id: '501',
              type: 'UserTask',
              x: 900,
              y: 300,
              text: 'UserTask',
              properties: {
                r: 60,
                status:"reject"
              }
            },
          ],
          // 边数据
          edges: [
            {
              id: 'rect-2-circle', // 边ID，性质与节点ID一样
              type: 'polyline', // 边类型
              sourceNodeId: '50', // 起始节点Id
              targetNodeId: '21', // 目标节点Id
            },
          ],
        }
      }
    },
    computed:{
      nodeList:function(){
        const categoryData = this.categoryData.data;
        const nodeListData = this.nodeListData.data;
        categoryData.forEach(categoryItem => {
          categoryItem.children = []
          nodeListData.forEach(nodeItem => {
            if(nodeItem.category == categoryItem.dictValue){
              categoryItem.children.push(nodeItem)
            }
          })
        })
        return categoryData
      },
    },
    methods: {
      setDrag(e){
        this.lf.dnd.startDrag({
          id:new Date().getTime(),
          type:'model-node',
          properties: {
            ...{}, ...{
              nodeType: e.attributes?.nodeType ?? '',
              classPath: e.instance ?? '',
            }, ...e
          },
        })
      },
      getLogicFlowData(){
        // 获取画布数据
        const rawData = this.lf.getGraphRawData()
        const exportData = this.lf.getGraphData()
        console.log(exportData)
        console.log(rawData)
      },
      addNode(){
        this.lf.addNode({
          id: 'newNode',
          type: 'branch-node',
          text: '新节点',
          x: 200, // 节点形状中心在x轴位置
          y: 200, // 节点形状中心在y轴的位置
        })
      },
      getNode(){
        const node = this.lf.getNodeDataById('21')
        console.log(node)
      }
    },
    mounted() {
      this.lf = new LogicFlow({
        container: this.$refs.container,
        grid: true,
        nodeTextEdit:false
      });
      this.lf.register(start)
      this.lf.register(model)
      this.lf.register(branch)
      this.lf.register(edge)  
      this.lf.register(UserTask)  
      this.lf.render(this.renderData);
      // 关键代码
      // 定义导出数据转换函数
      this.lf.adapterOut = (data) => {
        const { nodes, edges } = data
        return {
          nodes: nodes.map(node => {
            const { x, y, width, height } = node
            return {
              x,
              y,
              width,
              height,
              tips: '自定义导出的节点'
            }
          }),
          edges: edges.map(edge => {
            const { type, sourceNodeId, targetNodeId } = edge
            return {
              type,
              sourceNodeId,
              targetNodeId,
              // 添加自定义属性
              tips: '自定义导出的边',
            }
          }),
        }
      }
      
    },
  };
</script>

<style lang="scss" scoped>
  #logic-container{
    width: 100%;
    height: 100vh;
    position: relative;
    display: flex;
    flex-direction: column;
    user-select: none;
  }
  
  .header {
    display: flex;
    align-items: center;
    padding: 1rem 2rem;
    background: #f8f9fa;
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
  }
  .container {
    width: 98%;
    height: 98%;
    border: 1px solid #ff0000;  
  }
  .aside{
    position: absolute;
    z-index: 999;
    left: 1%;
    top: 1%;
    padding: 10px;
    width: 12%;
    height: 98%;
    border: 1px solid green;
    background-color: rgba(255, 255, 255, 0.97);
  }
  .aside-top{
    border-bottom: 1px solid #999;
    padding-bottom: 10px;
    margin-bottom: 10px;
  }
  .title{
    font-size: 18px;
    font-weight: 600;
  }
  
  .node-item {
    display: flex;
    align-items: center;
    padding: 8px 5px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .node-item:hover {
    background-color: #f5f5f5;
  }
  
  .node-icon {
    margin-right: 8px;
    font-size: 16px;
    color: #666;
  }
  
  .node-name {
    font-size: 14px;
    color: #333;
    flex: 1;
  }
</style>