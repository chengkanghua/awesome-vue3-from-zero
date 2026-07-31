<script setup lang="ts">
/**
 * ============================================
 *  模块四：组合式 API & 逻辑复用（2~3天）
 * ============================================
 * 学习目标：
 * - 组合式函数（Composables）设计思想与实践
 * - 模板引用（Template Refs）获取 DOM/组件实例
 * - 响应式工具函数（toRef / toRefs / unref / isRef 等）
 * - 实战封装：防抖节流、定时器、鼠标追踪、请求封装
 */

import { ref, onMounted, onBeforeUnmount } from 'vue'
import ComposableDemos from './ComposableDemos.vue'
import TemplateRefsDemo from './TemplateRefsDemo.vue'
import UtilityDemo from './UtilityDemo.vue'
import DebounceThrottleDemo from './DebounceThrottleDemo.vue'
import TimerDemo from './TimerDemo.vue'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'comp-composables', label: '1. 组合式函数 Composables' },
  { id: 'comp-refs', label: '2. 模板引用 Template Refs' },
  { id: 'comp-utilities', label: '3. 响应式工具函数' },
  { id: 'comp-practice', label: '4. 实战封装' },
  { id: 'comp-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('comp-composables')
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
      <div class="toc-title">📑 组合式API 目录</div>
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
      <h1>🪝 模块四：组合式 API &amp; 逻辑复用</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px; line-height: 1.8;">
        Composition API 是 Vue3 的精髓。通过组合式函数（Composables），你可以像搭积木一样
        把<strong>有状态的逻辑</strong>抽离、复用、组合，彻底告别选项式 API 的"逻辑碎片化"问题。
      </p>

      <!-- ==================== 1. 组合式函数 Composables ==================== -->
      <section id="comp-composables">
        <div class="section-title"><h2>1. 组合式函数 Composables</h2></div>

        <!-- 1.1 设计思想 -->
        <div class="card">
          <h3 style="margin-top:0;">1.1 设计思想：逻辑分离、关注点分离、复用</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            组合式函数（Composable）是一种<strong>利用 Vue 组合式 API 来封装和复用有状态逻辑</strong>的函数。
            三大设计目标：
          </p>
          <ul style="color:var(--color-text-dim); line-height:2; padding-left:20px; margin-top:8px;">
            <li><strong>逻辑分离（Separation）</strong>：把一类功能（搜索、分页、鼠标追踪…）抽离成独立函数</li>
            <li><strong>关注点分离（Cohesion）</strong>：相关的状态、方法、副作用聚合在一起，而不是散落</li>
            <li><strong>复用（Reuse）</strong>：一个 composable 可在任意组件中 import 复用，无需继承或 Mixin</li>
          </ul>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 本质：把"可复用的状态逻辑"变成<strong>普通函数</strong>，组件只是它的调用方。
          </p>
        </div>

        <!-- 1.2 选项式 API 弊端 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 选项式 API 弊端：逻辑分散、难以复用、难以维护</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            选项式 API 按<strong>选项类型</strong>（data / methods / computed / watch）组织代码。
            当一个组件有多个功能时，<strong>同一个功能的代码被拆散到不同选项中</strong>，阅读时需要"跳来跳去"。
          </p>
          <pre v-code><code>// ❌ 选项式 API：count 相关的逻辑散落在 data、methods、computed 三处
export default {
  data() {
    return { count: 0, name: '' }   // ← count 定义在这里
  },
  methods: {
    increment() { this.count++ },    // ← count 的修改在这里
    decrement() { this.count-- }
  },
  computed: {
    isEven() { return this.count % 2 === 0 }  // ← count 的派生在这里
  }
}

// ✅ 组合式 API：count 的全部逻辑聚合在一个 composable 里
// 组件里只需一句：const { count, isEven, increment, decrement } = useCounter()</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            ⚠️ 功能越多，选项式 API 的"碎片化"问题越严重；且 <strong>Mixin 复用</strong>存在命名冲突、来源不透明、
            类型推导差等问题，组合式函数是官方推荐的现代替代方案。
          </p>
        </div>

        <!-- 1.3 命名规范 & 目录规范 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 useXxx 命名规范 &amp; 企业级目录规范</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">规范</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">命名</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>useXxx</code> 驼峰命名，统一 <code>use</code> 前缀（一眼识别是 composable）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">目录</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">放在 <code>composables/</code> 目录，<strong>一个文件只导出一个主函数</strong></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">扩展名</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">纯逻辑用 <code>.ts</code>（无模板）；含 UI 才用 <code>.vue</code></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">分组</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">大型项目按领域分子目录：<code>composables/user/</code>、<code>composables/order/</code></td>
              </tr>
            </tbody>
          </table>
          <pre v-code><code>// 推荐目录结构
src/
├── composables/
│   ├── useCounter.ts        // 通用
│   ├── useMouse.ts
│   ├── useFetch.ts
│   └── user/
│       ├── useUserProfile.ts  // 按领域分组
│       └── useUserPermission.ts</code></pre>
        </div>

        <!-- 1.4 返回响应式数据 + 解构 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.4 返回响应式数据 &amp; 解构不丢失响应式方案</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            composable 内部用 <code>ref</code> / <code>reactive</code> 创建响应式数据，通过 <code>return</code> 暴露给组件。
            关键问题：<strong>直接解构会丢失响应性</strong>，必须用 <code>toRefs</code> 解决。
          </p>
          <pre v-code><code>// ❌ 错误：reactive 直接解构，foo/bar 变成普通值，不再响应式
const state = reactive({ foo: 1, bar: 2 })
const { foo, bar } = state      // foo/bar 失去响应性！

// ✅ 正确：用 toRefs 把每个属性转成 ref，解构后仍响应式
import { reactive, toRefs } from 'vue'
const state = reactive({ foo: 1, bar: 2 })
const { foo, bar } = toRefs(state)   // foo/bar 仍是 ref，.value 同步

// ✅ 最佳实践：composable 内部返回时就用 toRefs
export function useUser() {
  const state = reactive({ name: '', age: 0 })
  return { ...toRefs(state) }   // 组件里解构出来仍是响应式的
}</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 如果只返回单个 <code>ref</code>（如 <code>const count = ref(0); return { count }</code>），
            直接解构没问题（ref 本身就是一个对象引用）；只有当源对象是 <code>reactive</code> 时才需要 <code>toRefs</code>。
          </p>
        </div>

        <!-- 1.5 传参 + TS 类型约束 + 默认值 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.5 组合式函数传参、TS 类型约束、参数默认值</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            企业级 composable 必须<strong>类型安全、零 any</strong>。用泛型约束参数、设置默认值、支持 ref 和普通值两种传参。
          </p>
          <pre v-code><code>import { ref, type MaybeRefOrGetter, toValue } from 'vue'

export function useFetch&lt;T&gt;(
  // ① 泛型 T：返回数据类型由调用方指定
  url: MaybeRefOrGetter&lt;string&gt;,   // ② 支持 ref / getter / 普通值三种传参
  options?: {
    immediate?: boolean            // ③ 可选参数
    timeout?: number
  }
) {
  const data = ref&lt;T | null&gt;(null)
  const loading = ref(false)

  async function execute() {
    // ④ toValue 把 ref/getter/普通值统一取出
    const resolvedUrl = toValue(url)
    const res = await fetch(resolvedUrl)
    data.value = await res.json() as T
  }

  if (options?.immediate !== false) execute()
  return { data, loading, execute }
}

// 调用：TS 自动推导 data 类型为 Ref&lt;Todo | null&gt;
const { data } = useFetch&lt;Todo&gt;('/api/todo', { immediate: true })</code></pre>
          <table style="width:100%; font-size:14px; border-collapse:collapse; margin-top:12px;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">技巧</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">作用</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">泛型 <code>&lt;T&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">让返回数据有类型，调用方显式指定</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">参数默认值</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>function useX(a = 1, b = 'x')</code> 提供兜底</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>MaybeRefOrGetter</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">参数既可传 ref 也可传普通值，配合 <code>toValue</code> 取值</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 1.6 内部生命周期执行机制 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.6 组合式函数内部生命周期执行机制</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            composable 内部可以直接调用 <code>onMounted</code>、<code>onUnmounted</code> 等生命周期钩子。
            它们<strong>会和调用它的组件绑定到同一个组件实例</strong>——因为 composable 必须在组件 <code>setup()</code>
            （或 <code>&lt;script setup&gt;</code>）中<strong>同步调用</strong>。
          </p>
          <pre v-code><code>// composables/useMouse.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0), y = ref(0)

  function update(e: MouseEvent) {
    x.value = e.pageX
    y.value = e.pageY
  }

  onMounted(() => {
    // 钩子注册到"调用 useMouse 的那个组件"上
    window.addEventListener('mousemove', update)
  })

  onUnmounted(() => {
    // 组件销毁时自动执行 → 防止内存泄漏
    window.removeEventListener('mousemove', update)
  })

  return { x, y }
}

