import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'
import LogicFlow from '../components/HelloWorld.vue'
import ChatRoom from '../components/ChatRoom.vue'
import AGVMonitor from '../views/AGVMonitor.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/logicflow',
    name: 'LogicFlow',
    component: LogicFlow
  },
  {
    path: '/chat',
    name: 'ChatRoom',
    component: ChatRoom
  },
  {
    path: '/agv',
    name: 'AGVMonitor',
    component: AGVMonitor
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
