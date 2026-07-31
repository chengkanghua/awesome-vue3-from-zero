<script setup lang="ts">
/**
 * ============================================
 *  模块九：项目实战（5~7天）
 * ============================================
 * 四个完整项目方向，综合运用前面所有模块的知识：
 *  - Todo 待办项目
 *  - 后台管理系统
 *  - 移动端 H5 商城
 *  - 全栈 Vue3 + Node 项目
 */

import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

// ==================== 项目一：TodoList ====================
// ── 类型定义 ──
// interface 声明 Todo 的「形状」：id 唯一标识、text 内容、completed 完成状态
interface Todo {
  id: number
  text: string
  completed: boolean
}

// 默认种子数据（仅在 localStorage 无记录时使用）
const defaultTodos: Todo[] = [
  { id: 1, text: '学习 Vue3 基础', completed: true },
  { id: 2, text: '掌握组件化开发', completed: false },
  { id: 3, text: '完成项目实战', completed: false }
]

// 初始化时从 localStorage 读取；有记录则覆盖默认值，实现「刷新不丢失」
// JSON.parse 失败时回退到默认数据（容错）
function loadTodos(): Todo[] {
  const saved = localStorage.getItem('todos')
  if (!saved) return defaultTodos
  try {
    return JSON.parse(saved) as Todo[]
  } catch {
    return defaultTodos
  }
}

// ref<Todo[]>()：用泛型参数指定 ref 内部是 Todo 数组，获得完整类型推导
// 初始值来自 loadTodos()，而非写死的数组 —— 这就是持久化的「读取」环节
const todos = ref<Todo[]>(loadTodos())

// 持久化「写入」：todos 任意变化（增删改，含嵌套 completed）都自动写回 localStorage
// deep: true 保证对象内部字段变化也能触发
watch(todos, (val) => {
  localStorage.setItem('todos', JSON.stringify(val))
}, { deep: true })

// 输入框绑定的临时文本；空字符串初始值
const newTodo = ref('')

// ref 联合类型 <'all' | 'active' | 'completed'>：限制取值只能是这三种，编译期防错
// 初始为 'all'（全部）
const todoFilter = ref<'all' | 'active' | 'completed'>('all')

// computed：派生状态（依赖 todos / todoFilter，自动追踪并缓存）
// 读取时用 .value（脚本里），模板里可省略 .value
const filteredTodos = computed(() => {
  switch (todoFilter.value) {
    case 'active': return todos.value.filter(t => !t.completed)         // 仅未完成
    case 'completed': return todos.value.filter(t => t.completed)       // 仅已完成
    default: return todos.value                                          // 'all' 返回全部
  }
})

// 统计「未完成 / 已完成」数量，同样基于 todos 派生
const activeCount = computed(() => todos.value.filter(t => !t.completed).length)
const completedCount = computed(() => todos.value.filter(t => t.completed).length)

// 新增：先 trim 去空，空值直接 return；push 新对象（id 用时间戳保证唯一）
function addTodo() {
  const text = newTodo.value.trim()
  if (!text) return
  todos.value.push({ id: Date.now(), text, completed: false })
  console.log(todos.value)
  newTodo.value = ''   // 清空输入框
}

// 删除：用 filter 返回「排除该 id」的新数组（不可变更新，推荐写法）
function removeTodo(id: number) { todos.value = todos.value.filter(t => t.id !== id) }

// 切换完成状态：find 拿到同一引用后直接改 .completed（数组元素对象是可变的）
function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completed = !todo.completed
}

// 清空已完成：保留未完成项，重新赋值（不可变更新）
function clearCompleted() { todos.value = todos.value.filter(t => !t.completed) }

// ==================== 项目二：后台管理 ====================
interface AdminUser {
  id: number
  username: string
  role: string
  email: string
  status: 'active' | 'inactive'
}
const adminUsers = ref<AdminUser[]>([
  { id: 1, username: 'admin', role: '管理员', email: 'admin@example.com', status: 'active' },
  { id: 2, username: 'editor', role: '编辑', email: 'editor@example.com', status: 'active' },
  { id: 3, username: 'viewer', role: '访客', email: 'viewer@example.com', status: 'inactive' }
])
const searchQuery = ref('')
const showAddForm = ref(false)
const newUser = ref({ username: '', role: '编辑', email: '' })
const formError = ref('')