// 组件中使用：useMouse 里的 onMounted/onUnmounted 绑定到本组件
const { x, y } = useMouse()</code></pre>
          <table style="width:100%; font-size:14px; border-collapse:collapse; margin-top:12px;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">规则</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">必须同步调用</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">不能在 <code>await</code> / <code>setTimeout</code> / 条件分支里调用，否则丢失组件上下文</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">钩子归属</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">钩子绑定到"<strong>调用 composable 的组件</strong>"，不是 composable 自己</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">清理时机</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">组件卸载时 <code>onUnmounted</code> 自动触发，无需手动调</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">闭包隔离</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">每调一次 <code>useXxx()</code> 创建独立闭包，多实例状态互不干扰</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 1.7 四种 Composable 交互演示 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.7 四种 Composable 交互演示</h3>
          <ComposableDemos />
        </div>

        <!-- 1.8 标准 Composable 模板 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.8 标准 Composable 模板</h3>
          <pre v-code><code>// composables/useCounter.ts
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0) {
  // ① 响应式状态
  const count = ref(initialValue)

  // ② 计算属性
  const isEven = computed(() => count.value % 2 === 0)

  // ③ 修改方法
  function increment() { count.value++ }
  function decrement() { count.value-- }

  // ④ 返回需要暴露的内容
  return { count, isEven, increment, decrement }
}</code></pre>
        </div>
      </section>

      <!-- ==================== 2. 模板引用 Template Refs ==================== -->
      <section id="comp-refs" style="margin-top: 40px;">
        <div class="section-title"><h2>2. 模板引用（Template Refs）</h2></div>

        <!-- 2.1 单个 DOM ref + TS 类型注解 -->
        <div class="card">
          <h3 style="margin-top:0;">2.1 单个 DOM ref 绑定 + TS DOM 类型注解</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            声明一个与模板 <code>ref="xxx"</code> 同名的 ref 变量，Vue 会自动把对应 DOM 元素赋给它。
            <strong>TS 类型注解</strong>必须写具体 DOM 类型（如 <code>HTMLInputElement</code>），否则无法获得正确的属性提示。
          </p>
          <pre v-code><code>import { ref, onMounted } from 'vue'

