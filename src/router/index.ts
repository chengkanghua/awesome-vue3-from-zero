/**
 * ============================================
 *  路由配置 —— Vue Router 4
 * ============================================
 * 每个模块独立路由，模块内部可嵌套子路由
 */

import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomePage.vue'),
  },
  // ==================== 模块一：前置基础 ====================
  {
    path: '/01-pre-basics',
    redirect: '/01-pre-basics/js',
  },
  {
    path: '/01-pre-basics/js',
    name: 'module01-js',
    component: () => import('@/modules/01-pre-basics/JavaScriptPage.vue'),
  },
  {
    path: '/01-pre-basics/ts',
    name: 'module01-ts',
    component: () => import('@/modules/01-pre-basics/TypeScriptPage.vue'),
  },
  // ==================== 模块二：Vue3 快速上手 ====================
  {
    path: '/02-quick-start',
    name: 'module02',
    component: () => import('@/modules/02-quick-start/QuickStartIndex.vue'),
  },
  // ==================== 模块三：组件化开发 ====================
  {
    path: '/03-components',
    name: 'module03',
    component: () => import('@/modules/03-components/ComponentsIndex.vue'),
  },
  // ==================== 模块四：组合式 API & 逻辑复用 ====================
  {
    path: '/04-composables',
    name: 'module04',
    component: () => import('@/modules/04-composables/ComposablesIndex.vue'),
  },
  // ==================== 模块五：Vue Router 4 深入 ====================
  {
    path: '/05-router',
    name: 'module05',
    component: () => import('@/modules/05-router/RouterIndex.vue'),
  },
  // ==================== 模块六：Pinia 状态管理 ====================
  {
    path: '/06-pinia',
    name: 'module06',
    component: () => import('@/modules/06-pinia/PiniaIndex.vue'),
  },
  // ==================== 模块七：TypeScript 与 Vue3 ====================
  {
    path: '/07-typescript',
    name: 'module07',
    component: () => import('@/modules/07-typescript/TypescriptIndex.vue'),
  },
  // ==================== 模块八：进阶生态 ====================
  {
    path: '/08-advanced',
    name: 'module08',
    component: () => import('@/modules/08-advanced/AdvancedIndex.vue'),
  },
  // ==================== 模块九：项目实战 ====================
  {
    path: '/09-practice',
    name: 'module09',
    component: () => import('@/modules/09-practice/PracticeIndex.vue'),
  },
  // ==================== 模块十：上线与优化 ====================
  {
    path: '/10-deploy',
    name: 'module10',
    component: () => import('@/modules/10-deploy/DeployIndex.vue'),
  },
  // ==================== 全栈实战项目 ====================
  {
    path: '/project/enterprise-admin',
    name: 'projectEnterpriseAdmin',
    component: () => import('@/views/projects/EnterpriseAdmin.vue'),
  },
  {
    path: '/project/node-api-server',
    name: 'projectNodeApiServer',
    component: () => import('@/views/projects/NodeApiServer.vue'),
  },
]

/**
 * createRouter 创建路由实例
 * - createWebHistory()：使用 HTML5 History 模式，URL 干净无 #
 * - createWebHashHistory()：使用 Hash 模式，URL 带 #
 */
const router = createRouter({
  history: createWebHistory(),
  routes,
  // 路由切换时滚动到页面顶部
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
