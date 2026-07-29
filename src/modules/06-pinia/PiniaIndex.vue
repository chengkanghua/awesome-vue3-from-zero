<script setup lang="ts">
/**
 * ============================================
 *  模块六：Pinia 状态管理（2~3天）
 * ============================================
 * Pinia 是 Vue3 官方推荐的状态管理库，替代 Vuex
 * 
 * 核心概念：
 * - Store：状态容器
 * - State：数据（相当于组件的 data）
 * - Getters：计算属性（相当于 computed）
 * - Actions：方法（可异步，相当于 methods）
 *
 * 两种定义方式：
 * 1. Option Store（类似 Options API 风格）
 * 2. Setup Store（推荐，类似 Composition API 风格）
 */

import { ref, computed } from 'vue'
import { useCartStore } from './stores/cartStore'
import { useUserStore } from './stores/userStore'

// ==================== 使用 Counter Store ====================
import { useCounterStore } from './stores/counterStore'
const counterStore = useCounterStore()

// ==================== 使用用户登录 Store ====================
const userStore = useUserStore()
const loginForm = ref({ username: '', password: '' })
const loginMsg = ref('')

function handleLogin() {
  if (!loginForm.value.username) {
    loginMsg.value = '请输入用户名'
    return
  }
  const success = userStore.login(loginForm.value.username, loginForm.value.password)
  loginMsg.value = success ? '登录成功！' : '密码错误（请输入 123456）'
}

function handleLogout() {
  userStore.logout()
  loginMsg.value = '已退出登录'
}

// ==================== 使用购物车 Store ====================
const cartStore = useCartStore()
const newItemName = ref('')

function addToCart() {
  if (!newItemName.value.trim()) return
  cartStore.addItem({ id: Date.now(), name: newItemName.value, price: Math.floor(Math.random() * 100) + 10 })
  newItemName.value = ''
}
</script>

<template>
  <div class="module-page">
    <h1>📦 模块六：Pinia 状态管理</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      Pinia 解决了"跨组件共享状态"的问题。比如用户登录信息、购物车数据，
      不需要通过 Props 一层层传递，任何组件都能直接访问。
    </p>

    <!-- 1. 为什么需要状态管理 -->
    <section>
      <div class="section-title"><h2>1. 为什么需要 Pinia？</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>Props 逐层传递的痛点</h4>
          <pre style="font-size:13px;"><code>// ❌ 没有状态管理：数据通过 Props 逐层传递
App → Layout → Header → UserMenu (需要用户信息)
                └─ Sidebar → UserInfo (也需要用户信息)
每层都要声明 Props 和转发，非常繁琐！

