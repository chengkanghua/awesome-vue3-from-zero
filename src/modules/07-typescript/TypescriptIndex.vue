<script setup lang="ts">
/**
 * ============================================
 *  模块七：TypeScript 与 Vue3 融合（2~3天）
 * ============================================
 * 学习目标：
 * - .vue 文件中的类型标注（Props / Emits）
 * - ref / reactive 泛型与类型推导
 * - 获取组件实例类型（defineExpose）
 * - Pinia / 路由 的类型扩展
 * - declare module 全局类型扩展
 */

import { ref, onMounted, onBeforeUnmount } from 'vue'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'ts-props', label: '1. 组件类型标注' },
  { id: 'ts-ref', label: '2. ref 泛型' },
  { id: 'ts-instance', label: '3. 组件实例类型' },
  { id: 'ts-pinia', label: '4. Pinia 类型' },
  { id: 'ts-route', label: '5. 路由类型' },
  { id: 'ts-global', label: '6. 全局类型扩展' },
  { id: 'ts-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('ts-props')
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
      <div class="toc-title">📑 TS 融合目录</div>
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
      <h1>🔷 模块七：TypeScript 与 Vue3 融合</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        深入理解 TypeScript 在 Vue3 项目中的用法，让代码更健壮、更可维护。
        Vue3 对 TS 支持是"一等公民"——从 Props 到 Store 再到路由，处处有完整类型推导。
      </p>

      <!-- ==================== 1. 组件类型标注 ==================== -->
      <section id="ts-props">
        <div class="section-title"><h2>1. 组件类型标注</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">1.1 Vue3 纯 TS Props 写法：抛弃 options 校验</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Vue3 推荐用<strong>泛型语法</strong>声明 Props——类型即约束，无需运行时 options 校验对象，
            既能获得编译期类型检查，又更简洁。
          </p>
          <pre v-code><code>// ✅ 纯 TS 写法：类型即约束，编译期生效
interface Props {
  title: string
  size?: 'small' | 'large'
}
const props = defineProps&lt;Props&gt;()

// ❌ 旧 options 校验（运行时校验，且类型弱）
const props = defineProps({
  title: { type: String, required: true },
  size: { type: String, default: 'small' }
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 复杂对象 / 枚举 / 联合类型 props 约束</h3>
          <pre v-code><code>// 枚举
enum Status { Pending = 'pending', Done = 'done' }

// 联合类型 + 复杂对象 + 数组
interface User {
  id: number
  name: string
  role: 'admin' | 'editor' | 'guest'
}
interface Props {
  status: Status                       // 枚举
  user: User                           // 复杂对象
  tags: string[]                       // 数组
  layout: 'grid' | 'list'              // 联合类型
}
const props = defineProps&lt;Props&gt;()
// props.user.name 自动推导为 string，props.status 受枚举约束</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 defineEmits 事件名 + 参数完整 TS 约束</h3>
          <pre v-code><code>// 事件名 + 载荷元组，参数类型严格约束
const emit = defineEmits&lt;{
  change: [value: string]                          // 一个参数
  submit: [data: { name: string; age: number }]   // 对象参数
  close: []                                        // 无参数
}&gt;()

emit('change', 'hello')   // ✅
emit('change', 123)       // ❌ 类型错误！
emit('unknown')           // ❌ 未定义的事件！</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.4 withDefaults 精准默认值推导</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>withDefaults</code> 给可选 prop 设默认值，且<strong>推导出的类型精准</strong>——
            设了默认值的字段变为"必填可用的具体值类型"，引用类型必须用工厂函数。
          </p>
          <pre v-code><code>const props = withDefaults(defineProps&lt;Props&gt;(), {
  size: 'small',                 // 基本类型直接给
  tags: () =&gt; [],                 // 引用类型用工厂函数
  user: () =&gt; ({ id: 0, name: '', role: 'guest' })
})
// props.size 推导为 'small'（已确定值），无需再判空</code></pre>
        </div>
      </section>

      <!-- ==================== 2. ref 泛型 ==================== -->
      <section id="ts-ref" style="margin-top: 40px;">
        <div class="section-title"><h2>2. ref 泛型</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">2.1 基础类型自动推导 vs 复杂类型手动泛型</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            给定初始值时 TS <strong>自动推导</strong>（推荐）；初始值无法推导（如空值、复杂结构）时，用
            <code>ref&lt;T&gt;()</code> <strong>手动指定泛型</strong>。
          </p>
          <pre v-code><code>import { ref } from 'vue'

// 自动推导（TS 足够聪明，推荐）
const autoStr = ref('world')     // Ref&lt;string&gt;
const autoNum = ref(42)          // Ref&lt;number&gt;
const autoArr = ref([1, 2, 3])   // Ref&lt;number[]&gt;

// 复杂类型手动标注
interface Todo { id: number; text: string; done: boolean }
const todo = ref&lt;Todo&gt;({ id: 1, text: '学 TS', done: false })</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 ref 数组 / 对象 / 空初始值泛型写法</h3>
          <pre v-code><code>// 数组泛型
const list = ref&lt;string[]&gt;([])            // 空数组也要标类型
const users = ref&lt;User[]&gt;([])

// 对象泛型
const config = ref&lt;{ timeout: number; retry: boolean }&gt;({
  timeout: 3000, retry: true
})

// 空初始值（必须先标注，否则推导为 Ref&lt;null&gt;）
const data = ref&lt;Todo | null&gt;(null)       // 可能异步获取
const id = ref&lt;number&gt;()                   // 不带初始值，必须标 number</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 reactive 复杂对象类型约束 &amp; 默认值类型匹配</h3>
          <pre v-code><code>import { reactive } from 'vue'

// reactive 自动深层推导
const user = reactive({
  name: '张三',                 // string
  age: 30,                      // number
  address: { city: '北京' }     // 嵌套也推导
})

// 显式约束（避免初值推导不符预期）
interface AppConfig {
  theme: 'dark' | 'light'
  pageSize: number
}
const config = reactive&lt;AppConfig&gt;({
  theme: 'dark',
  pageSize: 20
})</code></pre>
        </div>
      </section>

      <!-- ==================== 3. 组件实例类型 ==================== -->
      <section id="ts-instance" style="margin-top: 40px;">
        <div class="section-title"><h2>3. 组件实例类型</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">3.1 模板 ref 组件实例精准类型</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            给子组件加 <code>ref</code>，类型用 <code>InstanceType&lt;typeof ChildComp&gt;</code>，
            TS 能<strong>精准识别实例上的属性与方法</strong>并自动提示。
          </p>
          <pre v-code><code>import MyModal from './MyModal.vue'
import type { Ref } from 'vue'

// 组件实例的精准类型
const modalRef = ref&lt;InstanceType&lt;typeof MyModal&gt; | null&gt;(null)
// modalRef.value?.open() —— 有类型提示与检查</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 子组件 defineExpose 的 TS 类型识别</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;script setup&gt;</code> 默认封闭，必须 <code>defineExpose</code> 暴露；
            暴露的内容会<strong>自动成为实例类型的可见成员</strong>，父组件调用时类型安全。
          </p>
          <pre v-code><code>// MyModal.vue（子组件）
const visible = ref(false)
function open() { visible.value = true }
function close() { visible.value = false }
// 只暴露 open / close，父组件只能访问这两个
defineExpose({ open, close })</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 父组件调用子组件方法类型安全</h3>
          <pre v-code><code>// 父组件中调用 —— 参数/返回值都有类型检查
modalRef.value?.open()             // ✅ 类型正确
modalRef.value?.open(123)          // ❌ 参数类型错误
modalRef.value?.unknownMethod()    // ❌ 未暴露的方法不存在</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 类型安全贯穿：若子组件改了 <code>open</code> 的签名，父组件调用处会立刻报错，重构无忧。
          </p>
        </div>
      </section>

      <!-- ==================== 4. Pinia 类型 ==================== -->
      <section id="ts-pinia" style="margin-top: 40px;">
        <div class="section-title"><h2>4. Pinia 类型</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">4.1 SetupStore 天然完美 TS 推导、零冗余类型</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Setup Store 用 <code>ref/computed</code> 定义，TS <strong>自动推导</strong>所有类型，
            不需要任何额外标注（对比 Vuex 要写一堆类型声明）。
          </p>
          <pre v-code><code>export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)                          // 推导 number
  const doubleCount = computed(() =&gt; count.value * 2)  // 推导 number
  function increment() { count.value++ }        // 推导 () =&gt; void
  return { count, doubleCount, increment }
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 state / getters / actions 全自动类型提示</h3>
          <pre v-code><code>const counterStore = useCounterStore()
counterStore.count          // number（state）
counterStore.doubleCount    // number（getter）
counterStore.increment()    // () =&gt; void（action）
// storeToRefs 解构也保持类型
const { count, doubleCount } = storeToRefs(counterStore)</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 跨模块调用类型联动 &amp; 全局状态类型统一</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            一个 store 内调用另一个 store，<strong>类型全自动联动</strong>——A store 的返回类型变化会
            立刻反映到 B store 的调用处，全局状态类型始终统一。
          </p>
          <pre v-code><code>// cart.ts 内调用 user store
import { useUserStore } from './user'
export const useCartStore = defineStore('cart', () =&gt; {
  function checkout() {
    const user = useUserStore()
    user.token            // string | ''，类型自动联动
    return order(items.value, user.token)
  }
})</code></pre>
        </div>
      </section>

      <!-- ==================== 5. 路由类型 ==================== -->
      <section id="ts-route" style="margin-top: 40px;">
        <div class="section-title"><h2>5. 路由类型</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">5.1 扩展 RouteMeta 全局类型、自定义 meta 字段校验</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            通过 <code>declare module 'vue-router'</code> 扩展 <code>RouteMeta</code> 接口，
            路由配置里的 <code>meta</code> 字段就获得<strong>全局类型提示与校验</strong>。
          </p>
          <pre v-code><code>// src/env.d.ts 或 types 目录
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string          // 页面标题
    requiresAuth?: boolean  // 是否需要登录
    permission?: string     // 权限标识
  }
}