const filteredUsers = computed(() =>
  adminUsers.value.filter(u =>
    u.username.includes(searchQuery.value) ||
    u.role.includes(searchQuery.value) ||
    u.email.includes(searchQuery.value)
  )
)

function addUser() {
  if (!newUser.value.username || !newUser.value.email) {
    formError.value = '用户名和邮箱不能为空'
    return
  }
  adminUsers.value.push({
    id: Date.now(),
    username: newUser.value.username,
    role: newUser.value.role,
    email: newUser.value.email,
    status: 'active'
  })
  newUser.value = { username: '', role: '编辑', email: '' }
  showAddForm.value = false
  formError.value = ''
}
function deleteUser(id: number) { adminUsers.value = adminUsers.value.filter(u => u.id !== id) }
function toggleStatus(id: number) {
  const user = adminUsers.value.find(u => u.id === id)
  if (user) user.status = user.status === 'active' ? 'inactive' : 'active'
}

// ==================== 项目三：移动商城 ====================
interface Product {
  id: number
  name: string
  price: number
  emoji: string
  desc: string
}
const products = ref<Product[]>([
  { id: 1, name: 'Vue3 实战课程', price: 199, emoji: '📘', desc: '从零到企业级实战' },
  { id: 2, name: 'TypeScript 精通', price: 149, emoji: '📙', desc: '类型系统全面掌握' },
  { id: 3, name: '前端工程化', price: 179, emoji: '📕', desc: 'Webpack/Vite 深入' },
  { id: 4, name: 'Node.js 全栈', price: 249, emoji: '📗', desc: 'Express + 数据库实战' }
])
interface CartItem extends Product { qty: number }
const cart = ref<CartItem[]>([])

