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
import SlotsDemo from './SlotsDemo.vue'
import VModelDemo from './VModelDemo.vue'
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
        <div class="section-title"><h2>1. 组件基础 —— SFC、&lt;script setup&gt;、Scoped 样式</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">1.1 单文件组件（SFC）结构</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            一个 <code>.vue</code> 文件就是一个 SFC（Single File Component），
            由三部分组成：<strong>模板</strong>（UI 结构）、<strong>逻辑</strong>（交互）、<strong>样式</strong>（外观）。
          </p>
          <pre v-pre><code>&lt;template&gt;
  &lt;!-- 模板：声明式描述 UI，最终渲染到页面上 --&gt;
  &lt;div class="greeting"&gt;{{ "{{ message }}" }}&lt;/div&gt;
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

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 &lt;script setup&gt; 核心特性</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">特性</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">顶层变量自动暴露</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">import / const / function 无需手动 return，模板可直接使用</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">编译宏</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">defineProps、defineEmits、defineModel 在编译阶段处理，无需 import</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">支持 TypeScript</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">lang="ts" 开启，编译宏直接支持泛型和接口</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">更好的 IDE 支持</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">类型推导、自动补全、变量跳转更加准确</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 Scoped 样式 —— 组件级 CSS 隔离</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>scoped</code> 属性通过 PostCSS 为每个选择器添加唯一属性（如 <code>data-v-xxxx</code>），
            实现<strong>组件级样式隔离</strong>，不会影响其他组件也不会被其他组件影响。
          </p>
          <pre><code>/* 编译前（源码） */
&lt;style scoped&gt;
.title { color: red; }
&lt;/style&gt;

/* 编译后（浏览器中） */
.title[data-v-f3f3eg9] { color: red; }

// 如需穿透子组件根节点（谨慎使用）
:deep(.child-class) { ... }
// 需要影响插槽内容时
:slotted(.slot-class) { ... }
// 全局样式（有 scoped 时想写全局）
:global(.global-class) { ... }</code></pre>
        </div>
      </section>

      <!-- ==================== 2. Props —— 父传子 ==================== -->
      <section id="comp-props" style="margin-top: 40px;">
        <div class="section-title"><h2>2. Props —— 父传子（defineProps）</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">2.1 Props 核心概念</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Props 是父组件向子组件<strong>单向传递数据</strong>的通道。
            使用编译宏 <code>defineProps</code> 声明，子组件<strong>不能修改</strong> props 值（单向数据流）。
          </p>
          <pre><code>// ===== 子组件 =====
interface Props {
  message: string           // 必填
  items?: { id: number; text: string }[]   // 可选
  defaultText?: string      // 有默认值
}

const props = withDefaults(defineProps&lt;Props&gt;(), {
  items: () => [],              // 引用类型用工厂函数
  defaultText: '我是默认值'      // 基本类型直接写
})

// props.message 可直接在模板中使用
// props.message = 'xxx'  ← 报错！Props 是只读的</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 withDefaults & 校验</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">特性</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">withDefaults</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">为可选 prop 设置默认值，<strong>数组/对象等引用类型必须用工厂函数</strong>（避免多实例共享引用）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">validator</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">自定义校验函数，返回 true/false，不通过时控制台警告（仅开发模式）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">required</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">TS 类型上加 <code>?</code> 即可选，不加则必填</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">单向数据流</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">父组件更新时子组件自动更新；子组件不应修改 props（如需修改，用 computed 或 data 创建本地副本）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 交互演示</h3>
          <PropsDemo />
        </div>
      </section>

      <!-- ==================== 3. Emits —— 子传父 ==================== -->
      <section id="comp-emits" style="margin-top: 40px;">
        <div class="section-title"><h2>3. Emits —— 子传父（defineEmits）</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">3.1 Emits 核心概念</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            子组件通过 <strong>emit 事件</strong>向父组件发送消息，触发父组件中的回调。
            使用编译宏 <code>defineEmits</code> 声明（含类型约束），配合 <strong>Props 父→子</strong> 形成完整的父子通信闭环。
          </p>
          <pre><code>// ===== 子组件 (ChildComponent.vue) =====
const emit = defineEmits&lt;{
  reply: [message: string]          // 事件名 + 载荷类型
  'update:value': [val: number]     // 带冒号的事件名用引号包裹
}&gt;()

