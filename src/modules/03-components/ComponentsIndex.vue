<script setup lang="ts">
/**
 * ============================================
 *  模块三：组件化开发（3~4天）★ 重点
 * ============================================
 * 学习目标：
 * - 单文件组件 .vue 和 <script setup>
 * - Props / Emits 父子通信
 * - 插槽 Slots（默认/具名/作用域）
 * - v-model 组件双向绑定
 * - provide / inject 跨层级通信
 * - 动态组件 & KeepAlive
 * - 异步组件 defineAsyncComponent + Suspense
 */

import { ref, onMounted, onBeforeUnmount } from 'vue'
import PropsDemo from './PropsDemo.vue'
import BooleanPropDemo from './BooleanPropDemo.vue'
import SlotsDemo from './SlotsDemo.vue'
import VModelDemo from './VModelDemo.vue'
import VModelModifierDemo from './VModelModifierDemo.vue'
import ProvideInjectDemo from './ProvideInjectDemo.vue'
import DynamicAsyncDemo from './DynamicAsyncDemo.vue'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'comp-basics', label: '1. 组件基础' },
  { id: 'comp-props', label: '2. Props —— 父传子' },
  { id: 'comp-emits', label: '3. Emits —— 子传父' },
  { id: 'comp-slots', label: '4. 插槽 Slots' },
  { id: 'comp-vmodel', label: '5. 组件 v-model' },
  { id: 'comp-provide', label: '6. provide / inject' },
  { id: 'comp-dynamic', label: '7. 动态组件 & KeepAlive' },
  { id: 'comp-async', label: '8. 异步组件 & Suspense' },
  { id: 'comp-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('comp-basics')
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
      <div class="toc-title">📑 组件化开发目录</div>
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
      <h1>🧩 模块三：组件化开发 ★重点</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px; line-height: 1.8;">
        组件是 Vue 应用的基本构造块——将界面拆分为独立、可复用的单元，每个组件拥有自己的模板、
        逻辑和样式。本模块详解 Vue3 的 8 大组件机制，是日常开发中最核心、最高频的技能。
      </p>

      <!-- ==================== 1. 组件基础 ==================== -->
      <section id="comp-basics">
        <div class="section-title"><h2>1. 组件基础 —— SFC、&lt;script setup&gt;、样式</h2></div>

        <!-- 1.1 SFC 三大结构 -->
        <div class="card">
          <h3 style="margin-top:0;">1.1 单文件组件 SFC 三大结构：template / script / style</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            一个 <code>.vue</code> 文件就是一个 SFC（Single File Component），由三部分组成：
            <strong>模板</strong>（UI 结构）、<strong>逻辑</strong>（交互）、<strong>样式</strong>（外观）。
          </p>
          <pre v-code v-pre><code>&lt;template&gt;
  &lt;!-- 模板：声明式描述 UI，最终渲染到页面上 --&gt;
  &lt;div class="greeting"&gt;{{ message }}&lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
  // 逻辑：组合式 API，setup 语法糖自动暴露顶层变量到模板
  const message = 'Hello Vue3!'
&lt;/script&gt;

&lt;style scoped&gt;
  /* 样式：scoped 让 CSS 只作用于当前组件，不会污染全局 */
  .greeting { color: var(--color-primary); }
&lt;/style&gt;</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 SFC 将"关注点分文件"改为"按功能聚拢"，模板、逻辑、样式天然关联，维护效率更高。
          </p>
        </div>

        <!-- 1.2 script setup 原理 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 &lt;script setup&gt; 语法糖原理：编译时优化、无需 return、自动注册</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;script setup&gt;</code> 不是运行时 API，而是<strong>编译阶段</strong>的语法糖。
            编译器会把它编译成 <code>setup()</code> 函数，并把顶层声明的变量/函数/import
            全部作为<strong>闭包变量暴露给模板</strong>——所以你<strong>不需要手动 return</strong>。
          </p>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">机制</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">编译时展开</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">编译为 setup() 函数体，无运行时包装开销</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">顶层变量自动暴露</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">import / const / function 无需 return，模板可直接使用</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">组件自动注册</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">import 的组件直接在模板使用，<strong>无需 components 选项注册</strong></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">编译宏免导入</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">defineProps、defineEmits、defineModel 在编译阶段处理，无需 import</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 1.3 script setup vs 传统 setup -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 &lt;script setup&gt; 相比传统 setup 函数优势</h3>
          <pre v-code v-pre><code>// ❌ 传统 setup 函数：必须 return 才能暴露给模板，且 TS 类型推导弱
export default {
  setup(props) {
    const count = ref(0)
    function inc() { count.value++ }
    return { count, inc }   // 手动 return，漏了模板就用不了
  }
}

// ✅ script setup：顶层声明自动暴露，模板直接用，TS 推导完美
&lt;script setup lang="ts"&gt;
  const count = ref(0)
  function inc() { count.value++ }
  // 无需 return，count / inc 自动可在模板使用
&lt;/script&gt;</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 变量自动暴露模板的本质：编译器把顶层的 <code>count</code>、<code>inc</code> 收集进
            setup 的返回对象；组件导入也会自动加入模板可用的组件映射。
          </p>
        </div>

        <!-- 1.4 组件分类 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.4 组件分类：页面 / 公共UI / 业务 / 递归</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">类型</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">例子</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">页面组件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">与路由一一对应，组合多个子组件形成完整页面</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">UserPage.vue、OrderList.vue</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">公共 UI 组件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">无业务耦合，纯展示/交互，可全局复用</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">Button.vue、Modal.vue、Icon.vue</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">业务组件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">承载特定业务，依赖接口/状态，内聚一块功能</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">UserCard.vue、CartSummary.vue</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">递归组件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">自身调用自身，处理树形/嵌套结构</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">TreeNode.vue、MenuTree.vue</td>
              </tr>
            </tbody>
          </table>
          <pre v-code v-pre><code>// 递归组件：组件名与文件名一致，模板里直接调用自己
// TreeNode.vue
&lt;template&gt;
  &lt;div&gt;
    {{ node.label }}
    &lt;TreeNode v-for="child in node.children" :key="child.id" :node="child" /&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>

        <!-- 1.5 复用 / 解耦 / 工程化分层 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.5 组件化思想：复用、解耦、工程化分层</h3>
          <ul style="color:var(--color-text-dim); line-height:2; padding-left:20px; margin-top:8px;">
            <li><strong>复用</strong>：把重复 UI/逻辑抽成组件，一次编写处处使用，减少复制粘贴</li>
            <li><strong>解耦</strong>：组件之间通过 Props/Emits 约定接口通信，内部实现互不影响</li>
            <li><strong>工程化分层</strong>：公共组件放 <code>components/</code>，页面放 <code>views/</code>，业务组件就近；配合类型与测试</li>
          </ul>
          <pre v-code v-pre><code>// 推荐目录结构
src/
├── components/        # 公共 UI 组件（无业务）
│   ├── BaseButton.vue
│   └── BaseModal.vue
├── views/             # 页面组件（路由级）
│   └── UserPage.vue
└── modules/
    └── user/
        ├── UserCard.vue    # 业务组件
        └── composables/</code></pre>
        </div>

        <!-- 1.6 scoped 原理 & :deep -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.6 style scoped 局部样式原理 &amp; 样式穿透 :deep()</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>scoped</code> 通过 PostCSS 为每个选择器添加唯一属性（如 <code>data-v-xxxx</code>），
            实现<strong>组件级样式隔离</strong>。但当需要修改<strong>子组件根节点以内</strong>的样式时，
            父组件的 scoped 样式默认穿透不进去，需用 <code>:deep()</code>。
          </p>
          <pre v-code><code>/* 编译前（源码） */
&lt;style scoped&gt;
.title { color: red; }
/* 穿透：影响子组件内部的 .child-class */
.parent :deep(.child-class) { color: blue; }
&lt;/style&gt;

/* 编译后（浏览器中） */
.title[data-v-f3f3eg9] { color: red; }
.parent[data-v-f3f3eg9] .child-class { color: blue; }</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            ⚠️ <code>:deep()</code> 要谨慎使用——它会破坏样式隔离，仅在必须覆盖第三方/子组件内部样式时使用。
          </p>
        </div>

        <!-- 1.7 CSS Module / 全局 / 动态 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.7 CSS Modules、全局样式、动态样式引入</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">方式</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">写法 / 用途</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">CSS Modules</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;style module&gt;</code> → 通过 <code>$style.title</code> 引用，类名哈希化，类型安全</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全局样式</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;style&gt;</code>（无 scoped）或 <code>:global(.x){}</code>，作用于整个应用</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">动态引入</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>import('@/theme/dark.css')</code> 或 <code>:style</code>/<code>:class</code> 绑定切换主题</td>
              </tr>
            </tbody>
          </table>
          <pre v-code><code>// &lt;style module&gt; 用法：类名映射成 $style 对象
&lt;style module&gt;
.title { color: var(--color-primary); }
&lt;/style&gt;
// 模板：&lt;h1 :class="$style.title"&gt;标题&lt;/h1&gt;

// 动态切换主题样式
function loadDark() { import('@/styles/dark.css') }</code></pre>
        </div>
      </section>

      <!-- ==================== 2. Props 父传子 ==================== -->
      <section id="comp-props" style="margin-top: 40px;">
        <div class="section-title"><h2>2. Props —— 父传子（defineProps）</h2></div>

        <!-- 2.1 defineProps 编译宏 -->
        <div class="card">
          <h3 style="margin-top:0;">2.1 defineProps 编译宏特点：无需导入、仅 script setup 可用</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>defineProps</code> 是<strong>编译宏</strong>（compiler macro），由 <code>&lt;script setup&gt;</code>
            编译器在编译阶段处理，<strong>不需要 import</strong>，也<strong>只能在 script setup 顶层</strong>使用
            （不能在函数/条件里调用）。它返回一个响应式对象，模板里可直接用 prop 名。
          </p>
          <pre v-code><code>// ✅ 正确：script setup 顶层直接调用，无需 import
const props = defineProps&lt;{ msg: string }&gt;()

// ❌ 错误：不能在普通函数 / 条件分支里调用
function foo() {
  const p = defineProps()  // 报错！
}</code></pre>
        </div>

        <!-- 2.2 TS 强类型约束 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 TS 强类型约束：基础 / 联合 / 可选 / 复杂对象</h3>
          <pre v-code><code>interface User {
  id: number
  name: string
  role: 'admin' | 'editor' | 'guest'   // 联合类型
}
interface Props {
  title: string                         // 基础类型，必填
  size?: 'small' | 'middle' | 'large'  // 联合 + 可选
  user: User                            // 复杂对象类型
  tags: string[]                        // 数组
  disabled: boolean                     // 布尔
}
const props = defineProps&lt;Props&gt;()</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 TS 类型即文档：调用组件时编辑器会自动提示必填项、可选值，传错类型编译期就报错。
          </p>
        </div>

        <!-- 2.3 withDefaults -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 withDefaults 默认值设置规范 &amp; 复杂类型默认值</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <strong>基本类型</strong>默认值直接写；<strong>数组/对象等引用类型</strong>必须用<strong>工厂函数</strong>返回，
            否则所有实例会共享同一个引用（修改一个影响全部）。
          </p>
          <pre v-code><code>const props = withDefaults(defineProps&lt;Props&gt;(), {
  size: 'middle',                 // 基本类型：直接给值
  disabled: false,
  tags: () =&gt; [],                  // 引用类型：必须用工厂函数！
  user: () =&gt; ({ id: 0, name: '匿名', role: 'guest' })  // 复杂对象默认值
})</code></pre>
        </div>

        <!-- 2.4 props 校验 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.4 props 校验：类型 / 必填 / 自定义 validator</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            TS 写法负责类型；若要<strong>运行时校验</strong>（如取值范围），用对象写法 + <code>validator</code>。
            不通过时开发环境控制台警告（生产环境不会）。
          </p>
          <pre v-code><code>const props = defineProps({
  age: {
    type: Number,
    required: true,                    // 必填校验
    validator: (v: number) =&gt; v &gt;= 0 &amp;&amp; v &lt;= 150  // 自定义校验
  },
  status: {
    type: String,
    default: 'active',
    validator: (v: string) =&gt; ['active', 'inactive'].includes(v)
  }
})</code></pre>
        </div>

        <!-- 2.5 单向数据流 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.5 单向数据流原理：子组件禁止直接修改 props</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            数据<strong>只能从父流向子</strong>。父组件更新 prop，子组件自动同步更新；
            <strong>子组件不能直接改 props</strong>——直接赋值会触发警告（Prop 是只读的）。
          </p>
          <pre v-code><code>const props = defineProps&lt;{ count: number }&gt;()

// ❌ 报错：props 是只读的，不能直接改
props.count = 10

// ✅ 正确：通过 emit 通知父组件去改（见第3节 Emits）</code></pre>
        </div>

        <!-- 2.6 只读 & 副本接收 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.6 业务需要改 props？标准解决方案：本地副本接收</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            如果子组件需要"基于 prop 做可变编辑"（如表单弹窗的初始值），正确做法是
            <strong>用 ref 创建本地副本</strong>，初始化时从 prop 拷贝，修改只动副本，必要时 emit 回父。
          </p>
          <pre v-code><code>const props = defineProps&lt;{ initialValue: string }&gt;()

// 用 ref 创建副本，初始值来自 prop
const localValue = ref(props.initialValue)

// 子组件只改副本，不直接改 props
function onInput(e: Event) {
  localValue.value = (e.target as HTMLInputElement).value
}
// 需要回传父组件时：emit('change', localValue.value)</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 区分两种"修改"：<strong>改值</strong>用副本；<strong>改对象/数组内部属性</strong>虽能生效但不推荐
            （破坏单向数据流，来源难追踪），同样建议走 emit 或副本。
          </p>
        </div>

        <!-- 2.7 静态/动态 & Boolean 坑点 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.7 静态/动态传值区分 &amp; Boolean 类型坑点</h3>
          <ul style="color:var(--color-text-dim); line-height:1.9; padding-left:20px;">
            <li><strong>动态传值</strong> <code>:msg="var"</code>：值是 JS 表达式，类型随变量</li>
            <li><strong>静态传值</strong> <code>msg="hi"</code>：值永远是字符串 <code>"hi"</code></li>
            <li><strong>Boolean 坑</strong>：<code>disabled</code>（出现即 <code>true</code>）；要传 <code>false</code> 必须 <code>:disabled="false"</code>。忘记 <code>:</code> 写成 <code>disabled="isDisabled"</code> 会永远为 true</li>
          </ul>
        </div>

        <div style="margin-top:16px;">
          <BooleanPropDemo />
        </div>

        <!-- 2.8 交互演示 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.8 Props + Emits 综合交互演示</h3>
          <PropsDemo />
        </div>
      </section>

      <!-- ==================== 3. Emits 子传父 ==================== -->
      <section id="comp-emits" style="margin-top: 40px;">
        <div class="section-title"><h2>3. Emits —— 子传父（defineEmits）</h2></div>

        <!-- 3.1 defineEmits -->
        <div class="card">
          <h3 style="margin-top:0;">3.1 defineEmits 编译宏 &amp; TS 类型约束事件名/参数</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            子组件用 <code>defineEmits</code> 声明可触发的事件（含类型约束），返回 <code>emit</code> 函数。
            TS 写法用<strong>对象类型</strong>：键是事件名，值是<strong>载荷元组</strong>。
          </p>
          <pre v-code><code>// 子组件：声明事件名 + 每个事件的参数类型
const emit = defineEmits&lt;{
  reply: [message: string]            // reply 事件，携带一个 string 参数
  'update:value': [val: number]       // 带冒号的事件名用引号包裹
  submit: [form: FormData, done: boolean]  // 多参数
}&gt;()

function sendReply() {
  emit('reply', '子组件发来的回复消息！')   // 类型不匹配会编译报错
}</code></pre>
        </div>

        <!-- 3.2 触发 & 父监听 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 子组件触发 emit &amp; 父组件 @事件监听</h3>
          <pre v-code><code>// 父组件模板
&lt;ChildComponent
  :message="parentMessage"
  @reply="handleReply"                 // 监听子组件的 reply 事件
  @update:value="val =&gt; value = val"
/&gt;

// 父组件脚本
function handleReply(message: string) {
  console.log('收到子组件的回复：', message)
}</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 上面第 2.8 节的演示中点击子组件按钮，父组件收到回复，就是 emit 的完整闭环。
          </p>
        </div>

        <!-- 3.3 多参数 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 emit 传参、多参数传递、事件回调接收</h3>
          <pre v-code><code>// 子组件：一次 emit 传多个参数
emit('submit', formData, true)

// 父组件：用回调接收多个参数
&lt;Child @submit="(form, flag) =&gt; onSubmit(form, flag)" /&gt;

// 或在脚本里定义函数
function onSubmit(form: FormData, flag: boolean) { /* ... */ }</code></pre>
        </div>

        <!-- 3.4 命名规范 & 大小写 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.4 事件命名规范 &amp; 大小写转换坑点</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <strong>HTML 大小写不敏感</strong>：模板里事件名会被转成小写。所以子组件用
            <code>emit('changePage')</code>，父组件必须写成 <code>@change-page</code>（kebab-case），
            用 <code>@changePage</code> 监听不到！
          </p>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">子组件 emit</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">父组件监听</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>emit('reply')</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>@reply</code></td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>emit('changePage')</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>@change-page</code>（kebab-case）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 3.5 自定义事件 vs 原生 & .native -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.5 自定义事件 vs 原生事件 &amp; .native 废弃</h3>
          <ul style="color:var(--color-text-dim); line-height:1.9; padding-left:20px;">
            <li><strong>自定义事件</strong>：由 <code>defineEmits</code> 声明，是组件自身逻辑触发的，<code>@xxx</code> 绑定的是它</li>
            <li><strong>原生事件</strong>：如 <code>@click</code> 默认绑在<strong>子组件根元素</strong>上（透传）</li>
            <li><strong>.native 已废弃</strong>：Vue2 用 <code>@click.native</code> 监听根原生事件；Vue3 移除该修饰符，
              未声明的事件会自动<strong>透传（fallthrough）</strong>到根元素</li>
          </ul>
          <pre v-code><code>// Vue2（已废弃）：@click.native 监听组件根元素的原生 click
// Vue3：click 若未在 emits 中声明，会自动透传到子组件根 DOM
const emit = defineEmits(['submit'])  // 声明后，@submit 只触发自定义事件</code></pre>
        </div>
      </section>

      <!-- ==================== 4. 插槽 Slots ==================== -->
      <section id="comp-slots" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 插槽 Slots —— 内容分发（高阶封装核心）</h2></div>

        <!-- 4.1 默认插槽 -->
        <div class="card">
          <h3 style="margin-top:0;">4.1 默认插槽：组件内容分发原理</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            父组件写在组件标签<strong>内部</strong>的内容，会被分发到子组件的 <code>&lt;slot /&gt;</code> 位置渲染。
            这就是"内容分发"——组件决定<strong>在哪渲染</strong>，父组件决定<strong>渲染什么</strong>。
          </p>
          <pre v-code v-pre><code>// 子组件 CardBox.vue
&lt;template&gt;
  &lt;div class="card"&gt;
    &lt;slot /&gt;   &lt;!-- 父组件传进来的内容出现在这里 --&gt;
  &lt;/div&gt;
&lt;/template&gt;

// 父组件
&lt;CardBox&gt;
  &lt;p&gt;这一段会被放到 CardBox 的 slot 位置&lt;/p&gt;
&lt;/CardBox&gt;</code></pre>
        </div>

        <!-- 4.2 具名插槽 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 具名插槽：name 属性 &amp; # 简写</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            多个区域用 <code>name</code> 区分，父组件用 <code>&lt;template #name&gt;</code>（<code>#</code> 是 <code>v-slot:</code> 简写）填充。
            未命名的 <code>&lt;slot /&gt;</code> 等价于 <code>&lt;slot name="default"&gt;</code>。
          </p>
          <pre v-code v-pre><code>// 子组件：header / default / footer 三个插槽
&lt;template&gt;
  &lt;header&gt;&lt;slot name="header" /&gt;&lt;/header&gt;
  &lt;main&gt;&lt;slot /&gt;&lt;/main&gt;            &lt;!-- 默认插槽 --&gt;
  &lt;footer&gt;&lt;slot name="footer" /&gt;&lt;/footer&gt;
&lt;/template&gt;

// 父组件：#header 是 v-slot:header 的简写
&lt;Panel&gt;
  &lt;template #header&gt;&lt;h1&gt;标题&lt;/h1&gt;&lt;/template&gt;
  &lt;p&gt;主体内容（默认插槽）&lt;/p&gt;
  &lt;template #footer&gt;&lt;button&gt;确定&lt;/button&gt;&lt;/template&gt;
&lt;/Panel&gt;</code></pre>
        </div>

        <!-- 4.3 后备内容 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 插槽后备（默认）内容：插槽不存在时兜底</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;slot&gt;</code> 标签<strong>内部</strong>写的内容是"后备内容"——当父组件没提供该插槽时才显示。
          </p>
          <pre v-code v-pre><code>// 子组件：没传 submit 插槽时显示默认按钮
&lt;button&gt;
  &lt;slot name="submit"&gt;提交&lt;/slot&gt;   &lt;!-- 后备：默认文字"提交" --&gt;
&lt;/button&gt;

// 父组件不提供 submit 插槽 → 显示"提交"；提供了则用父组件的</code></pre>
        </div>

        <!-- 4.4 作用域插槽核心 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.4 作用域插槽核心：子组件数据传给父组件渲染</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            普通插槽父组件拿不到子组件数据。作用域插槽让子组件<strong>把数据通过 slot 传给父组件</strong>，
            父组件拿到数据后<strong>自己决定怎么渲染</strong>——这是封装列表/表格/轮播等可复用组件的核心。
          </p>
          <pre v-code v-pre><code>// 子组件：把 item / index 通过 slot 传出去
&lt;template&gt;
  &lt;ul&gt;
    &lt;li v-for="(item, index) in items" :key="item.id"&gt;
      &lt;slot :item="item" :index="index" /&gt;   &lt;!-- 传出数据 --&gt;
    &lt;/li&gt;
  &lt;/ul&gt;
&lt;/template&gt;</code></pre>
        </div>

        <!-- 4.5 解构取值 & TS -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.5 作用域插槽解构取值 &amp; TS 类型约束</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            父组件用 <code>#default="{ item, index }"</code> 解构接收；TS 中可用<strong>泛型</strong>约束子组件传出的数据结构。
          </p>
          <pre v-code v-pre><code>// 子组件：用泛型约束 slot props 类型
import type { Slot } from 'vue'
defineSlots&lt;{
  default(props: { item: User; index: number }): Slot  // 类型约束！
}&gt;()

// 父组件：解构 + 自动类型提示
&lt;List :items="users"&gt;
  &lt;template #default="{ item, index }"&gt;
    &lt;span&gt;{{ index + 1 }}. {{ item.name }}&lt;/span&gt;
  &lt;/template&gt;
&lt;/List&gt;</code></pre>
        </div>

        <!-- 4.6 高级场景 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.6 插槽高级场景：表格列 / 弹窗 / 卡片封装</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">场景</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">封装思路</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">表格列封装</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">Table 组件只管布局，每列用作用域插槽让父组件自定义单元格渲染</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">弹窗封装</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">Modal 管遮罩/动画，#header/#body/#footer 三个插槽让调用方填内容</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">卡片封装</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">Card 管样式外壳，#cover/#title/#default 插槽灵活组合</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 4.7 动态插槽 & 穿透 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.7 动态插槽 &amp; 插槽作用域穿透原理</h3>
          <ul style="color:var(--color-text-dim); line-height:1.9; padding-left:20px;">
            <li><strong>动态插槽名</strong>：<code>#[dynamicName]</code> 根据变量切换插槽</li>
            <li><strong>作用域穿透</strong>：多层嵌套时，内层作用域插槽可把数据<strong>继续向外传递</strong>，父组件始终能拿到最底层数据</li>
            <li><strong>插槽数据来源</strong>：slot props 永远来自<strong>定义该 slot 的子组件</strong>，而非父组件</li>
          </ul>
          <pre v-code v-pre><code>// 动态插槽名
&lt;template #[tabName]&gt;动态内容&lt;/template&gt;

// 作用域穿透：中间层把数据继续传出去
// Mid.vue
&lt;Child&gt;
  &lt;template #default="slotProps"&gt;
    &lt;slot v-bind="slotProps" /&gt;   &lt;!-- 把 Child 的数据透传给最外层 --&gt;
  &lt;/template&gt;
&lt;/Child&gt;</code></pre>
        </div>

        <div style="margin-top:16px;">
          <SlotsDemo />
        </div>
      </section>

      <!-- ==================== 5. 组件 v-model ==================== -->
      <section id="comp-vmodel" style="margin-top: 40px;">
        <div class="section-title"><h2>5. 组件 v-model —— 双向绑定</h2></div>

        <!-- 5.1 底层原理 -->
        <div class="card">
          <h3 style="margin-top:0;">5.1 底层原理：v-model = props + emit</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            组件上的 <code>v-model</code> 本质是语法糖，编译为<strong>一个 prop（默认 modelValue）+ 一个事件（update:modelValue）</strong>。
          </p>
          <pre v-code v-pre><code>// 父组件
&lt;Child v-model="val" /&gt;

// 完全等价于
&lt;Child :model-value="val" @update:model-value="val = $event" /&gt;

// 子组件内部（Vue3.4 之前写法）
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])
emit('update:modelValue', newValue)   // 写入时通知父组件</code></pre>
        </div>

        <!-- 5.2 defineModel -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.2 defineModel 语法糖：一行搞定双向绑定</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>defineModel()</code> 是 Vue 3.4 新增编译宏，一行代码生成"prop + emit"的完整定义。
            <strong>编译原理</strong>：它返回一个 ref，读取时取 <code>modelValue</code> prop，写入时自动 <code>emit('update:modelValue', v)</code>。
          </p>
          <pre v-code><code>// 子组件：一行替代 defineProps + defineEmits