// 类型注解指明这是 input 元素 → 才能获得 .value/.focus() 等提示
const inputRef = ref&lt;HTMLInputElement | null&gt;(null)

onMounted(() =&gt; {
  inputRef.value?.focus()  // 自动聚焦输入框
})

// 模板：ref 的值必须和变量名完全一致
// &lt;input ref="inputRef" /&gt;</code></pre>
        </div>

        <!-- 2.2 组件 ref 获取实例 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 组件 ref 获取组件实例 &amp; 调用内部方法</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            给<strong>子组件</strong>加 <code>ref</code> 可获取其实例。但 <code>&lt;script setup&gt;</code> 的组件
            默认是<strong>封闭的</strong>——必须用 <code>defineExpose</code> 显式暴露属性/方法才能从外部访问。
          </p>
          <pre v-code><code>// 父组件
const childRef = ref&lt;InstanceType&lt;typeof ChildComp&gt; | null&gt;(null)
childRef.value?.doSomething()   // 调用子组件暴露的方法

// &lt;ChildComp ref="childRef" /&gt;

// ---- 子组件 ChildComp.vue ----
const count = ref(0)
function doSomething() { count.value++ }
// 必须显式暴露，父组件才能访问
defineExpose({ count, doSomething })</code></pre>
        </div>

        <!-- 2.3 onMounted 之后才能获取 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 DOM ref 必须在 onMounted 之后获取</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            模板 ref 的值是在<strong>组件渲染（挂载）完成后</strong>才被赋值的。
            <strong>setup 阶段 ref.value 是 null</strong>，只有 <code>onMounted</code> 钩子里（或之后）才能安全访问。
          </p>
          <pre v-code><code>const el = ref&lt;HTMLElement | null&gt;(null)