function sendReply() {
  emit('reply', '子组件发来的回复消息！')
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 父组件监听事件</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            父组件在模板中使用 <code>@事件名="回调函数"</code> 监听子组件的事件。
            <code>$event</code> 是事件载荷的默认变量名。
          </p>
          <pre><code>// ===== 父组件模板中 =====
&lt;ChildComponent
  @reply="handleReply"         // 子 emit('reply', msg) → 父 handleReply(msg)
  @update:value="val = $event" // v-model 原理就是 props + emit 的语法糖！
/&gt;

// ===== 父组件 script =====
function handleReply(message: string) {
  console.log('收到子组件的回复：', message)
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 命名规范与要点</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">规则</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">驼峰命名</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">emit('changePage', ...) → 父用 @change-page（模板中自动转 kebab-case）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">类型安全</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">TS 泛型写法提供 emit 载荷的类型检查，传错参数编译时报错</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">搭配 v-model</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">v-model 本质就是 Props + Emit 的语法糖（见第5节详解）</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:12px;">
            💡 回到第2节的交互演示中操作一下——子组件按钮点击后父组件收到回复，就是 emit 的完整流程。
          </p>
        </div>
      </section>

      <!-- ==================== 4. 插槽 Slots ==================== -->
      <section id="comp-slots" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 插槽 Slots —— 内容分发</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">插槽类型总览</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">类型</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">子组件写法</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">父组件用法</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">用途</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">默认插槽</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;slot /&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">组件内直接放内容</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">主体内容</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">具名插槽</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;slot name="header" /&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;template #header&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">多区域布局</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">作用域插槽★</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;slot :item="item" :index="index" /&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>&lt;template #default="{ item, index }"&gt;</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">父组件决定渲染逻辑</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:12px;">
            ⚡ <strong>作用域插槽</strong>是封装可复用组件（表格、列表、轮播等）的核心技术：子组件持有数据，父组件控制渲染样式。
          </p>
        </div>

        <div style="margin-top:16px;">
          <SlotsDemo />
        </div>
      </section>

      <!-- ==================== 5. 组件 v-model ==================== -->
      <section id="comp-vmodel" style="margin-top: 40px;">
        <div class="section-title"><h2>5. 组件 v-model —— 双向绑定</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">defineModel —— Vue 3.4+ 终极方案</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>defineModel()</code> 是 Vue 3.4 新增的编译宏，一行代码搞定 Props + Emit 的完整定义。
            其本质仍是 <strong>Props（modelValue） + Emit（update:modelValue）</strong> 的语法糖。
          </p>
          <pre><code>// ===== 子组件（CustomInput.vue）=====
const model = defineModel&lt;string&gt;({ required: true })

// model.value 可读可写，写入时自动 emit('update:modelValue', newVal)

// ===== 父组件 =====
&lt;CustomInput v-model="text" /&gt;

// ===== 多 v-model =====
const count = defineModel&lt;number&gt;('count', { required: true })
const checked = defineModel&lt;boolean&gt;('checked', { required: true })

&lt;CounterWithCheck v-model:count="count" v-model:checked="checked" /&gt;</code></pre>
        </div>

        <div style="margin-top:16px;">
          <VModelDemo />
        </div>
      </section>

      <!-- ==================== 6. provide / inject ==================== -->
      <section id="comp-provide" style="margin-top: 40px;">
        <div class="section-title"><h2>6. provide / inject —— 跨层级通信</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">核心场景</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            当数据需要跨越多层组件传递时，用 Props 一层层传非常繁琐（又称"逐层透传 prop drilling"）。
            <strong>provide / inject</strong> 让祖先组件"提供"数据，任意后代组件直接"注入"：
          </p>
          <pre><code>// ===== 祖先组件 =====
import { provide, readonly } from 'vue'

const theme = ref('dark')
provide('theme', readonly(theme))     // readonly 防止后代修改
provide('appVersion', '1.0.0')        // 非响应式数据直接传值

// ===== 后代组件（任意深度）=====
import { inject } from 'vue'
const theme = inject('theme')         // 响应式数据，祖先更新后自动同步
const version = inject('appVersion')  // 纯值注入</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">最佳实践</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">建议</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">说明</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">使用 Symbol 作为 key</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">避免字符串 key 碰撞，大型项目更安全</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">搭配 readonly</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">防止子组件意外修改，保持数据流清晰</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">不要滥用</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">层级太深时数据来源不透明，可读性下降。优先用 Props/Emits</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">适合场景</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">主题、语言、用户信息、全局配置等"上下文数据"</td>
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
        <div class="section-title"><h2>7. 动态组件 &amp; KeepAlive</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">动态组件 &lt;component :is="..."&gt;</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            通过 <code>&lt;component :is="currentComponent" /&gt;</code> 可以根据变量<strong>动态切换</strong>渲染不同的组件。
            常用于 Tab 切换、多步骤表单、仪表盘等场景。
          </p>
          <pre><code>const tabs = [TabA, TabB, TabC]
const activeTab = ref(TabA)

// 模板中
&lt;component :is="activeTab" /&gt;</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">KeepAlive —— 缓存组件状态</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            默认情况下，动态组件切换时<strong>旧组件销毁、新组件创建</strong>，所有状态丢失。
            用 <code>&lt;KeepAlive&gt;</code> 包裹后，已渲染过的组件会被<strong>缓存</strong>，切换回来时状态保留。
          </p>
          <pre><code>&lt;KeepAlive&gt;
  &lt;component :is="activeTab" /&gt;
&lt;/KeepAlive&gt;

// KeepAlive 会触发额外的生命周期：
// onActivated   → 组件激活时（从缓存取出）
// onDeactivated → 组件失活时（放入缓存）</code></pre>
        </div>

        <div style="margin-top:16px;">
          <DynamicAsyncDemo />
        </div>
      </section>

      <!-- ==================== 8. 异步组件 & Suspense ==================== -->
      <section id="comp-async" style="margin-top: 40px;">
        <div class="section-title"><h2>8. 异步组件 &amp; Suspense</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">defineAsyncComponent —— 按需加载</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            大型应用中不必一次性加载所有组件——用 <code>defineAsyncComponent</code> 实现
            <strong>按需异步加载</strong>，减小初始 Bundle 体积。
            路由懒加载（<code>() => import('./xxx.vue')</code>）本质就是基于此。
          </p>
          <pre><code>import { defineAsyncComponent } from 'vue'

// 基础用法：传入一个返回 Promise 的工厂函数
const AsyncComp = defineAsyncComponent(() =>
  import('./HeavyComponent.vue')
)

// 高级配置（加载状态、错误处理）
const AsyncComp = defineAsyncComponent({
  loader: () => import('./HeavyComponent.vue'),
  loadingComponent: LoadingSpinner,   // 加载中显示
  errorComponent: ErrorDisplay,       // 加载失败显示
  delay: 200,                         // 展示 loading 前的延迟 (ms)
  timeout: 3000,                      // 超时时间
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">Suspense —— 优雅的异步状态管理</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;Suspense&gt;</code> 协调异步组件的加载状态，
            默认插槽放异步组件内容，<code>#fallback</code> 放加载中的占位 UI：
          </p>
          <pre><code>&lt;Suspense&gt;
  &lt;!-- 加载完成后显示 --&gt;
  &lt;AsyncComp /&gt;

  &lt;!-- 加载中显示（fallback 插槽）--&gt;
  &lt;template #fallback&gt;
    &lt;div&gt;正在加载组件...&lt;/div&gt;
  &lt;/template&gt;
&lt;/Suspense&gt;</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 回到第7节的交互演示中点击"加载异步组件"按钮，观察 loading 动画到内容出现的完整流程。
          </p>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="comp-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.4;">
            <li><strong>SFC + script setup</strong> 是 Vue3 的标准写法，务必熟练（模板、逻辑、样式三位一体）</li>
            <li><strong>Props + Emits</strong> 是父子通信的基础，必须滚瓜烂熟——日常开发 80% 的通信场景靠它</li>
            <li><strong>作用域插槽</strong> 是封装可复用组件的关键（表格、列表、对话框等都靠它）</li>
            <li><strong>v-model</strong> 本质是 Props + Emit 的语法糖，理解原理再使用 defineModel 更扎实</li>
            <li><strong>provide/inject</strong> 适合跨层级传参，但不建议滥用（数据来源不透明 = 可读性下降）</li>
            <li><strong>KeepAlive</strong> 记住两个新钩子：onActivated（激活）和 onDeactivated（失活）</li>
            <li><strong>defineAsyncComponent + Suspense</strong> 是实现代码分割和优化首屏加载的核心手段</li>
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