function addToCart(product: Product) {
  const existing = cart.value.find(c => c.id === product.id)
  if (existing) { existing.qty++ } else { cart.value.push({ ...product, qty: 1 }) }
}
function removeFromCart(id: number) { cart.value = cart.value.filter(c => c.id !== id) }
function changeQty(id: number, delta: number) {
  const item = cart.value.find(c => c.id === id)
  if (item) {
    item.qty += delta
    if (item.qty <= 0) removeFromCart(id)
  }
}
const cartTotal = computed(() => cart.value.reduce((s, c) => s + c.price * c.qty, 0))
const cartCount = computed(() => cart.value.reduce((s, c) => s + c.qty, 0))

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'prac-todo', label: '1. Todo 待办项目' },
  { id: 'prac-admin', label: '2. 后台管理系统' },
  { id: 'prac-shop', label: '3. 移动端 H5 商城' },
  { id: 'prac-fullstack', label: '4. 全栈 Vue3 + Node' },
  { id: 'prac-tips', label: '💡 实战建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('prac-todo')
const tocSidebarVisible = ref(true)

function scrollToSection(tocId: string): void {
  const el = document.getElementById(tocId)
  if (el) {
    activeId.value = tocId
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function toggleTocSidebar(): void {
  tocSidebarVisible.value = !tocSidebarVisible.value
}

// ==================== IntersectionObserver 滚动联动 ====================
let observer: IntersectionObserver | null = null

onMounted(() => {
  const targetIds = tocData.map(t => t.id)
  const els = targetIds
    .map(id => document.getElementById(id))
    .filter(Boolean) as HTMLElement[]

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length > 0) {
        activeId.value = visible[0].target.id
      }
    },
    {
      rootMargin: '-80px 0px -35% 0px',
      threshold: 0,
    }
  )

  els.forEach(el => observer!.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="comp-layout" :class="{ 'toc-hidden': !tocSidebarVisible }">

    <!-- ========== 左侧 TOC 目录 ========== -->
    <aside class="toc-sidebar" v-show="tocSidebarVisible">
      <div class="toc-title">💼 项目实战目录</div>
      <nav class="toc-nav">
        <div
          v-for="item in tocData"
          :key="item.id"
          class="toc-item"
          :class="{ active: activeId === item.id }"
          @click="scrollToSection(item.id)"
        >
          <span class="toc-label">{{ item.label }}</span>
        </div>
      </nav>
    </aside>

    <!-- TOC 折叠按钮 -->
    <button
      class="toc-toggle-btn"
      @click="toggleTocSidebar"
      :title="tocSidebarVisible ? '收起目录' : '展开目录'"
    >
      {{ tocSidebarVisible ? '◀' : '▶' }}
    </button>

    <!-- ========== 右侧主内容区 ========== -->
    <main class="comp-content">
      <h1>💼 模块九：项目实战</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        四个由浅入深的完整项目方向，把前面所有模块的知识真正"用起来"。前三个可直接在页面里体验交互。
      </p>

      <!-- ==================== 1. Todo 待办 ==================== -->
      <section id="prac-todo">
        <div class="section-title"><h2>1. Todo 待办项目</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          最适合入门的练手项目：界面简单、逻辑闭环，却能覆盖 Vue3 最核心的<strong>增删改查 + 筛选 + 持久化</strong>。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">✅ 覆盖知识点</h3>
          <div class="kp-grid">
            <span class="kp">v-if / v-for 条件与列表渲染</span>
            <span class="kp">v-model 表单双向绑定</span>
            <span class="kp">组件拆分 + props / emit 父子通信</span>
            <span class="kp">localStorage 持久化（CRUD 落地）</span>
            <span class="kp">computed 筛选 / 状态统计</span>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🎮 可交互 Demo</h3>
          <div style="display:flex; gap:8px; margin-bottom:20px;">
            <input v-model="newTodo" placeholder="添加新的待办事项..." style="flex:1;"
                   @keyup.enter="addTodo" />
            <button class="btn btn-primary" @click="addTodo">添加</button>
          </div>
          <div style="display:flex; gap:8px; margin-bottom:16px;">
            <!--
              as const 是 TS 的「常量断言」：
              · 不加 as const 时，['all','active','completed'] 被推断为 string[]（宽泛的字符串数组），
                遍历出来的 f 类型是 string，和 todoFilter 的联合类型 'all'|'active'|'completed' 不直接兼容。
              · 加 as const 后，数组被「冻结」为只读元组，元素类型收窄成精确字面量 'all' | 'active' | 'completed'，
                此时 f 的类型与 todoFilter 完全匹配，@click="todoFilter=f" 才不会报类型错误。
              简记：as const = 把「可变的宽泛类型」钉死成「不可变的精确字面量类型」。
            -->

            <!--
            为什么没有 active() / all() 之类的函数？
            因为「切换筛选」本质是「修改响应式状态」，而不是「调用某个处理函数」。
            · @click="todoFilter=f" 等价于在点击事件里执行 todoFilter.value = f
              （模板中 ref 可省略 .value，f 是当前遍历到的 'all'|'active'|'completed'）
            · 直接给 todoFilter 赋新值，它就变成了新的筛选条件
            · 而视图里 v-if / filteredTodos 都依赖 todoFilter，Vue 的响应式系统会自动重新计算并刷新列表
            即：改状态 → 派生 computed 重算 → 视图自动更新，无需手动写「切换函数」。
          -->
            <button v-for="f in (['all','active','completed'] as const)" :key="f"
                    class="btn" style="font-size:13px;"
                    :class="todoFilter===f?'btn-primary':'btn-secondary'"
                    @click="todoFilter=f">
              {{ f === 'all' ? '全部' : f === 'active' ? '进行中' : '已完成' }}
            </button>
            <span style="margin-left:auto; font-size:13px; color:var(--color-text-dim);">
              {{ activeCount }} 项未完成
            </span>
          </div>
          <div v-if="filteredTodos.length === 0" style="text-align:center; padding:32px; color:var(--color-text-dim);">
            暂无待办事项
          </div>
          <div v-for="todo in filteredTodos" :key="todo.id"
               class="todo-item" :class="{ completed: todo.completed }">
            <input type="checkbox" :checked="todo.completed" @change="toggleTodo(todo.id)" />
            <span class="todo-text" @dblclick="toggleTodo(todo.id)">{{ todo.text }}</span>
            <button class="btn btn-secondary" style="font-size:11px; padding:2px 8px;" @click="removeTodo(todo.id)">删除</button>
          </div>
          <div v-if="completedCount > 0" style="margin-top:12px; text-align:right;">
            <button class="btn btn-secondary" style="font-size:12px;" @click="clearCompleted">
              清除已完成 ({{ completedCount }})
            </button>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">💾 localStorage 持久化要点</h3>
          <pre v-code><code>// 保存：列表变化即写入
watch(todos, (val) => {
  localStorage.setItem('todos', JSON.stringify(val))
}, { deep: true })

// 读取：初始化时还原
const saved = localStorage.getItem('todos')
if (saved) todos.value = JSON.parse(saved)</code></pre>
        </div>
      </section>

      <!-- ==================== 2. 后台管理 ==================== -->
      <section id="prac-admin">
        <div class="section-title"><h2>2. 后台管理系统</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          企业级项目的中坚：围绕<strong>登录鉴权 + 表格 CRUD + 权限控制</strong>展开，是面试与工作中最高频的场景。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">✅ 覆盖知识点</h3>
          <div class="kp-grid">
            <span class="kp">Vite + TS7 工程架构 / 全局类型体系</span>
            <span class="kp">路由嵌套 + 路由守卫 + 权限控制 + 动态路由</span>
            <span class="kp">Pinia 全局状态（登录 / 权限）</span>
            <span class="kp">表单校验 + 表格分页 + 弹窗封装</span>
            <span class="kp">树形组件 / ECharts 数据可视化</span>
            <span class="kp">全局 axios 拦截 / 统一错误处理 / loading</span>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🎮 可交互 Demo（用户表格）</h3>
          <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap; align-items:center;">
            <input v-model="searchQuery" placeholder="搜索用户..." style="flex:1; max-width:300px;" />
            <button class="btn btn-primary" @click="showAddForm = !showAddForm">
              {{ showAddForm ? '取消' : '+ 添加用户' }}
            </button>
            <span style="font-size:13px; color:var(--color-text-dim);">
              共 {{ filteredUsers.length }} 个用户
            </span>
          </div>
          <div v-if="showAddForm" style="padding:16px; background:var(--color-bg); border-radius:8px; margin-bottom:16px;">
            <h4 style="color:var(--color-warning); margin-bottom:12px;">新增用户</h4>
            <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end;">
              <div>
                <label style="font-size:12px; color:var(--color-text-dim); display:block;">用户名</label>
                <input v-model="newUser.username" placeholder="用户名" style="width:150px;" />
              </div>
              <div>
                <label style="font-size:12px; color:var(--color-text-dim); display:block;">角色</label>
                <select v-model="newUser.role" style="width:120px;">
                  <option>管理员</option>
                  <option>编辑</option>
                  <option>访客</option>
                </select>
              </div>
              <div>
                <label style="font-size:12px; color:var(--color-text-dim); display:block;">邮箱</label>
                <input v-model="newUser.email" placeholder="email@example.com" style="width:200px;" />
              </div>
              <button class="btn btn-primary" style="font-size:13px;" @click="addUser">确认添加</button>
            </div>
            <div v-if="formError" style="color:var(--color-danger); font-size:12px; margin-top:8px;">❌ {{ formError }}</div>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse:collapse; font-size:14px;">
              <thead>
                <tr style="background:var(--color-bg);">
                  <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">用户名</th>
                  <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">角色</th>
                  <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">邮箱</th>
                  <th style="padding:10px; text-align:center; border-bottom:1px solid var(--color-border);">状态</th>
                  <th style="padding:10px; text-align:center; border-bottom:1px solid var(--color-border);">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in filteredUsers" :key="user.id" style="border-bottom:1px solid var(--color-border);">
                  <td style="padding:10px; font-weight:600;">{{ user.username }}</td>
                  <td style="padding:10px;">
                    <span class="tag" :class="user.role==='管理员'?'tag-success':''">{{ user.role }}</span>
                  </td>
                  <td style="padding:10px; font-size:13px; color:var(--color-text-dim);">{{ user.email }}</td>
                  <td style="padding:10px; text-align:center;">
                    <span class="tag" :class="user.status==='active'?'tag-success':'tag-danger'"
                          style="cursor:pointer;" @click="toggleStatus(user.id)">
                      {{ user.status === 'active' ? '✅ 正常' : '⛔ 禁用' }}
                    </span>
                  </td>
                  <td style="padding:10px; text-align:center;">
                    <button class="btn btn-secondary" style="font-size:11px; padding:2px 8px;" @click="deleteUser(user.id)">删除</button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div v-if="filteredUsers.length === 0" style="text-align:center; padding:32px; color:var(--color-text-dim);">
              没有匹配的用户
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🔐 路由守卫 + 动态路由（核心）</h3>
          <pre v-code><code>// router/guards.ts —— 登录与权限拦截
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.token) {
    return next('/login')                 // 未登录跳登录
  }
  if (to.meta.roles && !to.meta.roles.includes(userStore.role)) {
    return next('/403')                   // 无权限跳 403
  }
  next()
})

