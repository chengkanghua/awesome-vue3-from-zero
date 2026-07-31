<script setup lang="ts">
/**
 * ============================================
 *  全栈实战 · 客户端项目
 *  TS7 + Vite 企业级管理系统基座
 * ============================================
 * 本页面展示完整的前端项目代码，带详细中文注释。
 * 每个模块均可独立阅读、复制到本地运行。
 *
 * 项目目录结构：
 *   client/
 *   ├── index.html              # SPA 入口
 *   ├── package.json            # 依赖 & 脚本
 *   ├── tsconfig.json           # TS7 配置
 *   ├── vite.config.ts          # Vite 配置（含代理）
 *   └── src/
 *       ├── main.ts             # 应用入口
 *       ├── router.ts           # 手写哈希路由
 *       ├── request.ts          # axios 统一封装
 *       ├── storage.ts          # 类型化 Storage
 *       ├── auth.ts             # 登录鉴权
 *       ├── style.css           # 全局样式
 *       └── components/
 *           ├── Login.vue       # 登录页
 *           ├── Dashboard.vue   # 仪表盘
 *           ├── UserList.vue    # 用户管理（含表格分页弹窗）
 *           └── AppShell.vue    # 应用壳（布局 + 导航）
 */

import CodeBlock from '@/components/CodeBlock.vue'

// ==================== 代码常量 ====================

const codePackageJson = `{
  "name": "enterprise-admin-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "axios": "^1.7.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "typescript": "^7.0.0",
    "vite": "^5.4.0",
    "vue-tsc": "^2.0.0"
  }
}`

const codeViteConfig = `// vite.config.ts — Vite 构建配置
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),    // 路径别名：@/xxx → src/xxx
    },
  },
  server: {
    port: 5173,
    // ★ 核心：开发时把 /api 请求代理到后端（避免跨域问题）
    proxy: {
      '/api': {
        target: 'http://localhost:3456',  // 后端地址
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,                     // 生产环境不输出 sourcemap（体积小）
  },
})`

const codeTsConfig = `// tsconfig.json — TypeScript 7 配置
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,               // TS7 默认即为 true
    "jsx": "preserve",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "paths": {
      "@/*": ["./src/*"]          // 与 vite alias 保持一致
    },
    "lib": ["ES2023", "DOM", "DOM.Iterable"]
  },
  "include": ["src/**/*.ts", "src/**/*.vue", "env.d.ts"]
}`

const codeIndexHtml = `<!-- index.html — SPA 入口 -->
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>企业管理系统</title>
</head>
<body>
  <div id="app"></div>
  <!-- 唯一入口：main.ts 负责挂载 Vue 实例 -->
  <script type="module" src="/src/main.ts"><\/script>
</body>
</html>`

const codeMain = `// src/main.ts — 应用主入口
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import './style.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
console.log('🚀 企业管理系统已启动')`

