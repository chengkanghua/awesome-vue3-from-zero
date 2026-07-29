<script setup lang="ts">
/**
 * ============================================
 *  模块九：项目实战（5~7天）
 * ============================================
 * 三个完整项目，综合运用前面所有模块的知识
 */

import { ref, computed } from 'vue'

const activeProject = ref<'todo' | 'admin' | 'shop'>('todo')

// ==================== 项目一：TodoList ====================
interface Todo {
  id: number
  text: string
  completed: boolean
}
const todos = ref<Todo[]>([
  { id: 1, text: '学习 Vue3 基础', completed: true },
  { id: 2, text: '掌握组件化开发', completed: false },
  { id: 3, text: '完成项目实战', completed: false }
])
const newTodo = ref('')
const todoFilter = ref<'all' | 'active' | 'completed'>('all')

const filteredTodos = computed(() => {
  switch (todoFilter.value) {
    case 'active': return todos.value.filter(t => !t.completed)
    case 'completed': return todos.value.filter(t => t.completed)
    default: return todos.value
  }
})
const activeCount = computed(() => todos.value.filter(t => !t.completed).length)
const completedCount = computed(() => todos.value.filter(t => t.completed).length)

function addTodo() {
  const text = newTodo.value.trim()
  if (!text) return
  todos.value.push({ id: Date.now(), text, completed: false })
  newTodo.value = ''
}
function removeTodo(id: number) { todos.value = todos.value.filter(t => t.id !== id) }
function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completed = !todo.completed
}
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
</script>

<template>
  <div class="module-page">
    <h1>💼 模块九：项目实战</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      三个完整实战项目，综合运用前面所有模块的知识。每个都包含完整实现。
    </p>

    <!-- 项目选择 Tab -->
    <div style="display:flex; gap:12px; margin-bottom:32px;">
      <button class="btn" :class="activeProject==='todo'?'btn-primary':'btn-secondary'" @click="activeProject='todo'">📝 TodoList</button>
      <button class="btn" :class="activeProject==='admin'?'btn-primary':'btn-secondary'" @click="activeProject='admin'">📊 后台管理</button>
      <button class="btn" :class="activeProject==='shop'?'btn-primary':'btn-secondary'" @click="activeProject='shop'">🛒 移动商城</button>
    </div>

    <!-- ==================== 项目一：TodoList ==================== -->
    <section v-if="activeProject === 'todo'">
      <div class="section-title"><h2>📝 项目一：TodoList（CRUD + 筛选 + 持久化）</h2></div>
      <div class="card">

        <!-- 添加待办 -->
        <div style="display:flex; gap:8px; margin-bottom:20px;">
          <input v-model="newTodo" placeholder="添加新的待办事项..." style="flex:1;"
                 @keyup.enter="addTodo" />
          <button class="btn btn-primary" @click="addTodo">添加</button>
        </div>

        <!-- 过滤 Tab -->
        <div style="display:flex; gap:8px; margin-bottom:16px;">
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

        <!-- 待办列表 -->
        <div v-if="filteredTodos.length === 0" style="text-align:center; padding:32px; color:var(--color-text-dim);">
          暂无待办事项
        </div>
        <div v-for="todo in filteredTodos" :key="todo.id"
             class="todo-item" :class="{ completed: todo.completed }">
          <input type="checkbox" :checked="todo.completed" @change="toggleTodo(todo.id)" />
          <span class="todo-text" @dblclick="toggleTodo(todo.id)">{{ todo.text }}</span>
          <button class="btn btn-secondary" style="font-size:11px; padding:2px 8px;" @click="removeTodo(todo.id)">删除</button>
        </div>

        <!-- 底部操作 -->
        <div v-if="completedCount > 0" style="margin-top:12px; text-align:right;">
          <button class="btn btn-secondary" style="font-size:12px;" @click="clearCompleted">
            清除已完成 ({{ completedCount }})
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== 项目二：后台管理 ==================== -->
    <section v-if="activeProject === 'admin'">
      <div class="section-title"><h2>📊 项目二：后台管理系统（CRUD + 搜索 + 表单校验）</h2></div>
      <div class="card">
        <!-- 顶部操作栏 -->
        <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap; align-items:center;">
          <input v-model="searchQuery" placeholder="搜索用户..." style="flex:1; max-width:300px;" />
          <button class="btn btn-primary" @click="showAddForm = !showAddForm">
            {{ showAddForm ? '取消' : '+ 添加用户' }}
          </button>
          <span style="font-size:13px; color:var(--color-text-dim);">
            共 {{ filteredUsers.length }} 个用户
          </span>
        </div>

        <!-- 添加用户表单 -->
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

        <!-- 用户表格 -->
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
    </section>

    <!-- ==================== 项目三：移动商城 ==================== -->
    <section v-if="activeProject === 'shop'">
      <div class="section-title"><h2>🛒 项目三：移动商城（商品展示 + 购物车）</h2></div>

      <!-- 购物车图标 -->
      <div style="text-align:right; margin-bottom:16px;">
        <button class="btn btn-primary" @click="cart.length ? false : undefined" style="position:relative;">
          🛒 购物车
          <span v-if="cartCount > 0" style="position:absolute; top:-6px; right:-8px; background:var(--color-danger);
            color:white; font-size:11px; width:20px; height:20px; border-radius:50%; display:flex;
            align-items:center; justify-content:center;">{{ cartCount }}</span>
        </button>
      </div>

      <!-- 商品网格 -->
      <div class="product-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <div class="product-emoji">{{ product.emoji }}</div>
          <h4>{{ product.name }}</h4>
          <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">{{ product.desc }}</p>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="color:var(--color-primary); font-size:20px; font-weight:700;">¥{{ product.price }}</span>
            <button class="btn btn-primary" style="font-size:13px;" @click="addToCart(product)">
              + 加入购物车
            </button>
          </div>
        </div>
      </div>

      <!-- 购物车列表 -->
      <div v-if="cart.length > 0" class="card" style="margin-top:24px;">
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
    </section>

    <!-- 底部导航 -->
    <section style="margin-top:48px;">
      <div class="section-title"><h2>💡 实战建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li><strong>先做 TodoList</strong> —— 从最简单的 CRUD + 筛选开始，建立手感</li>
          <li><strong>再做后台管理</strong> —— 理解表格操作、表单校验、数据筛选</li>
          <li><strong>最后做商城</strong> —— 综合运用所有知识，注重用户交互体验</li>
          <li>每做完一个，<strong>尝试加一点自己的功能</strong>（比如 Todo 加截止日期，后台加分页，商城加搜索）</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/08-advanced" class="btn btn-secondary" style="margin-right:12px;">← 进阶生态</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/10-deploy" class="btn btn-primary">下一模块：上线优化 →</router-link>
    </div>
  </div>
</template>

<style scoped>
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