// ✅ 使用 Pinia：任何组件直接访问
const userStore = useUserStore()
console.log(userStore.name) // 直接获取！</code></pre>
        </div>
      </div>
    </section>

    <!-- 2. Option Store vs Setup Store -->
    <section>
      <div class="section-title"><h2>2. Store 的两种定义方式</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>方式一：Option Store</h4>
          <pre><code>export const useStore = defineStore('main', {
  state: () => ({ count: 0 }),     // 类似 data
  getters: {
    doubleCount: (s) => s.count * 2  // 类似 computed
  },
  actions: {
    increment() { this.count++ }    // 类似 methods
  }
})</code></pre>
        </div>
        <div class="demo-area" style="margin-top:12px;">
          <h4>方式二：Setup Store（推荐）</h4>
          <pre><code>export const useStore = defineStore('main', () => {
  const count = ref(0)                  // state
  const doubleCount = computed(() => count.value * 2)  // getters
  function increment() { count.value++ }  // actions
  return { count, doubleCount, increment }
})</code></pre>
        </div>
      </div>
    </section>

    <!-- 3. Counter Store 演示 -->
    <section>
      <div class="section-title"><h2>3. Setup Store 实战：计数器</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>状态在多个组件间共享</h4>
          <div style="display:flex; gap:16px;">
            <div class="store-box">
              <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">组件 A</p>
              <div style="display:flex; align-items:center; gap:8px;">
                <button class="btn btn-primary" style="font-size:13px;" @click="counterStore.decrement()">-</button>
                <span style="font-weight:700; font-size:20px;">{{ counterStore.count }}</span>
                <button class="btn btn-primary" style="font-size:13px;" @click="counterStore.increment()">+</button>
              </div>
              <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
                双倍值：{{ counterStore.doubleCount }}
              </p>
            </div>
            <div class="store-box">
              <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">组件 B（共享同一状态）</p>
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-weight:700; font-size:20px;">{{ counterStore.count }}</span>
                <button class="btn btn-secondary" style="font-size:12px;" @click="counterStore.reset()">重置</button>
              </div>
              <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
                是否偶数：{{ counterStore.isEven ? '✅' : '❌' }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. 用户登录 Store -->
    <section>
      <div class="section-title"><h2>4. 实战：用户登录状态管理</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>持久化的用户状态（刷新页面仍保留）</h4>
          <div v-if="!userStore.isLoggedIn" style="display:flex; flex-direction:column; gap:8px; max-width:300px;">
            <input v-model="loginForm.username" placeholder="用户名（任意）" />
            <input v-model="loginForm.password" type="password" placeholder="密码（输入 123456）" />
            <button class="btn btn-primary" @click="handleLogin">登录</button>
          </div>
          <div v-else>
            <div class="result-box">
              👤 已登录：<strong>{{ userStore.username }}</strong>（角色：{{ userStore.role }}）
            </div>
            <button class="btn btn-secondary" style="margin-top:8px;" @click="handleLogout">退出登录</button>
          </div>
          <div v-if="loginMsg" class="result-box" style="margin-top:8px;">{{ loginMsg }}</div>
        </div>
      </div>
    </section>

    <!-- 5. 购物车 Store -->
    <section>
      <div class="section-title"><h2>5. 实战：购物车（模块拆分 + storeToRefs）</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>购物车演示（另一个独立的 Store）</h4>
          <div style="display:flex; gap:8px; margin-bottom:12px;">
            <input v-model="newItemName" placeholder="商品名称..." style="flex:1;" @keyup.enter="addToCart" />
            <button class="btn btn-primary" @click="addToCart">添加到购物车</button>
            <button class="btn btn-secondary" @click="cartStore.clearCart()">清空</button>
          </div>

          <div v-if="cartStore.items.length === 0" style="color:var(--color-text-dim); font-size:14px;">
            购物车为空
          </div>
          <div v-else>
            <table style="width:100%; font-size:14px; border-collapse:collapse;">
              <thead>
                <tr style="background:var(--color-bg);">
                  <th style="padding:8px; text-align:left;">商品</th>
                  <th style="padding:8px; text-align:right;">单价</th>
                  <th style="padding:8px; text-align:center;">数量</th>
                  <th style="padding:8px; text-align:right;">小计</th>
                  <th style="padding:8px;"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in cartStore.items" :key="item.id" style="border-bottom:1px solid var(--color-border);">
                  <td style="padding:8px;">{{ item.name }}</td>
                  <td style="padding:8px; text-align:right;">¥{{ item.price }}</td>
                  <td style="padding:8px; text-align:center;">
                    <button class="btn btn-secondary" style="font-size:12px; padding:2px 6px;" @click="cartStore.decreaseQuantity(item.id)">-</button>
                    <span style="margin:0 8px;">{{ item.quantity }}</span>
                    <button class="btn btn-secondary" style="font-size:12px; padding:2px 6px;" @click="cartStore.increaseQuantity(item.id)">+</button>
                  </td>
                  <td style="padding:8px; text-align:right; color:var(--color-primary);">¥{{ item.price * item.quantity }}</td>
                  <td style="padding:8px;">
                    <button class="btn btn-secondary" style="font-size:11px; padding:2px 8px;" @click="cartStore.removeItem(item.id)">删除</button>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3" style="padding:8px; text-align:right; font-weight:700;">总计：</td>
                  <td style="padding:8px; text-align:right; font-weight:700; color:var(--color-primary); font-size:18px;">
                    ¥{{ cartStore.totalPrice }}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. storeToRefs -->
    <section>
      <div class="section-title"><h2>6. storeToRefs —— 保持响应性</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>store 解构的注意事项</h4>
          <pre><code>// ❌ 直接解构会丢失响应性！
const { count, doubleCount } = counterStore

// ✅ 使用 storeToRefs 保持响应性
import { storeToRefs } from 'pinia'
const { count, doubleCount } = storeToRefs(counterStore)

// 注意：actions 不要用 storeToRefs，直接解构即可
const { increment, reset } = counterStore</code></pre>
        </div>
      </div>
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li>不是所有状态都需要放在 Store 中，<strong>只有跨组件共享的状态</strong>才放</li>
          <li><strong>推荐使用 Setup Store</strong>，写法更灵活，和 Composition API 一致</li>
          <li>配合 <strong>pinia-plugin-persistedstate</strong> 实现自动持久化，非常方便</li>
          <li>多个 Store 可以互相引用，实现模块化</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/05-router" class="btn btn-secondary" style="margin-right:12px;">← Vue Router</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/07-typescript" class="btn btn-primary">下一模块：TS 融合 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.store-box {
  flex: 1;
  padding: 16px;
  border: 1px dashed var(--color-primary);
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.03);
  text-align: center;
}
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; }
table th, table td { font-size: 13px; }
</style>