// 动态路由：根据后端返回的菜单生成可访问路由
userStore.menus.forEach(m => {
  router.addRoute('layout', {
    path: m.path,
    component: () => import(`@/views/${m.component}.vue`),
  })
})</code></pre>
        </div>
      </section>

      <!-- ==================== 3. 移动端 H5 商城 ==================== -->
      <section id="prac-shop">
        <div class="section-title"><h2>3. 移动端 H5 商城</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          聚焦<strong>移动端体验与跨页面数据同步</strong>：适配、轮播、下拉刷新、购物车持久化，是 C 端项目的综合训练。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">✅ 覆盖知识点</h3>
          <div class="kp-grid">
            <span class="kp">移动端适配（flex/grid + rem）</span>
            <span class="kp">轮播图 / 下拉刷新 / 上拉加载 / 懒加载</span>
            <span class="kp">商品详情 / 购物车 / 结算 / 订单逻辑</span>
            <span class="kp">Pinia 购物车持久化 + 跨页面同步</span>
            <span class="kp">自定义 / 通用组件封装思想</span>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🎮 可交互 Demo（商品 + 购物车）</h3>
          <div style="text-align:right; margin-bottom:16px;">
            <button class="btn btn-primary" style="position:relative;">
              🛒 购物车
              <span v-if="cartCount > 0" style="position:absolute; top:-6px; right:-8px; background:var(--color-danger);
                color:white; font-size:11px; width:20px; height:20px; border-radius:50%; display:flex;
                align-items:center; justify-content:center;">{{ cartCount }}</span>
            </button>
          </div>
          <div class="product-grid">
            <div v-for="product in products" :key="product.id" class="product-card">
              <div class="product-emoji">{{ product.emoji }}</div>
              <h4>{{ product.name }}</h4>
              <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">{{ product.desc }}</p>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="color:var(--color-primary); font-size:20px; font-weight:700;">¥{{ product.price }}</span>
                <button class="btn btn-primary" style="font-size:13px;" @click="addToCart(product)">+ 加入购物车</button>
              </div>
            </div>
          </div>
          <div v-if="cart.length > 0" style="margin-top:24px;">
            <h4 style="color:var(--color-warning); margin-bottom:16px;">🛒 购物车</h4>
            <div v-for="item in cart" :key="item.id"
                 style="display:flex; align-items:center; gap:12px; padding:12px 0; border-bottom:1px solid var(--color-border);">
              <span style="font-size:24px;">{{ item.emoji }}</span>
              <div style="flex:1;">
                <strong>{{ item.name }}</strong>
                <span style="color:var(--color-text-dim); font-size:13px; margin-left:8px;">¥{{ item.price }}</span>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <button class="btn btn-secondary" style="font-size:12px; padding:2px 6px;" @click="changeQty(item.id, -1)">-</button>
                <span>{{ item.qty }}</span>
                <button class="btn btn-secondary" style="font-size:12px; padding:2px 6px;" @click="changeQty(item.id, 1)">+</button>
              </div>
              <span style="color:var(--color-primary); font-weight:700; min-width:60px; text-align:right;">¥{{ item.price * item.qty }}</span>
              <button class="btn btn-secondary" style="font-size:11px; padding:2px 8px;" @click="removeFromCart(item.id)">删除</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;
              padding-top:12px; border-top:2px solid var(--color-primary);">
              <span style="font-size:14px;">共 {{ cartCount }} 件商品</span>
              <span style="font-size:22px; font-weight:700; color:var(--color-primary);">合计：¥{{ cartTotal }}</span>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">📱 移动端 rem 适配 & 购物车持久化</h3>
          <pre v-code><code>// rem 适配：以 375 设计稿为基准，1rem = 屏宽/10