const model = defineModel&lt;string&gt;()

// model.value 可读可写
// 父组件：&lt;CustomInput v-model="text" /&gt;</code></pre>
        </div>

        <!-- 5.3 TS & 默认值 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.3 defineModel TS 类型约束 &amp; 默认值设置</h3>
          <pre v-code><code>// 泛型约束类型
const model = defineModel&lt;string&gt;()

// 设置默认值（父组件不传时使用）
const model = defineModel&lt;string&gt;({ default: '请输入' })

// 必填声明
const model = defineModel&lt;string&gt;({ required: true })</code></pre>
        </div>

        <!-- 5.4 多 v-model -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.4 多 v-model 绑定（多个双向字段）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            通过给 <code>v-model</code> 加参数名，可同时绑定多个字段，每个都编译成独立的 prop/emit 对。
          </p>
          <pre v-code><code>// 子组件：命名 defineModel
const count = defineModel&lt;number&gt;('count')
const checked = defineModel&lt;boolean&gt;('checked')

// 父组件
&lt;CounterWithCheck v-model:count="count" v-model:checked="checked" /&gt;</code></pre>
        </div>

        <!-- 5.5 修饰符 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.5 v-model 修饰符自定义解析</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            内置修饰符 <code>.trim</code> / <code>.number</code> / <code>.lazy</code> 可用。
            自定义修饰符：用 <code>defineModel</code> 的<strong>数组解构</strong>取出 <code>modifiers</code>，再用 <code>set</code> 选项在写入时转换。
          </p>
          <pre v-code><code>// 子组件：声明 capitalize 修饰符，写入时首字母大写