const codeRouter = `// src/router.ts — 手写哈希路由（不依赖 vue-router，深入理解 SPA 原理）
//
// ★ 为什么要手写？
//    1. 理解前端路由的本质：监听 URL 变化 → 匹配组件 → 渲染
//    2. 项目中可以不用这个，直接用 vue-router
//    3. 但理解原理后，React Router / Vue Router 都一眼看穿

import { ref, shallowRef, type Component } from 'vue'
import Login from './components/Login.vue'
import Dashboard from './components/Dashboard.vue'
import UserList from './components/UserList.vue'

// ═══ 1. 路由表 ═══
export const routes = [
  { path: '#/login',     component: Login,      meta: { title: '登录',     noAuth: true } },
  { path: '#/dashboard', component: Dashboard,   meta: { title: '仪表盘',   noAuth: false } },
  { path: '#/users',     component: UserList,    meta: { title: '用户管理', noAuth: false } },
]

// ═══ 2. 路由状态 ═══
export const currentRoute = ref(routes[0])        // 当前匹配的路由
export const currentComponent = shallowRef<Component>(routes[0].component)

// ═══ 3. 路由匹配函数 ═══
function matchRoute(hash: string) {
  // 默认路由（未登录跳到登录页）
  if (!hash || hash === '#/' || hash === '#') {
    hash = '#/login'
  }
  // 精确匹配
  const matched = routes.find(r => r.path === hash)
  if (matched) {
    currentRoute.value = matched
    currentComponent.value = matched.component
  } else {
    // 404 兜底
    currentRoute.value = routes[0]
    currentComponent.value = routes[0].component
  }
}

// ═══ 4. 监听 hash 变化 ═══
export function initRouter() {
  // 页面首次加载 → 匹配当前 hash
  matchRoute(window.location.hash)

  // 监听 hashchange 事件（浏览器原生 API）
  window.addEventListener('hashchange', () => {
    matchRoute(window.location.hash)
  })
}

// ═══ 5. 编程式导航（组件中调用） ═══
export function navigate(path: string) {
  window.location.hash = path
}

// ═══ 6. 路由守卫（检查登录状态） ═══
export function beforeEachRoute(path: string): boolean {
  const route = routes.find(r => r.path === path)
  if (!route || route.meta?.noAuth) return true    // 不需要鉴权的路由直接放行

  const token = localStorage.getItem('token')
  if (!token) {
    navigate('#/login')
    return false
  }
  return true
}

// ═══ 7. 导出简易 router 对象（兼容 vue-router 风格） ═══
export const router = {
  install() {
    initRouter()
  },
}`

const codeRequest = `// src/request.ts — axios 统一请求封装
//
// ★ 设计要点：
//    1. 统一 baseURL 和超时时间
//    2. 请求拦截器：自动携带 Authorization token
//    3. 响应拦截器：统一错误处理 + token 过期自动刷新

// ⚠️ 以下为「axios 统一封装」教学示例，仅作展示（浏览器端未安装 axios，避免 dev 解析报错）
// import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'

// ═══ 1. 创建 axios 实例 ═══
const request: AxiosInstance = axios.create({
  baseURL: '/api',          // 所有请求以 /api 开头（被 Vite 代理到后端）
  timeout: 10000,           // 10 秒超时
  headers: {
    'Content-Type': 'application/json',
  },
})

// ═══ 2. 请求拦截器 — 自动加 token ═══
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      // Bearer 认证：Authorization: Bearer <token>
      config.headers.Authorization = \`Bearer \${token}\`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ═══ 3. 响应拦截器 — 统一处理错误 ═══
request.interceptors.response.use(
  (response: AxiosResponse) => {
    // 直接返回 data（业务层不需要关心 response.status 等）
    return response.data
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 401:  // 未授权 → token 过期或未登录
          localStorage.removeItem('token')
          window.location.hash = '#/login'
          console.warn('🔒 Token 已过期，请重新登录')
          break
        case 403:  // 无权限
          console.warn('🚫 无权限访问')
          break
        case 500:  // 服务器错误
          console.error('💥 服务器错误:', data?.message || '未知错误')
          break
        default:
          console.error(\`❌ 请求失败 (\${status}):\`, data?.message || error.message)
      }
    } else {
      console.error('🌐 网络错误：无法连接到服务器')
    }
    return Promise.reject(error)
  }
)

export default request`