(function () {
  const setRem = () => {
    document.documentElement.style.fontSize = (document.documentElement.clientWidth / 10) + 'px'
  }
  setRem()
  window.addEventListener('resize', setRem)
})()

// Pinia 购物车 + 持久化（刷新不丢）
export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))
  function add(product: Product) { /* ... */ }
  watch(items, v => localStorage.setItem('cart', JSON.stringify(v)), { deep: true })
  return { items, add }
})</code></pre>
        </div>
      </section>

      <!-- ==================== 4. 全栈 Vue3 + Node ==================== -->
      <section id="prac-fullstack">
        <div class="section-title"><h2>4. 全栈 Vue3 + Node 项目</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          打通前后端：前端负责界面与调用，Node 负责接口、鉴权与数据存储，体验真实工程的<strong>联调与部署闭环</strong>。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">✅ 覆盖知识点</h3>
          <div class="kp-grid">
            <span class="kp">前后端联调 + axios 封装 + TS 接口类型统一</span>
            <span class="kp">JWT token 签发 / 鉴权 / 过期刷新</span>
            <span class="kp">Node 文件操作 + JSON 模拟数据库 CRUD</span>
            <span class="kp">跨域处理 + 请求拦截 + 统一响应格式</span>
            <span class="kp">打包 + 服务器部署 + 线上环境适配</span>
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🧩 前端：axios 封装（拦截 + 统一错误）</h3>
          <pre v-code><code>// src/utils/request.ts