const [model, modifiers] = defineModel&lt;string, 'capitalize'&gt;({
  set(value) {
    if (modifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
    return value
  }
})

// 父组件
&lt;CapitalizeInput v-model.capitalize="text" /&gt;</code></pre>
        </div>

        <div style="margin-top:16px;">
          <VModelModifierDemo />
        </div>

        <!-- 5.6 标准封装方案 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.6 自定义表单组件 &amp; 弹窗显隐 标准封装方案</h3>
          <pre v-code><code>// 场景1：自定义表单输入组件
// &lt;MyInput v-model="username" /&gt;
const value = defineModel&lt;string&gt;()
// 模板：&lt;input :value="value" @input="value = $event.target.value" /&gt;

// 场景2：弹窗显隐组件（用 v-model 控制 open）
// &lt;MyModal v-model="visible" /&gt;
const open = defineModel&lt;boolean&gt;()
// 模板：&lt;div v-if="open" class="mask" @click="open = false"&gt;...&lt;/div&gt;
// 关闭时 open=false 自动同步父组件的 visible</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 弹窗显隐是 <code>v-model</code> 的经典用法：父组件用 <code>v-model="showDialog"</code> 控制开关，
            子组件内部关闭时写 <code>open = false</code>，自动回传给父组件，无需额外的 emit 样板。
          </p>
        </div>

        <div style="margin-top:16px;">
          <VModelDemo />
        </div>
      </section>

      <!-- ==================== 6. provide / inject ==================== -->
      <section id="comp-provide" style="margin-top: 40px;">
        <div class="section-title"><h2>6. provide / inject —— 跨层级通信</h2></div>

        <!-- 6.1 基本用法 -->
        <div class="card">
          <h3 style="margin-top:0;">6.1 provide 向上提供 &amp; inject 任意下层注入</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            祖先组件用 <code>provide(key, value)</code> "提供"数据，任意<strong>后代</strong>组件用
            <code>inject(key)</code> 直接"注入"——无需一层层传 Props。
          </p>
          <pre v-code><code>// 祖先组件
import { provide } from 'vue'
const theme = ref('dark')
provide('theme', theme)

// 后代组件（任意深度）
import { inject } from 'vue'
const theme = inject('theme')</code></pre>
        </div>

        <!-- 6.2 解决 props drilling -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.2 解决 props 逐层透传（props drilling）痛点</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            当 A→B→C→D 都需要同一份数据时，用 Props 要每层都写一遍（"透传"），
            既冗余又易错。<code>provide/inject</code> 让 A 直接提供、D 直接注入，中间层完全无感。
          </p>
          <pre v-code v-pre><code>// 没有 provide/inject：每层都要透传
&lt;A :theme="theme"&gt;
  &lt;B :theme="theme"&gt;
    &lt;C :theme="theme"&gt;
      &lt;D :theme="theme" /&gt;   &lt;!-- 4 层都要写 theme --&gt;

// 有 provide/inject：只有 A provide、D inject
&lt;A&gt; &lt;B&gt; &lt;C&gt; &lt;D /&gt; &lt;/C&gt; &lt;/B&gt; &lt;/A&gt;</code></pre>
        </div>

        <!-- 6.3 响应式坑点 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.3 响应式数据提供 &amp; 普通数据非响应式坑点</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <strong>provide 的是 ref/reactive，inject 拿到的是同一个响应式对象，祖先更新后代自动同步</strong>；
            但如果 provide 的是<strong>普通值</strong>（如字符串、数字），它<strong>不是响应式的</strong>——
            祖先后续修改，后代不会更新。
          </p>
          <pre v-code><code>// ✅ 响应式：provide ref，后代同步更新
const theme = ref('dark')
provide('theme', theme)

// ❌ 非响应式坑点：普通值，改了后代不知道
const version = '1.0.0'
provide('version', version)   // 之后 version 变了，inject 方不变</code></pre>
        </div>

        <!-- 6.4 readonly -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.4 配合 readonly 防止下层篡改全局数据</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            后代可以修改 provide 的响应式对象，这会"污染"全局数据流。用 <code>readonly()</code> 包裹后再 provide，
            后代只能读不能改，保持数据来源单一。
          </p>
          <pre v-code><code>import { provide, readonly } from 'vue'
const theme = ref('dark')
// readonly 包裹：后代 inject 到的是只读代理，改它会报错
provide('theme', readonly(theme))</code></pre>
        </div>

        <!-- 6.5 Symbol key -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.5 key 唯一标识 &amp; Symbol 防重名最佳实践</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            字符串 key 在多模块/第三方库中容易重名冲突。企业级做法是用 <strong>Symbol</strong> 作为 key，
            保证全局唯一、不可被意外覆盖。
          </p>
          <pre v-code><code>// 单独建一个 keys 文件，导出 Symbol
// injectionKeys.ts
export const ThemeKey = Symbol('theme')
export const UserKey = Symbol('user')

// 提供方
import { ThemeKey } from './injectionKeys'
provide(ThemeKey, theme)

// 注入方
const theme = inject(ThemeKey)</code></pre>
        </div>

        <!-- 6.6 实战 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.6 实战：全局主题 / 配置 / 权限数据注入</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">场景</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">做法</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全局主题</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">根组件 provide 主题 ref，任意组件 inject 使用并响应切换</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全局配置</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">provide 应用版本、API 地址等常量配置</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">权限数据</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">登录后 provide 用户/权限对象，菜单按钮按权限显隐</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="margin-top:16px;">
          <ProvideInjectDemo />
        </div>
      </section>

      <!-- ==================== 7. 动态组件 & KeepAlive ==================== -->
      <section id="comp-dynamic" style="margin-top: 40px;">
        <div class="section-title"><h2>7. 动态组件 &amp; 组件缓存</h2></div>

        <!-- 7.1 动态组件 -->
        <div class="card">
          <h3 style="margin-top:0;">7.1 动态组件 &lt;component :is&gt; &amp; Tab 切换场景</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            通过 <code>&lt;component :is="变量" /&gt;</code> 根据变量<strong>动态切换</strong>渲染不同组件。
            <code>:is</code> 可接收：组件对象、组件名字符串、或 <code>null/false</code>（表示不渲染）。
            常用于 Tab 切换、步骤条、仪表盘。
          </p>
          <pre v-code><code>import TabUser from './TabUser.vue'
import TabReport from './TabReport.vue'

const tabs = { user: TabUser, report: TabReport }
const activeTab = ref('user')

// 模板：&lt;component :is="tabs[activeTab]" /&gt;
// 若 :is 为 null / false / undefined → 不渲染任何组件</code></pre>
        </div>

        <!-- 7.2 KeepAlive -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">7.2 KeepAlive：缓存组件状态，避免重复创建销毁</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            默认动态组件切换时<strong>旧组件销毁、新组件创建</strong>，所有状态（输入框、滚动位置）丢失。
            <code>&lt;KeepAlive&gt;</code> 包裹后，已渲染过的组件被<strong>缓存</strong>，切换回来状态保留。
          </p>
          <pre v-code><code>&lt;KeepAlive&gt;
  &lt;component :is="tabs[activeTab]" /&gt;
&lt;/KeepAlive&gt;</code></pre>
        </div>

        <!-- 7.3 include/exclude/max -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">7.3 include / exclude / max 缓存匹配规则</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">属性</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">作用</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>include</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">只缓存匹配名称的组件（逗号/正则/数组）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>exclude</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">排除某些组件不缓存</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>max</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">最多缓存 N 个，超出按 LRU 淘汰最久未用</td>
              </tr>
            </tbody>
          </table>
          <pre v-code><code>// 组件需有 name 选项（或文件名即 name）才能被 include/exclude 匹配
&lt;KeepAlive include="TabUser,TabReport" :max="3"&gt;
  &lt;component :is="activeTab" /&gt;
&lt;/KeepAlive&gt;</code></pre>
        </div>

        <!-- 7.4 生命周期 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">7.4 onActivated / onDeactivated 缓存专属生命周期</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            被 KeepAlive 缓存的组件<strong>不会走 mounted/unmounted</strong>，而是
            <strong>onActivated（从缓存激活）</strong>与 <strong>onDeactivated（放回缓存）</strong>。
          </p>
          <pre v-code><code>import { onActivated, onDeactivated } from 'vue'

onActivated(() =&gt; {
  console.log('组件被激活，可刷新数据')
})
onDeactivated(() =&gt; {
  console.log('组件被缓存，停止轮询等副作用')
})</code></pre>
        </div>

        <!-- 7.5 状态残留 & 刷新 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">7.5 缓存状态残留问题 &amp; 刷新清空方案</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            缓存带来副作用：<strong>旧状态残留</strong>（如表单填了一半切走再回来还在）。
            解决方案：在 <code>onActivated</code> 里<strong>重置/重新拉取</strong>数据。
          </p>
          <pre v-code><code>import { onActivated } from 'vue'

// 每次激活时清空表单，避免旧数据残留
onActivated(() =&gt; {
  form.value = { name: '', age: 0 }   // 刷新状态
  loadData()                          // 重新拉取最新数据
})</code></pre>
        </div>

        <div style="margin-top:16px;">
          <DynamicAsyncDemo />
        </div>
      </section>

      <!-- ==================== 8. 异步组件 & Suspense ==================== -->
      <section id="comp-async" style="margin-top: 40px;">
        <div class="section-title"><h2>8. 异步组件 &amp; Suspense</h2></div>

        <!-- 8.1 原理 -->
        <div class="card">
          <h3 style="margin-top:0;">8.1 异步组件原理：代码分割、懒加载、减首屏</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            大型应用不必一次性加载所有组件。<code>defineAsyncComponent</code> + 动态 <code>import()</code>
            把组件<strong>拆成独立 chunk</strong>，<strong>用到时才加载</strong>，显著减小首屏体积、加快首屏渲染。
          </p>
          <pre v-code><code>import { defineAsyncComponent } from 'vue'

// 基础用法：传入返回 Promise 的工厂函数
const AsyncComp = defineAsyncComponent(() =&gt;
  import('./HeavyComponent.vue')
)</code></pre>
        </div>

        <!-- 8.2 配置 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">8.2 defineAsyncComponent 高级配置：加载动画 / 错误兜底 / 延迟</h3>
          <pre v-code><code>const AsyncComp = defineAsyncComponent({
  loader: () =&gt; import('./HeavyComponent.vue'),
  loadingComponent: LoadingSpinner,   // 加载中显示
  errorComponent: ErrorDisplay,       // 加载失败显示
  delay: 200,                         // 展示 loading 前的延迟（避免闪烁）
  timeout: 3000                       // 超时时间，超时走 errorComponent
})</code></pre>
        </div>

        <!-- 8.3 Suspense -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">8.3 Suspense：异步占位、loading 插槽、error 插槽</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;Suspense&gt;</code> 协调异步组件的加载状态：默认插槽放异步内容，
            <code>#fallback</code> 放加载中占位 UI；若加载出错，还可用 <code>#error</code> 插槽兜底。
          </p>
          <pre v-code v-pre><code>&lt;Suspense&gt;
  &lt;!-- 加载完成后显示 --&gt;
  &lt;AsyncComp /&gt;

  &lt;!-- 加载中显示（fallback 插槽）--&gt;
  &lt;template #fallback&gt;
    &lt;div&gt;正在加载组件...&lt;/div&gt;
  &lt;/template&gt;
&lt;/Suspense&gt;</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 回到第7节演示，点击"加载异步组件"可观察 loading 占位 → 内容出现的完整流程。
          </p>
        </div>

        <!-- 8.4 路由懒加载 -->
        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">8.4 路由懒加载 &amp; 大组件懒加载实战落地</h3>
          <pre v-code><code>// 路由懒加载：每个路由拆成独立 chunk，进入页面才加载
const routes = [
  { path: '/user', component: () =&gt; import('./views/UserPage.vue') },
  { path: '/report', component: () =&gt; import('./views/ReportPage.vue') }
]

// 大组件懒加载：重型图表/编辑器按需加载
const RichEditor = defineAsyncComponent(() =&gt;
  import('./components/RichEditor.vue')
)</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 路由懒加载底层就是 <code>defineAsyncComponent(() =&gt; import(...))</code>，
            配合 Vite 自动代码分割，是优化首屏的标准手段。
          </p>
        </div>

        <div style="margin-top:16px;">
          <DynamicAsyncDemo />
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="comp-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.4;">
            <li><strong>SFC + script setup</strong> 是 Vue3 标准写法，务必熟练（模板、逻辑、样式三位一体）</li>
            <li><strong>Props + Emits</strong> 是父子通信基础，日常 80% 通信靠它——注意单向数据流与 Boolean 坑</li>
            <li><strong>作用域插槽</strong> 是封装可复用组件的关键（表格、列表、对话框等都靠它）</li>
            <li><strong>v-model</strong> 本质是 Props + Emit 的语法糖，理解原理再使用 defineModel 更扎实</li>
            <li><strong>provide/inject</strong> 适合跨层级传参，但别滥用（数据来源不透明 = 可读性下降）</li>
            <li><strong>KeepAlive</strong> 记住两个新钩子：onActivated（激活）和 onDeactivated（失活）</li>
            <li><strong>defineAsyncComponent + Suspense</strong> 是实现代码分割、优化首屏的核心手段</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/02-quick-start" class="btn btn-secondary" style="margin-right:12px;">← 快速上手</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/04-composables" class="btn btn-primary">下一模块：组合式API →</router-link>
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
</style>