const codeStorage = `// src/storage.ts — 类型化 localStorage 封装
//
// ★ 设计要点：
//    1. 泛型约束读写类型（get<UserInfo>('user') → 返回值是 UserInfo）
//    2. 自动 JSON 序列化/反序列化
//    3. 过期时间支持（TTL）
//    4. 异常处理（数据损坏、存储满等）

// ── 带过期时间的缓存项 ──
interface CacheItem<T> {
  data: T
  expireAt?: number         // 过期时间戳（不存在则永不过期）
}

// ── 基础类型化 Storage ──
export const storage = {
  // 存（自动 JSON 序列化）
  set<T>(key: string, value: T, ttl?: number): void {
    const item: CacheItem<T> = {
      data: value,
      expireAt: ttl ? Date.now() + ttl : undefined,
    }
    try {
      localStorage.setItem(key, JSON.stringify(item))
    } catch (e) {
      console.error(\`Storage 写入失败 [\${key}]:\`, e)
    }
  },

  // 取（自动 JSON 反序列化 + 过期检查）
  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) return null

      const item: CacheItem<T> = JSON.parse(raw)

      // 检查是否过期
      if (item.expireAt && Date.now() > item.expireAt) {
        this.remove(key)
        return null
      }
      return item.data
    } catch (e) {
      console.error(\`Storage 读取失败 [\${key}]:\`, e)
      return null
    }
  },

  // 删
  remove(key: string): void {
    localStorage.removeItem(key)
  },

  // 清空所有缓存
  clear(): void {
    localStorage.clear()
  },
}

// ── 业务数据（强类型约束）──
export interface UserInfo {
  id: number
  username: string
  role: string
}

// 便捷方法（带类型提示）
export function getUserInfo(): UserInfo | null {
  return storage.get<UserInfo>('user')
}

export function setUserInfo(user: UserInfo): void {
  storage.set('user', user, 30 * 60 * 1000)  // 30 分钟过期
}

export function getToken(): string | null {
  return localStorage.getItem('token')
}

export function setToken(token: string): void {
  localStorage.setItem('token', token)
}

export function clearAuth(): void {
  storage.remove('user')
  localStorage.removeItem('token')
}`

const codeLogin = `<!-- src/components/Login.vue — 登录页面 -->
<template>
  <div class="login-container">
    <form class="login-form" @submit.prevent="handleLogin">
      <h2>🔐 企业管理系统</h2>
      <p class="login-desc">请输入账号密码登录</p>

      <!-- 错误提示 -->
      <div v-if="errorMsg" class="login-error">{{ errorMsg }}</div>

      <!-- 用户名 -->
      <div class="form-group">
        <label>用户名</label>
        <input
          v-model="username"
          type="text"
          placeholder="admin"
          autocomplete="username"
          :disabled="loading"
        />
      </div>

      <!-- 密码 -->
      <div class="form-group">
        <label>密码</label>
        <input
          v-model="password"
          type="password"
          placeholder="123456"
          autocomplete="current-password"
          :disabled="loading"
        />
      </div>

      <!-- 登录按钮 -->
      <button type="submit" class="btn-login" :disabled="loading">
        {{ loading ? '登录中...' : '登 录' }}
      </button>
    </form>
  </div>
<\/template>

<script setup lang="ts">
import { ref } from 'vue'
import request from '../request'
import { setToken, setUserInfo, type UserInfo } from '../storage'
import { navigate } from '../router'

const username = ref('admin')
const password = ref('123456')
const loading = ref(false)
const errorMsg = ref('')

async function handleLogin() {
  // 前端校验
  if (!username.value.trim() || !password.value.trim()) {
    errorMsg.value = '请输入用户名和密码'
    return
  }
  loading.value = true
  errorMsg.value = ''

  try {
    // POST /api/login → { code, data: { token, user }, message }
    const res: any = await request.post('/login', {
      username: username.value,
      password: password.value,
    })

    if (res.code === 0) {
      // 登录成功 → 存储 token 和用户信息
      setToken(res.data.token)
      setUserInfo(res.data.user as UserInfo)
      navigate('#/dashboard')   // 跳转到仪表盘
    } else {
      errorMsg.value = res.message || '登录失败'
    }
  } catch {
    errorMsg.value = '登录失败，请检查账号密码'
  } finally {
    loading.value = false
  }
}
<\/script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%);
}
.login-form {
  width: 380px;
  padding: 40px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
}
.login-form h2 { text-align: center; margin-bottom: 8px; color: #42b883; }
.login-desc { text-align: center; color: #888; font-size: 13px; margin-bottom: 24px; }
.login-error { 
  background: rgba(255,80,80,0.1); color: #ff5050;
  padding: 8px 12px; border-radius: 6px; font-size: 13px; margin-bottom: 16px;
}
.form-group { margin-bottom: 16px; }
.form-group label { display: block; margin-bottom: 6px; font-size: 13px; color: #aaa; }
.form-group input {
  width: 100%; padding: 10px 12px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px; color: #e0e0e0; font-size: 14px;
  outline: none; transition: border-color 0.2s;
  box-sizing: border-box;
}
.form-group input:focus { border-color: #42b883; }
.btn-login {
  width: 100%; padding: 12px;
  background: #42b883; color: #fff; font-size: 15px; font-weight: 600;
  border: none; border-radius: 8px; cursor: pointer; margin-top: 8px;
  transition: opacity 0.2s;
}
.btn-login:hover { opacity: 0.9; }
.btn-login:disabled { opacity: 0.5; cursor: not-allowed; }
</style>`