// ❌ 错误：setup 同步阶段，DOM 还没渲染，el.value 是 null
console.log(el.value)  // null

// ✅ 正确：onMounted 后 DOM 已就绪
onMounted(() =&gt; {
  el.value?.classList.add('active')  // 安全操作
})</code></pre>
        </div>

        <!-- 2.4 v-for 批量 ref -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.4 v-for 批量 ref 获取数组 DOM 列表</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            在 <code>v-for</code> 中给每个元素绑定同一个 ref 变量，Vue 会把它收集成一个<strong>数组</strong>。
            注意：数组顺序不保证和源数据顺序一致，操作前要先确保已挂载。
          </p>
          <pre v-code><code>const listRef = ref&lt;(HTMLElement | null)[]&gt;([])

// 模板：每个 li 的 ref 都指向同一个变量 listRef
// &lt;li v-for="(item, i) in items" :key="item.id" :ref="el =&gt; { if (el) listRef[i] = el }"&gt;

onMounted(() =&gt; {
  listRef.value.forEach(el =&gt; el?.scrollIntoView())
})</code></pre>
        </div>

        <!-- 2.5 ref 绑定原生 DOM + 避免冲突 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.5 ref 响应式绑定原生 DOM &amp; 避免原生 JS 操作冲突</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>ref</code> 是<strong>响应式的</strong>——Vue 在渲染后自动赋值，避免了手动 <code>document.querySelector</code> 的混乱。
            但要遵守一条铁律：<strong>不要让原生 JS 直接修改 ref 绑定的 DOM</strong>（如 <code>el.innerHTML = ...</code>），
            否则 Vue 的虚拟 DOM 会和真实 DOM 不同步，导致渲染错乱。
          </p>
          <table style="width:100%; font-size:14px; border-collapse:collapse; margin-top:12px;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">做法</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">评价</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">ref 读取 DOM + 只读操作（focus/scroll）</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">✅ 推荐：用 ref 操作 DOM 行为</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">用响应式数据驱动 DOM 内容/样式</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">✅ 推荐：状态 → 模板，由 Vue 渲染</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">原生 JS 直接改 ref DOM 的 innerHTML/text</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">❌ 禁止：破坏 Vue 的 DOM 同步</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">document.querySelector 到处找元素</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">❌ 禁止：脱离响应式，难维护</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 经验法则：<strong>能用响应式数据驱动的，绝不用 ref 直接操作 DOM</strong>；只有 Vue 做不到的（焦点、滚动、媒体播放等）才用 ref。
          </p>
        </div>

        <div style="margin-top:16px;">
          <TemplateRefsDemo />
        </div>
      </section>

      <!-- ==================== 3. 响应式工具函数 ==================== -->
      <section id="comp-utilities" style="margin-top: 40px;">
        <div class="section-title"><h2>3. 响应式工具函数</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">核心工具速查</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">函数</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">作用</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">典型场景</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>isRef(val)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">判断是否为 ref 对象</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">composable 接收参数时判断类型</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>unref(val)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">自动解包 ref：isRef ? val.value : val</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">统一取值，不用关心是不是 ref</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>toRef(obj, key)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">将 reactive 对象单个属性转为 ref</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">提取单个属性保持响应性</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>toRefs(obj)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">将 reactive 对象所有属性转为 ref</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">★ composable 返回值的标准写法</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>isReactive(obj)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">判断是否为 reactive 对象</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">调试、防御性编程</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>isProxy(obj)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">判断是否为 reactive/readonly 代理</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">调试</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 3.1 isRef -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.1 isRef —— 判断是否为 ref 对象</h3>
          <pre v-code><code>import { ref, isRef } from 'vue'