import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

// 请求拦截：注入 token + 全局 loading
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 响应拦截：统一拆包 + 错误处理
request.interceptors.response.use(
  res => res.data,
  err => {
    ElMessage.error(err.response?.data?.message ?? '请求失败')
    return Promise.reject(err)
  }
)
export default request</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🛡️ 后端：Express + JWT 鉴权 + JSON 数据库</h3>
          <pre v-code><code>// server/index.ts
import express from 'express'
import jwt from 'jsonwebtoken'
import cors from 'cors'
import { readDB, writeDB } from './db'

const app = express()
app.use(cors(), express.json())

// 登录：校验后签发 token
app.post('/api/login', (req, res) => {
  const { username, password } = req.body
  const user = readDB().users.find(u => u.username === username)
  if (!user || user.password !== password)
    return res.status(401).json({ code: 1, message: '账号或密码错误' })
  const token = jwt.sign({ id: user.id, role: user.role }, 'SECRET', { expiresIn: '2h' })
  res.json({ code: 0, data: { token, user } })
})

// 鉴权中间件
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  try { req.user = jwt.verify(token, 'SECRET'); next() }
  catch { res.status(401).json({ code: 1, message: 'token 已失效' }) }
}

// 受保护接口：CRUD
app.get('/api/todos', auth, (req, res) => {
  res.json({ code: 0, data: readDB().todos })
})
app.listen(3000, () => console.log('API on http://localhost:3000'))</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">🗄️ JSON 模拟数据库 & 跨域</h3>
          <pre v-code><code>// server/db.ts —— 用文件模拟数据库
import fs from 'fs'
const FILE = './data.json'
export const readDB = () => JSON.parse(fs.readFileSync(FILE, 'utf-8'))
export const writeDB = (data) =>
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2))

// 跨域：开发环境 vite.config.ts 代理（避免 CORS）
server: {
  proxy: {
    '/api': { target: 'http://localhost:3000', changeOrigin: true }
  }
}

// 过期刷新：用 refreshToken 换发新 accessToken（双 token 机制）</code></pre>
        </div>
      </section>

      <!-- ==================== 实战建议 ==================== -->
      <section id="prac-tips">
        <div class="section-title"><h2>💡 实战建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li><strong>先做 TodoList</strong> —— 从最简单的 CRUD + 筛选开始，建立手感</li>
            <li><strong>再做后台管理</strong> —— 理解表格操作、表单校验、鉴权与权限控制</li>
            <li><strong>接着做 H5 商城</strong> —— 综合运用组件封装、状态持久化与移动端适配</li>
            <li><strong>挑战全栈项目</strong> —— 自己写 Node 接口，体会前后端联调与部署闭环</li>
            <li>每做完一个，<strong>尝试加一点自己的功能</strong>（如 Todo 加截止日期、后台加分页、商城加搜索）</li>
          </ol>
        </div>

        <div style="text-align:center; margin-top:40px;">
          <router-link to="/08-advanced" class="btn btn-secondary" style="margin-right:12px;">← 进阶生态</router-link>
          <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
          <router-link to="/10-deploy" class="btn btn-primary">下一模块：上线优化 →</router-link>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* ========== 布局：左侧 TOC + 右侧内容 ========== */