const codeUserList = `<!-- src/components/UserList.vue — 用户管理（表格 + 分页 + 弹窗） -->
<template>
  <div class="page-container">
    <div class="page-header">
      <h2>👥 用户管理</h2>
      <button class="btn-primary" @click="openAddDialog">＋ 新增用户</button>
    </div>

    <!-- ★ 手写表格组件 ★ -->
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户名</th>
          <th>角色</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in pageData" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td><span :class="['role-tag', user.role]">{{ user.role }}</span></td>
          <td>{{ formatDate(user.createdAt) }}</td>
          <td class="action-cell">
            <button class="btn-sm btn-edit" @click="openEditDialog(user)">编辑</button>
            <button class="btn-sm btn-delete" @click="handleDelete(user.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- ★ 手写分页组件 ★ -->
    <div class="pagination" v-if="totalPages > 1">
      <button :disabled="currentPage === 1" @click="goPage(currentPage - 1)">上一页</button>
      <button
        v-for="p in visiblePages" :key="p"
        :class="{ active: p === currentPage }"
        @click="goPage(p)"
      >{{ p }}</button>
      <button :disabled="currentPage === totalPages" @click="goPage(currentPage + 1)">下一页</button>
      <span class="page-info">共 {{ total }} 条，第 {{ currentPage }} / {{ totalPages }} 页</span>
    </div>

    <!-- ★ 手写弹窗组件（新增/编辑共用）★ -->
    <Teleport to="body">
      <div v-if="dialogVisible" class="modal-overlay" @click.self="closeDialog">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ isEditing ? '编辑用户' : '新增用户' }}</h3>
            <button class="modal-close" @click="closeDialog">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>用户名</label>
              <input v-model="form.username" type="text" placeholder="请输入用户名" />
            </div>
            <div class="form-group">
              <label>角色</label>
              <select v-model="form.role">
                <option value="admin">管理员</option>
                <option value="editor">编辑者</option>
                <option value="viewer">查看者</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="closeDialog">取消</button>
            <button class="btn-primary" @click="handleSave" :disabled="saving">
              {{ saving ? '保存中...' : '保存' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
<\/template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import request from '../request'

// ═══ 数据定义 ═══
interface User {
  id: number
  username: string
  role: string
  createdAt: string
}

const users = ref<User[]>([])
const loading = ref(false)

// ═══ 分页逻辑 ═══
const pageSize = 5                        // 每页条数
const currentPage = ref(1)
const total = ref(0)

const totalPages = computed(() => Math.ceil(total.value / pageSize))

// 当前页数据
const pageData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return users.value.slice(start, start + pageSize)
})

// 可见页码（最多显示 5 个）
const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, start + 4)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function goPage(page: number) {
  if (page >= 1 && page <= totalPages.value) currentPage.value = page
}

// ═══ 弹窗逻辑 ═══
const dialogVisible = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const editingId = ref<number | null>(null)
const form = ref({ username: '', role: 'viewer' })

function openAddDialog() {
  isEditing.value = false
  editingId.value = null
  form.value = { username: '', role: 'viewer' }
  dialogVisible.value = true
}

function openEditDialog(user: User) {
  isEditing.value = true
  editingId.value = user.id
  form.value = { username: user.username, role: user.role }
  dialogVisible.value = true
}

function closeDialog() {
  dialogVisible.value = false
}

async function handleSave() {
  if (!form.value.username.trim()) return
  saving.value = true
  try {
    if (isEditing.value && editingId.value) {
      await request.put(\`/users/\${editingId.value}\`, form.value)
    } else {
      await request.post('/users', form.value)
    }
    closeDialog()
    await fetchUsers()
  } catch (e) {
    console.error('保存失败', e)
  } finally {
    saving.value = false
  }
}

// ═══ 删除 ═══
async function handleDelete(id: number) {
  if (!confirm('确认删除该用户？')) return
  try {
    await request.delete(\`/users/\${id}\`)
    await fetchUsers()
  } catch (e) {
    console.error('删除失败', e)
  }
}

// ═══ 获取数据 ═══
async function fetchUsers() {
  loading.value = true
  try {
    const res: any = await request.get('/users')
    if (res.code === 0) {
      users.value = res.data || []
      total.value = users.value.length
    }
  } catch (e) {
    console.error('获取用户列表失败', e)
  } finally {
    loading.value = false
  }
}

function formatDate(dateStr: string): string {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString('zh-CN')
}

onMounted(() => {
  fetchUsers()
})
<\/script>

<style scoped>
.page-container { padding: 24px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.page-header h2 { margin: 0; color: #e0e0e0; }
.btn-primary {
  padding: 8px 18px; background: #42b883; color: #fff;
  border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;
}
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary:hover:not(:disabled) { opacity: 0.9; }
.btn-cancel {
  padding: 8px 18px; background: rgba(255,255,255,0.08); color: #aaa;
  border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; cursor: pointer; font-size: 13px;
}

/* 表格 */
.data-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.data-table th, .data-table td {
  padding: 10px 14px; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.06);
}
.data-table th { color: #888; font-weight: 600; font-size: 12px; }
.data-table td { color: #ccc; }
.data-table tr:hover td { background: rgba(255,255,255,0.02); }

/* 角色标签 */
.role-tag { padding: 2px 8px; border-radius: 4px; font-size: 11px; }
.role-tag.admin { background: rgba(66,184,131,0.15); color: #42b883; }
.role-tag.editor { background: rgba(100,150,255,0.15); color: #6496ff; }
.role-tag.viewer { background: rgba(200,200,200,0.1); color: #999; }

/* 行内按钮 */
.action-cell { display: flex; gap: 6px; }
.btn-sm { padding: 4px 10px; border-radius: 4px; border: none; cursor: pointer; font-size: 11px; }
.btn-edit { background: rgba(100,150,255,0.1); color: #6496ff; }
.btn-edit:hover { background: rgba(100,150,255,0.2); }
.btn-delete { background: rgba(255,80,80,0.1); color: #ff5050; }
.btn-delete:hover { background: rgba(255,80,80,0.2); }

/* 分页 */
.pagination { display: flex; align-items: center; gap: 4px; margin-top: 16px; flex-wrap: wrap; }
.pagination button {
  padding: 6px 12px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.03);
  color: #aaa; border-radius: 4px; cursor: pointer; font-size: 12px;
}
.pagination button:hover:not(:disabled) { border-color: #42b883; color: #42b883; }
.pagination button.active { background: #42b883; color: #fff; border-color: #42b883; }
.pagination button:disabled { opacity: 0.3; cursor: not-allowed; }
.page-info { margin-left: 12px; font-size: 11px; color: #666; }

/* 弹窗 */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.6);
  display: flex; justify-content: center; align-items: center; z-index: 1000;
}
.modal-content {
  width: 420px; background: #1a1a2e; border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px; padding: 0; overflow: hidden;
}
.modal-header { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
.modal-header h3 { margin: 0; color: #e0e0e0; font-size: 16px; }
.modal-close { background: none; border: none; color: #666; font-size: 18px; cursor: pointer; }
.modal-close:hover { color: #ff5050; }
.modal-body { padding: 20px; }
.modal-body .form-group { margin-bottom: 14px; }
.modal-body label { display: block; margin-bottom: 6px; font-size: 13px; color: #aaa; }
.modal-body input, .modal-body select {
  width: 100%; padding: 8px 12px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 6px; color: #e0e0e0; font-size: 13px;
  outline: none; box-sizing: border-box;
}
.modal-body input:focus, .modal-body select:focus { border-color: #42b883; }
.modal-footer { display: flex; justify-content: flex-end; gap: 10px; padding: 16px 20px; border-top: 1px solid rgba(255,255,255,0.06); }
</style>`