const a = ref(1)
const b = 2

isRef(a)   // true
isRef(b)   // false

// 典型场景：composable 参数既可能是 ref 也可能是普通值
function useX(val: Ref&lt;number&gt; | number) {
  const v = isRef(val) ? val.value : val
}</code></pre>
        </div>

        <!-- 3.2 unref -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 unref —— 自动解包 ref（语法糖）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>unref(val)</code> 等价于 <code>isRef(val) ? val.value : val</code>。
            当你不确定一个值是不是 ref 时，用 <code>unref</code> 统一取"里面的值"，代码更简洁。
          </p>
          <pre v-code><code>import { ref, unref } from 'vue'

const r = ref(10)
const n = 20

unref(r)   // 10  ← 自动 .value
unref(n)   // 20  ← 本来就不是 ref，直接返回

// 等价于：val ? val.value : val  的简写</code></pre>
        </div>

        <!-- 3.3 toRef -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 toRef —— 单个属性创建 ref，保留关联响应式</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>toRef(obj, 'key')</code> 基于 reactive 对象的<strong>某个属性</strong>创建一个 ref，
            并且<strong>与源对象保持关联</strong>——改 ref 会同步源对象，改源对象也会同步 ref。
          </p>
          <pre v-code><code>import { reactive, toRef } from 'vue'

const state = reactive({ name: 'Vue', age: 3 })

// 只把 name 抽成 ref，但和 state 关联
const nameRef = toRef(state, 'name')

nameRef.value = 'Vue3'   // state.name 同步变成 'Vue3'
state.name = 'Vue4'      // nameRef.value 同步变成 'Vue4'</code></pre>
        </div>

        <!-- 3.4 toRefs -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.4 toRefs —— 批量解构，解决响应性丢失</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>toRefs(obj)</code> 把 reactive 对象的<strong>每个属性</strong>都转成 ref，返回一个普通对象。
            这样<strong>解构后依然是响应式的</strong>，避免第 1.4 节讲的"直接解构丢失响应式"问题。
          </p>
          <pre v-code><code>import { reactive, toRefs } from 'vue'

const state = reactive({ x: 0, y: 0 })

// ❌ 直接解构：x/y 变成普通值，失去响应式
const { x, y } = state

// ✅ toRefs 解构：x/y 仍是 ref，保持响应式
const { x, y } = toRefs(state)
x.value   // 响应式
y.value   // 响应式</code></pre>
        </div>

        <!-- 3.5 其他工具 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.5 其他常用工具：isReactive / isReadonly / isProxy</h3>
          <pre v-code><code>import { reactive, readonly, isReactive, isReadonly, isProxy } from 'vue'

const r = reactive({ a: 1 })
const ro = readonly(r)