// 路由配置中 meta 自动有类型提示与校验
{
  path: '/admin',
  meta: {
    title: '管理后台',     // ✅ 提示
    requiresAuth: true,    // ✅ 提示
    permission: 'admin'
  }
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.2 路由参数 params / query 类型约束</h3>
          <pre v-code><code>// params 默认类型是 Record&lt;string, string | string[]&gt;
const route = useRoute()
const id = route.params.id as string        // 断言为具体类型

// 更严谨：为路由表声明参数类型（Vue Router 4 支持 typed routes）
// router/index.ts 中用 Generic 约束后，useRoute 可拿到更精确类型
const route = useRoute()
const q = route.query.page as string | undefined</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.3 useRoute / useRouter 完整 TS 类型支持</h3>
          <pre v-code><code>import { useRoute, useRouter } from 'vue-router'

const route = useRoute()      // RouteLocationNormalizedLoaded
const router = useRouter()    // Router（push/replace 等都有类型）

// 命名路由跳转，name/path 类型受路由表约束
router.push({ name: 'user', params: { id: '1' } })
// 守卫中 to/from 也是完整类型
router.beforeEach((to, from) =&gt; {
  if (to.meta.requiresAuth) { /* ... */ }
  return true
})</code></pre>
        </div>
      </section>

      <!-- ==================== 6. 全局类型扩展 ==================== -->
      <section id="ts-global" style="margin-top: 40px;">
        <div class="section-title"><h2>6. 全局类型扩展</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">6.1 全局 .d.ts 文件编写规范</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            所有全局类型声明放在 <code>src/*.d.ts</code>（如 <code>env.d.ts</code>），
            用 <code>declare</code> + <code>declare global</code> / <code>declare module</code> 做
            <strong>声明合并</strong>，无需 import 即可全项目生效。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.2 扩展 Window 全局变量 &amp; Vite 环境变量</h3>
          <pre v-code><code>// src/env.d.ts
/// &lt;reference types="vite/client" /&gt;

// 1) Vite 环境变量（import.meta.env）
interface ImportMetaEnv {
  readonly VITE_API_BASE: string
  readonly VITE_APP_TITLE: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 2) 扩展 Window 全局变量
declare global {
  interface Window {
    __APP_VERSION__: string
  }
}
// 使用：window.__APP_VERSION__ 有提示</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.3 第三方模块缺失类型自定义声明</h3>
          <pre v-code><code>// 某库没有 TS 类型时，自定义声明（避免 any 满天飞）
declare module 'legacy-lib' {
  export function oldMethod(options: Record&lt;string, unknown&gt;): void
  const defaultExport: { run: () =&gt; void }
  export default defaultExport
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.4 全局组件类型自动注册 &amp; 全局方法类型扩展</h3>
          <pre v-code><code>// 让模板里直接使用的全局组件有类型提示
declare module 'vue' {
  interface GlobalComponents {
    BaseButton: typeof import('./components/BaseButton.vue')['default']
    BaseModal: typeof import('./components/BaseModal.vue')['default']
  }
}

// 让 app.config.globalProperties 上的全局方法有类型
declare module 'vue' {
  interface ComponentCustomProperties {
    $formatDate: (d: Date) =&gt; string
    $loading: (show: boolean) =&gt; void
  }
}
// 组件内：this.$formatDate(new Date()) 有提示（Options）/ 配合 getCurrentInstance</code></pre>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="ts-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li><strong>不要过度标注</strong>，善用 TS 的自动推导</li>
            <li>defineProps 用泛型语法，比运行时校验更简洁</li>
            <li>复杂类型定义放 <code>types/</code> 目录统一管理</li>
            <li>Setup Store 让 Pinia 类型"零冗余"，放心用</li>
            <li>扩展 RouteMeta / Window / 全局组件都在 <code>*.d.ts</code> 用声明合并</li>
            <li><strong>any 是"逃生舱"</strong>，只在不得已时使用</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/06-pinia" class="btn btn-secondary" style="margin-right:12px;">← Pinia</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/08-advanced" class="btn btn-primary">下一模块：进阶生态 →</router-link>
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
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; line-height: 1.7; }
</style>