const codeAppShell = `<!-- src/components/AppShell.vue — 应用壳（侧边栏 + 顶部栏 + 主内容区） -->
<template>
  <div class="app-shell">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="logo" @click="navigate('#/dashboard')">📊 管理系统</div>
      <nav class="nav-menu">
        <a
          v-for="item in navItems" :key="item.path"
          :class="{ active: currentHash === item.path }"
          @click="navigate(item.path)"
        >{{ item.icon }} {{ item.label }}</a>
      </nav>
      <div class="sidebar-footer">
        <span>{{ currentUser?.username || '-' }}</span>
        <a @click="handleLogout">退出登录</a>
      </div>
    </aside>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- Dynamic Wizard 组件渲染（手写路由的核心）-->
      <component :is="currentComponent" />
    </main>
  </div>
<\/template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { currentComponent, navigate, routes } from '../router'
import { getUserInfo, clearAuth } from '../storage'

const currentUser = ref(getUserInfo())
const currentHash = ref(window.location.hash)

// 监听 hash 变化
watch(
  () => window.location.hash,
  (hash) => { currentHash.value = hash }
)

const navItems = [
  { path: '#/dashboard', label: '仪表盘', icon: '📈' },
  { path: '#/users',     label: '用户管理', icon: '👥' },
]

function handleLogout() {
  clearAuth()
  navigate('#/login')
}
<\/script>

<style scoped>
.app-shell { display: flex; min-height: 100vh; background: #0f0f1a; }
.sidebar {
  width: 220px; background: rgba(255,255,255,0.02);
  border-right: 1px solid rgba(255,255,255,0.06);
  padding: 20px 0; display: flex; flex-direction: column;
}
.logo { padding: 0 20px 20px; font-size: 17px; font-weight: 700; color: #42b883; cursor: pointer; }
.nav-menu { flex: 1; }
.nav-menu a {
  display: block; padding: 10px 20px; color: #888; text-decoration: none;
  font-size: 13px; transition: all 0.2s; cursor: pointer;
}
.nav-menu a:hover { color: #e0e0e0; background: rgba(255,255,255,0.03); }
.nav-menu a.active { color: #42b883; background: rgba(66,184,131,0.08); border-right: 2px solid #42b883; }
.sidebar-footer { padding: 16px 20px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 12px; color: #666; }
.sidebar-footer a { color: #ff5050; cursor: pointer; margin-left: 8px; }
.sidebar-footer a:hover { text-decoration: underline; }
.main-content { flex: 1; overflow-y: auto; }
</style>`