.comp-layout {
  display: flex;
  min-height: calc(100vh - 56px);
}

/* ========== 左侧 TOC 侧边栏 ========== */
.toc-sidebar {
  position: sticky;
  top: 56px;
  width: 230px;
  min-width: 230px;
  height: calc(100vh - 56px);
  overflow-y: auto;
  padding: 20px 12px;
  border-right: 1px solid var(--color-border, #e5e7eb);
  background: var(--color-bg, #f9fafb);
  z-index: 10;
}
.toc-title {
  font-weight: 700;
  font-size: 14px;
  color: var(--color-primary, #10b981);
  margin-bottom: 12px;
  padding: 0 8px;
}
.toc-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.toc-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--color-text-dim, #666);
  font-size: 13px;
  transition: all 0.15s;
}
.toc-item:hover {
  background: var(--color-bg-hover, rgba(0,0,0,0.05));
  color: var(--color-text, #333);
}
.toc-item.active {
  background: rgba(16, 185, 129, 0.1);
  color: var(--color-primary, #10b981);
  font-weight: 600;
}
.toc-label {
  line-height: 1.5;
}

/* ========== TOC 折叠按钮 ========== */
.toc-toggle-btn {
  position: sticky;
  top: 56px;
  left: 0;
  width: 20px;
  height: 40px;
  align-self: flex-start;
  background: var(--color-bg, #f9fafb);
  border: 1px solid var(--color-border, #e5e7eb);
  border-left: none;
  border-radius: 0 6px 6px 0;
  cursor: pointer;
  font-size: 10px;
  color: var(--color-text-dim, #666);
  z-index: 10;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s;
}
.toc-toggle-btn:hover {
  background: var(--color-bg-hover, rgba(0,0,0,0.05));
}
.toc-hidden .toc-sidebar {
  display: none;
}
.toc-hidden .toc-toggle-btn {
  position: fixed;
  left: 0;
  top: 60px;
}

/* ========== 主内容区 ========== */
.comp-content {
  flex: 1;
  min-width: 0;
  padding: 32px 10px;
  max-width: 1100px;
}

/* ========== 响应式 ========== */
@media (max-width: 900px) {
  .comp-layout { flex-direction: column; }
  .toc-sidebar {
    position: static;
    width: 100%;
    min-width: unset;
    height: auto;
    max-height: 35vh;
    border-right: none;
    border-bottom: 1px solid var(--color-border, #e5e7eb);
  }
  .toc-toggle-btn { display: none; }
  .toc-hidden .toc-sidebar { display: block; }
  .comp-content { padding: 20px 16px; }
}

/* ========== 内容样式 ========== */
.section-title { margin: 8px 0 16px; border-left: 4px solid var(--color-primary, #10b981); padding-left: 12px; }
.card {
  background: var(--color-bg-card, #1e293b);
  border: 1px solid var(--color-border, #334155);
  border-radius: 10px;
  padding: 18px 20px;
}
.card h3 { color: var(--color-text, #e2e8f0); margin-bottom: 10px; }
pre {
  background: #1e293b;
  color: #e2e8f0;
  padding: 14px 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.7;
  margin: 8px 0;
}
code { font-family: 'Fira Code', Consolas, monospace; }

/* 知识点标签 */
.kp-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.kp {
  font-size: 13px;
  color: var(--color-primary, #10b981);
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.2);
  padding: 4px 10px;
  border-radius: 999px;
}

/* TodoList 样式 */
.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 8px;
  background: var(--color-bg);
  transition: all 0.2s;
}
.todo-item:hover { background: var(--color-bg-hover); }
.todo-item input[type="checkbox"] { transform: scale(1.3); cursor: pointer; }
.todo-text { flex: 1; cursor: pointer; user-select: none; }
.todo-item.completed .todo-text { text-decoration: line-through; color: var(--color-text-dim); }

/* 商品网格 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.product-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s;
}
.product-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.1);
  transform: translateY(-2px);
}
.product-emoji { font-size: 48px; text-align: center; margin-bottom: 12px; }
</style>
