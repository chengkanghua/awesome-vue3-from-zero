/**
 * ============================================
 *  Awesome Vue3 From Zero - 应用入口
 * ============================================
 * 本文件是 Vue3 应用的起点，负责：
 * 1. 创建 Vue 应用实例
 * 2. 注册路由（Vue Router）
 * 3. 注册状态管理（Pinia）
 * 4. 挂载到 #app 节点
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { codeHighlight } from './directives/codeHighlight'
import './assets/main.css'

// 创建 Pinia 实例
// Pinia 是 Vue3 官方推荐的状态管理库，替代 Vuex
const pinia = createPinia()
// 使用持久化插件 —— 将 Store 状态自动保存到 localStorage
pinia.use(piniaPluginPersistedstate)

// 1. createApp() 创建应用实例
const app = createApp(App)

// 全局注册代码高亮指令 v-code（高亮 + 左上角复制按钮）
// 用法：<pre v-code><code>...</code></pre>
app.directive('code', codeHighlight)

// 2. .use(pinia) 注册 Pinia 插件
// 3. .use(router) 注册路由插件
// 4. .mount('#app') 挂载到 DOM
app.use(pinia).use(router).mount('#app')