const codeStyle = `/* src/style.css — 全局样式重置 */
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #0f0f1a;
  color: #e0e0e0;
  -webkit-font-smoothing: antialiased;
}
a { text-decoration: none; }
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 3px; }`

const codeApp = `<!-- src/App.vue — 根组件（登录态判断 + 路由出口） -->
<template>
  <AppShell v-if="isLoggedIn" />
  <Login v-else />
<\/template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import AppShell from './components/AppShell.vue'
import Login from './components/Login.vue'
import { getToken } from './storage'

// 监听 token 变化 → 自动切换页面
const isLoggedIn = ref(!!getToken())
window.addEventListener('storage', () => {
  isLoggedIn.value = !!getToken()
})
<\/script>`

const sections = [
  { id: 'pkg', title: '📦 package.json — 项目依赖 & 脚本', code: codePackageJson },
  { id: 'vite-config', title: '⚙️ vite.config.ts — Vite 配置（含 /api 代理）', code: codeViteConfig },
  { id: 'ts-config', title: '📝 tsconfig.json — TypeScript 7 配置', code: codeTsConfig },
  { id: 'html', title: '🌐 index.html — SPA 入口', code: codeIndexHtml },
  { id: 'main', title: '🚀 src/main.ts — 应用主入口', code: codeMain },
  { id: 'router', title: '🧭 src/router.ts — 手写哈希路由（核心）', code: codeRouter },
  { id: 'request', title: '🌐 src/request.ts — axios 统一封装', code: codeRequest },
  { id: 'storage', title: '💾 src/storage.ts — 类型化 Storage 封装', code: codeStorage },
  { id: 'login', title: '🔐 Login.vue — 登录页面', code: codeLogin },
  { id: 'userlist', title: '👥 UserList.vue — 用户管理（表格 + 分页 + 弹窗）', code: codeUserList },
  { id: 'appshell', title: '📱 AppShell.vue — 应用壳（侧边栏 + 导航）', code: codeAppShell },
  { id: 'style', title: '🎨 style.css — 全局样式', code: codeStyle },
  { id: 'app', title: '🧩 App.vue — 根组件', code: codeApp },
]
</script>

