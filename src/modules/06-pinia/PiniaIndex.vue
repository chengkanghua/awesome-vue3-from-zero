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

import { ref } from 'vue'
import { useCounterStore, useUserStore, useCartStore } from './stores'

// ==================== 使用 Counter Store ====================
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

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'pinia-meaning', label: '1. 状态管理意义' },
  { id: 'pinia-store', label: '2. Store 定义' },
  { id: 'pinia-core', label: '3. 核心三要素' },
  { id: 'pinia-modules', label: '4. 模块拆分' },
  { id: 'pinia-persist', label: '5. 持久化' },
  { id: 'pinia-practice', label: '6. 实战场景' },
  { id: 'pinia-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('pinia-meaning')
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
import { onMounted, onBeforeUnmount } from 'vue'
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
      <div class="toc-title">📑 Pinia 目录</div>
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
      <h1>📦 模块六：Pinia 状态管理</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        Pinia 解决了"跨组件共享状态"的问题。比如用户登录信息、购物车数据，
        不需要通过 Props 一层层传递，任何组件都能直接访问。
      </p>

      <!-- ==================== 1. 状态管理意义 ==================== -->
      <section id="pinia-meaning">
        <div class="section-title"><h2>1. 状态管理意义</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">1.1 多层组件 Props 透传繁琐、耦合严重</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            当深层组件需要数据时，用 Props 要<strong>每层都声明并转发</strong>（props drilling），
            组件间强耦合，改动一处牵一发而动全身。
          </p>
          <pre v-code v-pre><code>// ❌ 没有状态管理：数据通过 Props 逐层传递
App → Layout → Header → UserMenu (需要用户信息)
                └─ Sidebar → UserInfo (也需要用户信息)
每层都要声明 Props 和转发，非常繁琐！

// ✅ 使用 Pinia：任何组件直接访问
const userStore = useUserStore()
console.log(userStore.name) // 直接获取，无需透传</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 跨页面、跨组件共享数据需求</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            登录用户、购物车、全局主题等数据需要在<strong>多个页面、多个组件</strong>间共享。
            组件自己的局部状态做不到，必须有一个<strong>全局唯一的"数据仓库"</strong>。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 Vuex 缺点 &amp; Pinia 优势</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">维度</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">Vuex</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">Pinia</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">概念复杂度</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">state/getters/mutations/actions 四概念</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">state/getters/actions，<strong>无 mutation</strong></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">TS 支持</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">需额外类型声明，较繁琐</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><strong>TS 友好</strong>，类型自动推导</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">模块化</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">module 嵌套，易混乱</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><strong>多 store 天然独立</strong>，可互调</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">代码量</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">commit mutation 样板代码多</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><strong>极简</strong>，直接改 state</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== 2. Store 定义 ==================== -->
      <section id="pinia-store" style="margin-top: 40px;">
        <div class="section-title"><h2>2. Store 定义</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">2.1 两种写法完整对比</h3>
          <pre v-code><code>// 方式一：Option Store（类似 Options API）
export const useStore = defineStore('main', {
  state: () => ({ count: 0 }),                    // 类似 data
  getters: {
    doubleCount: (s) => s.count * 2                // 类似 computed
  },
  actions: {
    increment() { this.count++ }                  // 类似 methods
  }
})

// 方式二：Setup Store（推荐，类似 Composition API）
export const useStore = defineStore('main', () => {
  const count = ref(0)                            // state
  const doubleCount = computed(() => count.value * 2)  // getters
  function increment() { count.value++ }          // actions
  return { count, doubleCount, increment }
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 企业级首选：Setup Store（组合式）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Setup Store 与组件里的 <code>&lt;script setup&gt;</code> 写法完全一致（ref/computed/函数），
            可以<strong>复用 composable</strong>、逻辑更灵活、TS 推导更顺滑，是企业项目的首选。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 defineStore 唯一标识 &amp; 单例原理</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>defineStore('counter', ...)</code> 第一个参数是<strong>全局唯一 ID</strong>。
            Pinia 内部用这个 ID 做缓存——<strong>无论调用多少次 <code>useCounterStore()</code>，都返回同一个实例</strong>（单例），
            所以所有组件访问的是同一份共享状态。
          </p>
          <pre v-code><code>// 组件 A、组件 B 调用同一个 store，拿到的是同一份数据
const a = useCounterStore()
const b = useCounterStore()
console.log(a === b)  // true，全局唯一单例</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 因为 store 是单例，<strong>任意组件 import 后调用即可使用</strong>，无需层层传递。
          </p>
        </div>
      </section>

      <!-- ==================== 3. 核心三要素 ==================== -->
      <section id="pinia-core" style="margin-top: 40px;">
        <div class="section-title"><h2>3. 核心三要素：State / Getters / Actions</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">3.1 State：全局状态、初始值、TS 类型约束</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            State 是 store 的<strong>响应式数据</strong>，用 <code>ref</code>（Setup 写法）声明，可加 TS 类型。
            它是全局共享的"数据源"。
          </p>
          <pre v-code><code>export const useUserStore = defineStore('user', () => {
  // ref 即 state，TS 类型自动约束
  const username = ref&lt;string&gt;('')
  const role = ref&lt;'guest' | 'user' | 'admin'&gt;('guest')
  return { username, role }
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 Getters：计算属性、缓存、依赖自动收集</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Getters 用 <code>computed</code> 派生，<strong>有缓存</strong>（依赖不变不重算），
            且<strong>自动收集依赖</strong>（用到的 state 变化才更新）。
          </p>
          <pre v-code><code>const totalPrice = computed(() =&gt;
  items.value.reduce((sum, it) =&gt; sum + it.price * it.quantity, 0)
)</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 Actions：同步/异步方法、业务逻辑、请求封装</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Actions 是<strong>修改 state 的唯一推荐入口</strong>，可以同步也可以 <code>async</code>。
            适合放业务逻辑、接口请求封装，让组件保持"瘦"。
          </p>
          <pre v-code><code>async function fetchUser(id: number) {
  loading.value = true
  const res = await api.getUser(id)
  user.value = res.data   // action 内部直接改 state
  loading.value = false
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.4 直接解构丢失响应式 &amp; storeToRefs 原理</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            store 是个 reactive 代理，<strong>直接解构会把 state "拆成普通值"而丢失响应性</strong>。
            <code>storeToRefs</code> 会为<strong>每个 state/getter 创建独立的 ref</strong>（保持响应性），
            而 actions 不需要（函数本身就是引用，直接解构即可）。
          </p>
          <pre v-code><code>// ❌ 直接解构：count 变成普通值，不再响应
const { count } = counterStore

// ✅ storeToRefs：保持每个字段的响应式
import { storeToRefs } from 'pinia'
const { count, doubleCount } = storeToRefs(counterStore)

// actions 直接解构（函数无需 ref 包裹）
const { increment, reset } = counterStore</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.5 state 直接修改 / $patch 批量更新</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Pinia 支持<strong>直接修改 state</strong>（无需像 Vuex 那样 commit）。
            需要<strong>批量修改多个字段</strong>时，用 <code>$patch</code> 更高效（合并为一次更新）。
          </p>
          <pre v-code><code>// 直接改
counterStore.count++

// 批量改（对象形式）
counterStore.$patch({
  username: 'kanghua',
  role: 'admin'
})

// 批量改（函数形式，适合复杂逻辑）
counterStore.$patch((state) =&gt; {
  state.items.push(newItem)
  state.totalCount++
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.6 $reset 重置 &amp; $subscribe 订阅监听</h3>
          <pre v-code><code>// $reset：把 state 恢复到初始值（退出登录、清空表单常用）
userStore.$reset()

// $subscribe：监听 state 变化（持久化、埋点、调试）
cartStore.$subscribe((mutation, state) =&gt; {
  console.log('购物车变化了：', mutation, state)
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.7 交互演示：计数器（State + Getters + Actions）</h3>
          <div class="demo-area">
            <h4 style="margin-top:0;">状态在多个组件间共享</h4>
            <div style="display:flex; gap:16px; flex-wrap:wrap;">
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

      <!-- ==================== 4. 模块拆分 ==================== -->
      <section id="pinia-modules" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 模块拆分</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">4.1 模块化拆分规范：按业务分 store</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            大型项目按<strong>业务领域</strong>拆分多个独立 store，互不干扰、职责清晰。
          </p>
          <pre v-code v-pre><code>src/stores/
├── user.ts          # 用户、登录、权限
├── cart.ts          # 购物车
├── app.ts           # 全局：loading / 主题 / 侧边栏
└── permission.ts    # 权限菜单</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 模块间相互调用：跨 store 取值 / 调 action</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            store 函数内部可以<strong>直接调用另一个 store</strong>——在需要时 import 并 <code>useXxx()</code> 即可，
            实现模块协作（如结算时校验登录态）。
          </p>
          <pre v-code><code>// cart.ts 内部调用 user store
import { useUserStore } from './user'
export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  function checkout() {
    const user = useUserStore()     // 跨 store 取值
    if (!user.isLoggedIn) throw new Error('请先登录')
    // ...调用 user 的 action 或读取 token
    return api.order(items.value, user.token)
  }
  return { items, checkout }
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 统一出口 index.ts：简化导入路径</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            把所有 store 在 <code>stores/index.ts</code> 集中导出，组件统一从 <code>./stores</code> 导入，
            路径更短、引用更集中（本页正是这样导入的）。
          </p>
          <pre v-code><code>// stores/index.ts
export { useCounterStore } from './counterStore'
export { useUserStore } from './userStore'
export { useCartStore } from './cartStore'

// 组件中
import { useCartStore, useUserStore } from './stores'</code></pre>
        </div>
      </section>

      <!-- ==================== 5. 持久化 ==================== -->
      <section id="pinia-persist" style="margin-top: 40px;">
        <div class="section-title"><h2>5. 持久化（pinia-plugin-persistedstate）</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">5.1 插件安装、全局注册、单模块开启</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            安装 <code>pinia-plugin-persistedstate</code> 后在 <code>main.ts</code> 全局注册一次；
            然后<strong>哪个 store 需要持久化，就给哪个 store 加 <code>persist</code> 选项</strong>（精准控制）。
          </p>
          <pre v-code><code>// main.ts（全局注册一次）
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 单个 store 开启：加 persist 选项即可
export const useUserStore = defineStore('user', () =&gt; { /* ... */ }, {
  persist: true   // 开启持久化
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.2 自定义存储 key / 存储方式 / 过滤字段</h3>
          <pre v-code><code>persist: {
  key: 'user-store',          // localStorage 的 key（默认是 store id）
  storage: localStorage,      // 存储方式（也可 sessionStorage / 自定义）
  paths: ['username', 'token'] // 只持久化部分字段，过滤掉敏感/临时字段
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.3 刷新不丢失：登录态 / 购物车持久化</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            开启持久化后，数据写入 <code>localStorage</code>，<strong>刷新页面自动恢复</strong>。
            本页的<strong>用户登录态</strong>和<strong>购物车</strong>都已开启持久化——登录/加购后刷新页面，状态依然在。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.4 交互演示：用户登录（持久化）</h3>
          <div class="demo-area">
            <h4 style="margin-top:0;">持久化的用户状态（刷新页面仍保留）</h4>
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
            <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
              💡 登录后刷新页面，登录态依旧保留（数据已持久化到 localStorage）。
            </p>
          </div>
        </div>
      </section>

      <!-- ==================== 6. 实战场景 ==================== -->
      <section id="pinia-practice" style="margin-top: 40px;">
        <div class="section-title"><h2>6. 实战场景</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">6.1 用户登录 token / 信息全局共享 / 退出清空</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            token 存 store + 持久化；任意组件 <code>useUserStore()</code> 即可取用户信息；
            退出时调用 <code>logout()</code>（或 <code>$reset()</code>）清空状态。
          </p>
          <pre v-code><code>// 任意组件取用户信息
const user = useUserStore()
if (user.isLoggedIn) show(user.username)
// 退出：清空 token 与信息
user.logout()</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.2 购物车：增删改查 / 数量计算 / 价格合计 / 持久化</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            购物车 store 封装 add/remove/数量增减，getters 自动算出总数量、总价，并持久化保存。
          </p>
        </div>

        <div style="margin-top:16px;">
          <div class="card">
            <div class="demo-area">
              <h4 style="margin-top:0;">购物车演示（独立 Store，已持久化）</h4>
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
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.3 全局 loading / 主题色 / 侧边栏状态</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            把"全局 UI 状态"放进一个 <code>appStore</code>，任意组件读写，避免事件层层传递。
          </p>
          <pre v-code><code>// stores/app.ts
export const useAppStore = defineStore('app', () => {
  const loading = ref(false)          // 全局 loading
  const theme = ref&lt;'dark' | 'light'&gt;('dark')  // 主题色
  const sidebarCollapsed = ref(false) // 侧边栏折叠
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { loading, theme, sidebarCollapsed, toggleTheme }
})</code></pre>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="pinia-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li>不是所有状态都需要放在 Store 中，<strong>只有跨组件共享的状态</strong>才放</li>
            <li><strong>推荐使用 Setup Store</strong>，写法更灵活，和 Composition API 一致</li>
            <li>解构 state/getter 用 <strong>storeToRefs</strong>，actions 直接解构</li>
            <li>批量改状态用 <strong>$patch</strong>，重置用 <strong>$reset</strong></li>
            <li>配合 <strong>pinia-plugin-persistedstate</strong> 实现自动持久化，登录态/购物车必备</li>
            <li>多 store 按业务拆分并互相引用，保持模块化</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/05-router" class="btn btn-secondary" style="margin-right:12px;">← Vue Router</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/07-typescript" class="btn btn-primary">下一模块：TS 融合 →</router-link>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ========== 整体布局 ========== */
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

/* 隐藏 TOC 时的按钮位置 */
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

/* ========== 响应式：窄屏隐藏 TOC ========== */
@media (max-width: 900px) {
  .comp-layout {
    flex-direction: column;
  }
  .toc-sidebar {
    position: static;
    width: 100%;
    min-width: unset;
    height: auto;
    max-height: 35vh;
    border-right: none;
    border-bottom: 1px solid var(--color-border, #e5e7eb);
  }
  .toc-toggle-btn {
    display: none;
  }
  .toc-hidden .toc-sidebar {
    display: block;
  }
  .comp-content {
    padding: 20px 16px;
  }
}

/* ========== 内容原有样式 ========== */
.store-box {
  flex: 1;
  min-width: 200px;
  padding: 16px;
  border: 1px dashed var(--color-primary);
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.03);
  text-align: center;
}
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; line-height: 1.6; }
</style>