isReactive(r)    // true
isReactive(ro)   // false
isReadonly(ro)   // true
isProxy(r)       // true  ← reactive 和 readonly 都是 Proxy
isProxy({})      // false ← 普通对象不是</code></pre>
        </div>

        <!-- 3.6 标准返回写法 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.6 组合式函数标准返回写法：toRefs 解构导出</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            当 composable 内部用 <code>reactive</code> 管理多个状态时，返回前用 <code>toRefs</code> 解构，
            保证组件那边即使解构也保持响应式——这是<strong>企业级标准写法</strong>。
          </p>
          <pre v-code><code>export function useUser() {
  const state = reactive({
    name: '',
    age: 0,
    loading: false,
  })

  // ✅ 标准写法：toRefs 解构后返回
  // 组件里：const { name, age, loading } = useUser()
  //         name/age/loading 都是 ref，保持响应式
  return { ...toRefs(state) }
}</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 如果只返回一个 <code>ref</code> 或 <code>reactive</code>（如 <code>return { data }</code>），
            直接返回即可；只有当源对象是 <code>reactive</code> 且要拆成多个属性时才需要 <code>toRefs</code>。
          </p>
        </div>

        <div style="margin-top:16px;">
          <UtilityDemo />
        </div>
      </section>

      <!-- ==================== 4. 实战封装 ==================== -->
      <section id="comp-practice" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 实战封装</h2></div>

        <!-- 4.1 useMouse -->
        <div class="card">
          <h3 style="margin-top:0;">4.1 useMouse —— 获取鼠标坐标、窗口监听、自动移除</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            监听 <code>mousemove</code> 实时获取坐标。<strong>关键点</strong>：在 <code>onMounted</code> 注册、<code>onUnmounted</code> 移除——
            否则组件销毁后事件还在，造成<strong>内存泄漏</strong>。
          </p>
          <pre v-code><code>import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(e: MouseEvent) {
    x.value = e.pageX
    y.value = e.pageY
  }

  onMounted(() =&gt; window.addEventListener('mousemove', update))
  onUnmounted(() =&gt; window.removeEventListener('mousemove', update))

  return { x, y }
}</code></pre>
        </div>

        <!-- 4.2 useFetch -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 useFetch —— 封装请求、自动 loading / 错误捕获 / 取消</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            统一的异步请求封装：<strong>三态</strong>（data/loading/error）、<strong>类型安全</strong>（泛型 T）、
            <strong>自动错误捕获</strong>、<strong>取消请求</strong>（AbortController，防止竞态）。
          </p>
          <pre v-code><code>export function useFetch&lt;T&gt;(url: MaybeRefOrGetter&lt;string&gt;) {
  const data = ref&lt;T | null&gt;(null)
  const loading = ref(false)
  const error = ref&lt;string | null&gt;(null)
  let controller: AbortController | null = null

  async function execute() {
    loading.value = true
    controller?.abort()                 // 取消上一次未完成的请求
    controller = new AbortController()
    try {
      const res = await fetch(toValue(url), { signal: controller.signal })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      data.value = (await res.json()) as T
    } catch (e) {
      if ((e as Error).name === 'AbortError') return  // 取消不算错误
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  const cancel = () =&gt; controller?.abort()   // 主动取消
  execute()
  return { data, loading, error, execute, cancel }
}</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 生产环境通常换用 <code>axios</code>：把 <code>fetch</code> 换成 <code>axios.get(url, { signal })</code> 即可，
            取消机制完全一致（axios 支持 <code>AbortController</code>）。本项目 demo 用 fetch 免去额外依赖。
          </p>
        </div>

        <!-- 4.3 useLocalStorage -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 useLocalStorage —— TS 类型安全、过期时间、自动序列化</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            泛型 <code>T</code> 保证读写类型一致；<code>watch</code> 深度监听<strong>自动序列化</strong>写入；
            第三个参数 <code>ttl</code> 支持<strong>过期时间</strong>，过期自动失效。
          </p>
          <pre v-code><code>interface StoragePayload&lt;T&gt; { value: T; expireAt?: number }

export function useLocalStorage&lt;T&gt;(key: string, defaultValue: T, ttl?: number): Ref&lt;T&gt; {
  function read(): T {
    const raw = localStorage.getItem(key)
    if (!raw) return defaultValue
    const parsed = JSON.parse(raw) as StoragePayload&lt;T&gt;
    if (parsed.expireAt &amp;&amp; Date.now() &gt; parsed.expireAt) {
      localStorage.removeItem(key)
      return defaultValue           // 已过期 → 返回默认值
    }
    return parsed.value
  }

  const data = ref&lt;T&gt;(read()) as Ref&lt;T&gt;
  watch(data, (v) =&gt; {
    const payload: StoragePayload&lt;T&gt; = { value: v, expireAt: ttl ? Date.now() + ttl : undefined }
    localStorage.setItem(key, JSON.stringify(payload))
  }, { deep: true })

  return data   // 类型 Ref&lt;T&gt;，.value 读写都有提示
}

// 使用：5 分钟过期的用户 token
const token = useLocalStorage&lt;string&gt;('token', '', 1000 * 60 * 5)</code></pre>
        </div>

        <!-- 4.4 防抖 & 节流 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.4 useDebounce（防抖）+ useThrottle（节流）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8; margin-bottom:12px;">
            <strong>防抖</strong>：连续触发只执行最后一次（搜索框输入）。
            <strong>节流</strong>：固定间隔最多执行一次（滚动事件、按钮防连点）。
            两者都用 <code>onUnmounted</code> 清理定时器，泛型约束函数签名、零 any。
          </p>
          <pre v-code><code>// 防抖：停止触发 delay ms 后才执行
export function useDebounce&lt;T extends (...a: any[]) =&gt; any&gt;(fn: T, delay = 300) {
  let timer: ReturnType&lt;typeof setTimeout&gt; | null = null
  function run(...args: Parameters&lt;T&gt;) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() =&gt; fn(...args), delay)
  }
  onUnmounted(() =&gt; timer &amp;&amp; clearTimeout(timer))
  return { run }
}