<template>
  <div class="project-page">
    <!-- 头部 -->
    <header class="project-hero">
      <router-link to="/01-pre-basics" class="back-link">← 返回阶段 13 总览</router-link>
      <h1>🖥️ 客户端项目：TS7 + Vite 企业级管理系统基座</h1>
      <p class="hero-desc">
        从零手写企业级 SPA 前端基座。包含手写哈希路由、axios 统一请求封装、类型化 Storage、
        表格/分页/弹窗组件、Token 鉴权等核心能力。所有代码带详细注释，可直接复制运行。
      </p>
      <div class="hero-meta">
        <span>📦 Vue 3.4 + Vite 5.4 + TypeScript 7.0 + Axios</span>
        <span>📁 13 个文件，全部手写</span>
        <span>⚡ Vite HMR 热更新</span>
      </div>
    </header>

    <!-- 项目结构 -->
    <section class="project-section" id="structure">
      <h2>📁 项目目录结构</h2>
      <pre class="tree"><code><!--
-->client/
├── index.html                  # SPA 入口 HTML
├── package.json                # 项目依赖 & 脚本
├── tsconfig.json               # TypeScript 7 配置
├── vite.config.ts              # Vite 构建 & 代理配置
└── src/
    ├── main.ts                 # 应用启动入口
    ├── App.vue                 # 根组件（登录态判断）
    ├── router.ts               # ★ 手写哈希路由
    ├── request.ts              # ★ axios 统一请求封装
    ├── storage.ts              # ★ 类型化 localStorage
    └── components/
        ├── AppShell.vue        # 应用壳（侧边栏 + 主区域）
        ├── Login.vue           # 登录页
        ├── Dashboard.vue       # 仪表盘
        └── UserList.vue        # 用户管理（表/分页/弹窗）<!--
      --></code></pre>
    </section>

    <!-- 运行说明 -->
    <section class="project-section" id="setup">
      <h2>🚀 项目运行说明</h2>
      <div class="info-card">
        <h3>第一步：创建项目 & 安装依赖</h3>
        <pre class="cmd">mkdir enterprise-admin-client && cd enterprise-admin-client
npm init -y
npm install vue@3 axios
npm install -D vite@5 @vitejs/plugin-vue typescript@7 vue-tsc</pre>
      </div>
      <div class="info-card">
        <h3>第二步：启动开发服务器</h3>
        <pre class="cmd">npm run dev</pre>
        <p class="note">Vite 启动在 http://localhost:5173，/api 请求自动代理到后端 http://localhost:3456</p>
      </div>
      <div class="info-card">
        <h3>第三步：体验完整流程</h3>
        <ol class="steps">
          <li>打开 http://localhost:5173 → 自动跳转登录页</li>
          <li>输入账号 <code>admin</code> / 密码 <code>123456</code> → 登录成功</li>
          <li>进入 Dashboard → 查看统计数据</li>
          <li>点击「用户管理」→ 表格展示 + 分页 + 增删改查</li>
          <li>观察请求拦截器自动添加 Authorization header</li>
          <li>Token 过期后自动跳回登录页</li>
        </ol>
      </div>
    </section>

    <!-- 打包部署 -->
    <section class="project-section" id="deploy">
      <h2>📦 项目打包构建</h2>
      <div class="info-card">
        <pre class="cmd">npm run build</pre>
        <p class="note">输出目录：<code>dist/</code>，包含 index.html + assets/ (JS/CSS 带 hash)</p>
      </div>
      <div class="info-card">
        <h3>部署到 Nginx（生产环境）</h3>
        <pre class="cmd"><!--
--># Nginx 配置片段
server {
    listen 80;
    server_name admin.example.com;

    # 前端 SPA
    location / {
        root /var/www/admin/dist;
        try_files $uri $uri/ /index.html;  # ★ SPA 关键：所有路由返回 index.html
    }

    # 反向代理到后端 API
    location /api/ {
        proxy_pass http://localhost:3456;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}<!--
        --></pre>
      </div>
    </section>

    <!-- 完整代码 -->
    <section class="project-section" id="code">
      <h2>📝 完整项目代码</h2>
      <p class="section-desc">
        以下为所有源文件的完整代码，按文件顺序排列。每段代码都带详细中文注释，可直接复制使用。
      </p>

      <div v-for="section in sections" :key="section.id" class="code-section">
        <h3>{{ section.title }}</h3>
        <CodeBlock :code="section.code" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.project-page {
  min-height: 100vh;
  background: #0f0f1a;
  color: #e0e0e0;
  padding-bottom: 60px;
}

/* Hero */
.project-hero {
  padding: 40px 48px 32px;
  background: linear-gradient(135deg, rgba(66,184,131,0.08) 0%, transparent 100%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.back-link {
  display: inline-block;
  margin-bottom: 16px;
  font-size: 13px;
  color: #42b883;
  text-decoration: none;
  transition: opacity 0.2s;
}
.back-link:hover { opacity: 0.7; }
.project-hero h1 {
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 12px;
  color: #f0f0f0;
}
.hero-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #999;
  max-width: 800px;
  margin: 0 0 16px;
}
.hero-meta {
  display: flex;
  gap: 20px;
  font-size: 12px;
  color: #666;
}

/* Sections */
.project-section {
  padding: 32px 48px;
  max-width: 1000px;
}
.project-section h2 {
  font-size: 20px;
  color: #42b883;
  margin: 0 0 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.section-desc {
  font-size: 13px;
  color: #888;
  margin-bottom: 24px;
  line-height: 1.6;
}

/* Tree */
.tree {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  padding: 18px 22px;
  font-family: 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.8;
  color: #aaa;
  overflow-x: auto;
}

/* Info cards */
.info-card {
  margin-bottom: 20px;
  padding: 18px 22px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
}
.info-card h3 {
  font-size: 14px;
  color: #f0f0f0;
  margin: 0 0 10px;
}
.cmd {
  background: #1a1a2e;
  color: #42b883;
  padding: 12px 16px;
  border-radius: 6px;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.7;
  overflow-x: auto;
  margin: 0;
}
.note {
  margin-top: 8px;
  font-size: 12px;
  color: #777;
}
.note code {
  background: rgba(66,184,131,0.1);
  color: #42b883;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}
.steps {
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  color: #ccc;
  line-height: 2;
}
.steps code {
  background: rgba(66,184,131,0.1);
  color: #42b883;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}

/* Code sections */
.code-section {
  margin-bottom: 28px;
}
.code-section h3 {
  font-size: 15px;
  font-weight: 600;
  color: #ddd;
  margin: 0 0 10px;
}
</style>