// 节流：每 interval ms 最多执行一次
export function useThrottle&lt;T extends (...a: any[]) =&gt; any&gt;(fn: T, interval = 300) {
  let last = 0
  function run(...args: Parameters&lt;T&gt;) {
    if (Date.now() - last &gt;= interval) { last = Date.now(); fn(...args) }
  }
  return { run }
}</code></pre>
          <DebounceThrottleDemo />
        </div>

        <!-- 4.5 useTimer -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.5 useTimer（定时器自动销毁）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8; margin-bottom:12px;">
            <strong>轮询、倒计时、实时刷新</strong>需要 <code>setInterval</code>，手动管理易忘 <code>clearInterval</code> 导致泄漏。
            <code>useTimer</code> 封装后自动在 <code>onUnmounted</code> 清理，暴露 <code>start/stop/restart</code>。
          </p>
          <TimerDemo />
        </div>

        <!-- 4.6 严格 TS 泛型 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.6 所有组合式函数：严格 TS 泛型约束、零 any、类型自动推导</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">原则</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">泛型约束返回值</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>useFetch&lt;Todo&gt;()</code> → data 自动推导为 <code>Ref&lt;Todo | null&gt;</code></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">零 any</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">用 <code>Parameters&lt;T&gt;</code> / <code>ReturnType&lt;T&gt;</code> 代替 any，保留类型</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">显式返回类型</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>useLocalStorage</code> 显式返回 <code>Ref&lt;T&gt;</code>，解构/模板都安全</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">类型自动推导</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">组件里调用无需手动标注，TS 自动推导</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="comp-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.4;">
            <li>Composables 是<strong>Vue3 最重要的设计模式</strong>——让代码从"按功能拆分"升级为"按逻辑聚合"</li>
            <li>命名规范：<strong>use 开头的驼峰命名</strong>，放在 <code>composables/</code> 目录</li>
            <li>组合式函数内部可调用生命周期钩子，但要<strong>在 setup 中同步调用</strong>（不要在异步回调里调）</li>
            <li>返回的响应式数据如果多属性，<strong>用 toRefs 解构</strong>保证响应性不丢失</li>
            <li>优雅传参：用 <code>MaybeRefOrGetter</code> 类型让参数支持 ref 和普通值两种传法</li>
            <li>先模仿 <strong>VueUse</strong> 官方库，再练习封装自己的 Composables</li>
            <li>防抖/节流/定时器 三个工具最常用，建议手写一遍理解原理</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/03-components" class="btn btn-secondary" style="margin-right:12px;">← 组件化开发</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/05-router" class="btn btn-primary">下一模块：Vue Router →</router-link>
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
</style>
