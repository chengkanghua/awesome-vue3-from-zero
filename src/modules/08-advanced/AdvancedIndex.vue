<script setup lang="ts">
/**
 * ============================================
 *  模块八：进阶生态（2~3天）
 * ============================================
 * 学习目标：
 * - 自定义指令（directive）
 * - 自定义插件（plugin）
 * - Teleport 传送门
 * - Transition 过渡动画
 * - VueUse 工具库
 * - 单元测试（Vitest + Vue Test Utils）
 */

import { ref, onMounted, onBeforeUnmount } from 'vue'
import CustomDirectivesDemo from './CustomDirectivesDemo.vue'
import TeleportDemo from './TeleportDemo.vue'
import TransitionDemo from './TransitionDemo.vue'
import VueUseDemo from './VueUseDemo.vue'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'adv-directive', label: '1. 自定义指令' },
  { id: 'adv-plugin', label: '2. 插件开发' },
  { id: 'adv-teleport', label: '3. Teleport' },
  { id: 'adv-transition', label: '4. 过渡动画' },
  { id: 'adv-vueuse', label: '5. VueUse' },
  { id: 'adv-test', label: '6. 单元测试' },
  { id: 'adv-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('adv-directive')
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
      <div class="toc-title">📑 进阶生态目录</div>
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
      <h1>🚀 模块八：进阶生态</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        掌握 Vue3 的进阶能力：自定义指令、插件、传送门、过渡动画、工具库与测试，让工程能力再上一个台阶。
      </p>

      <!-- ==================== 1. 自定义指令 ==================== -->
      <section id="adv-directive">
        <div class="section-title"><h2>1. 自定义指令</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">1.1 指令完整生命周期（7 个钩子）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            自定义指令对象可暴露 7 个钩子，与组件生命周期类似；最常用的两个是
            <code>mounted</code>（DOM 插入后，做初始化）和 <code>unmounted</code>（清理副作用）。
          </p>
          <pre v-code><code>const vDemo = {
  created(el, binding, vnode) {},                  // 绑定前（属性/事件未应用）
  beforeMount(el, binding, vnode) {},              // 插入 DOM 前
  mounted(el, binding, vnode) {},                  // ★ DOM 插入后（最常用）
  beforeUpdate(el, binding, vnode, prevVnode) {},  // 父组件更新前
  updated(el, binding, vnode, prevVnode) {},        // 父组件更新后
  beforeUnmount(el, binding, vnode) {},            // 父组件卸载前
  unmounted(el, binding, vnode) {}                 // ★ 父组件卸载后（清理）
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 指令参数、修饰符、值获取（binding 对象）</h3>
          <pre v-code><code>// 用法：v-example:arg.mod1.mod2="value"
// binding 对象包含：
//  value    —— 绑定值（"value"）
//  arg      —— 参数（"arg"）
//  modifiers—— 修饰符对象（{ mod1: true, mod2: true }）
//  oldValue —— 旧值（updated 中可用）
const vExample = {
  mounted(el, binding) {
    console.log(binding.value)      // 绑定值
    console.log(binding.arg)         // 'arg'
    console.log(binding.modifiers)   // { mod1: true, mod2: true }
  }
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 常用实战指令</h3>
          <pre v-code><code>// v-focus：自动聚焦
const vFocus = { mounted: (el: HTMLElement) =&gt; el.focus() }

// v-permission：权限控制（无权限移除元素）
const vPermission = {
  mounted(el, binding) {
    if (!hasPermission(binding.value)) el.remove()
  }
}

// v-copy：点击复制文本
const vCopy = {
  mounted(el, binding) {
    el.onclick = () =&gt; navigator.clipboard.writeText(binding.value)
  }
}

// v-lazy：图片懒加载（IntersectionObserver）
const vLazy = {
  mounted(el, binding) {
    const io = new IntersectionObserver(([e]) =&gt; {
      if (e.isIntersecting) { el.src = binding.value; io.disconnect() }
    })
    io.observe(el)
  },
  unmounted(el, binding, vnode, prevVnode) {} // 注意清理 io
}

// v-throttle：节流（高频点击限流）
const vThrottle = {
  mounted(el, binding) {
    let last = 0
    el.addEventListener('click', () =&gt; {
      const now = Date.now()
      if (now - last &gt;= binding.value) { last = now; binding.value?.() }
    })
  }
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.4 全局注册 vs 局部注册</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">方式</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">写法</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">适用</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全局注册</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>app.directive('focus', vFocus)</code></td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全项目通用（如 v-permission）</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">局部注册</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);"><code>const vFocus = {...}</code> 写在组件内</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">仅本组件使用</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 局部指令命名以 <code>v</code> 开头（如 <code>vFocus</code>），模板里用 <code>v-focus</code>。
          </p>
        </div>

        <div style="margin-top:16px;">
          <CustomDirectivesDemo />
        </div>
      </section>

      <!-- ==================== 2. 插件开发 ==================== -->
      <section id="adv-plugin" style="margin-top: 40px;">
        <div class="section-title"><h2>2. 插件开发</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">2.1 插件结构 &amp; install 函数参数</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            插件是一个带 <code>install</code> 方法的对象（或本身就是函数）。<code>install(app, options)</code>
            的 <code>app</code> 是应用实例，<code>options</code> 是 <code>app.use(plugin, options)</code> 传入的配置。
          </p>
          <pre v-code><code>// plugins/myPlugin.ts
export default {
  install(app, options) {
    // 在这里扩展整个应用
  }
}

// main.ts
import myPlugin from './plugins/myPlugin'
app.use(myPlugin, { /* options */ })</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 全局注册组件 / 指令 / 挂载方法</h3>
          <pre v-code><code>install(app, options) {
  // 1. 注册全局组件
  app.component('MyButton', MyButton)

  // 2. 注册全局指令
  app.directive('focus', { mounted(el) { el.focus() } })

  // 3. 挂载全局方法（template 通过 this.$formatDate 访问）
  app.config.globalProperties.$formatDate = (d: Date) =&gt; d.toLocaleDateString()
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 全局 provide 注入 &amp; 全局配置</h3>
          <pre v-code><code>install(app, options) {
  // 全局 provide，任意后代组件 inject 获取
  app.provide('apiBaseUrl', options.apiBaseUrl)

  // 全局配置（如注入 axios 实例）
  app.provide('http', options.http)
}

// 组件内
import { inject } from 'vue'
const http = inject('http')</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.4 封装自己的 UI 插件 / 工具插件</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">类型</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">封装内容</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">UI 插件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">一套基础组件 + 指令 + 主题，一行 app.use 接入</td>
              </tr>
              <tr>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">工具插件</td>
                <td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">全局 http 实例、格式化工具、消息提示 API</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== 3. Teleport ==================== -->
      <section id="adv-teleport" style="margin-top: 40px;">
        <div class="section-title"><h2>3. Teleport —— 传送门</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">3.1 传送原理：脱离父组件 DOM 层级</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;Teleport to="目标"&gt;</code> 把包裹的内容渲染到<strong>指定的 DOM 位置</strong>（如 <code>body</code>），
            逻辑上仍在原组件内（能访问组件状态），但 DOM 上脱离了父组件层级。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 解决 z-index 穿透 &amp; overflow 隐藏问题</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            弹窗若在组件内部渲染，常被父级 <code>overflow:hidden</code> 裁切或被低 <code>z-index</code> 遮挡。
            传送到 <code>body</code> 后，弹窗处于最外层，层级问题迎刃而解。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 动态目标 / 条件传送 / 多 Teleport</h3>
          <pre v-code><code>&lt;!-- 动态目标：绑定变量 --&gt;
&lt;Teleport :to="targetSelector"&gt; ... &lt;/Teleport&gt;

&lt;!-- 条件传送：disabled 时原位渲染，否则传送 --&gt;
&lt;Teleport to="body" :disabled="isMobile"&gt; ... &lt;/Teleport&gt;

&lt;!-- 多 Teleport 传送到同一目标：内容按顺序追加 --&gt;
&lt;Teleport to="#modals"&gt;&lt;ModalA /&gt;&lt;/Teleport&gt;
&lt;Teleport to="#modals"&gt;&lt;ModalB /&gt;&lt;/Teleport&gt;</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.4 弹窗 / 抽屉 / 全局提示标准封装方案</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            标准做法：弹窗/抽屉/Toast 组件内部用 <code>&lt;Teleport to="body"&gt;</code>，
            配合 <code>v-if</code> 或 <code>Transition</code>，对外暴露 <code>v-model</code> 控制显隐，调用方零层级烦恼。
          </p>
          <pre v-code><code>// 弹窗组件内部
&lt;Teleport to="body"&gt;
  &lt;Transition name="fade"&gt;
    &lt;div v-if="open" class="overlay" @click.self="close"&gt;
      &lt;div class="dialog"&gt;&lt;slot /&gt;&lt;/div&gt;
    &lt;/div&gt;
  &lt;/Transition&gt;
&lt;/Teleport&gt;
// 调用：&lt;MyDialog v-model="visible" /&gt;</code></pre>
        </div>

        <div style="margin-top:16px;">
          <TeleportDemo />
        </div>
      </section>

      <!-- ==================== 4. 过渡动画 ==================== -->
      <section id="adv-transition" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 过渡动画</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">4.1 Transition 的 6 个 CSS 类名执行时机</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">阶段</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">类名（name="x"）</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">时机</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);" rowspan="3">进入</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-enter-from</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">进入开始状态</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-enter-active</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">进入过程（定义 transition）</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-enter-to</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">进入结束状态</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);" rowspan="3">离开</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-leave-from</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">离开开始状态</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-leave-active</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">离开过程（定义 transition）</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">x-leave-to</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">离开结束状态</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 CSS 过渡 / CSS 动画 / JS 钩子</h3>
          <pre v-code><code>// 1) CSS 过渡（transition）
.fade-enter-active, .fade-leave-active { transition: opacity .5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

// 2) CSS 动画（animation）
.bounce-enter-active { animation: bounce-in .5s; }

// 3) JS 钩子（精细控制，如结合 GSAP）
&lt;Transition @before-enter="onBeforeEnter" @enter="onEnter" @leave="onLeave"&gt;</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 TransitionGroup 列表批量节点动画</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>&lt;TransitionGroup&gt;</code> 用于<strong>多个列表项</strong>的进入/离开/移动动画，
            必须给子项 <code>key</code>，并提供 <code>.list-move</code> 类实现"位移过渡"。
          </p>
          <pre v-code v-pre><code>&lt;TransitionGroup name="list" tag="div"&gt;
  &lt;li v-for="item in items" :key="item.id"&gt;{{ item.text }}&lt;/li&gt;
&lt;/TransitionGroup&gt;
// .list-move { transition: transform .4s; }  // 移动动画</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.4 appear 首次加载动画 &amp; 时长 / 延迟</h3>
          <pre v-code><code>// appear：元素首次渲染也播放进入动画
&lt;Transition name="fade" appear&gt; ... &lt;/Transition&gt;

// 时长 / 延迟：显式声明，避免 JS 钩子时机错乱
&lt;Transition
  type="animation"            // 以 animation 还是 transition 结束为准
  :duration="500"             // 显式动画时长
  :delay="100"                // 延迟
&gt; ... &lt;/Transition&gt;</code></pre>
        </div>

        <div style="margin-top:16px;">
          <TransitionDemo />
        </div>
      </section>

      <!-- ==================== 5. VueUse ==================== -->
      <section id="adv-vueuse" style="margin-top: 40px;">
        <div class="section-title"><h2>5. VueUse —— 组合式工具库</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">5.1 核心分类</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">分类</th>
                <th style="padding:8px 12px; text-align:left; border-bottom:1px solid var(--color-border);">代表 API</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">浏览器</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">useClipboard / useWindowSize / useEventListener</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">状态</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">useStorage / useToggle / useDark</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">DOM</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">useElementSize / useIntersectionObserver</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">动画</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">useTransition / usePreferredReducedMotion</td></tr>
              <tr><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">网络</td><td style="padding:8px 12px; border-bottom:1px solid var(--color-border);">useFetch / useWebSocket</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.2 高频必备 API</h3>
          <pre v-code><code>import {
  useStorage,      // 响应式 localStorage（自动序列化）
  useWindowSize,   // 视口宽高
  useClipboard,    // 剪贴板
  useDark,         // 暗黑模式切换
  useDebounce,      // 防抖
} from '@vueuse/core'

const name = useStorage('name', '')      // 持久化响应式
const { width } = useWindowSize()
const { text, copy } = useClipboard()
const isDark = useDark()                  // 自动同步 prefers-color-scheme</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">5.3 源码学习 &amp; 二次封装适配业务</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            VueUse 每个函数都是优秀的 composable 范例——内部用 <code>onMounted/onUnmounted</code> 管理副作用、
            用 <code>watch</code>/<code>computed</code> 保持响应式。可阅读源码学习，再<strong>二次封装</strong>
            成贴合业务的 hooks（如 <code>useUserInfo</code> 基于 <code>useStorage</code>）。
          </p>
        </div>

        <div style="margin-top:16px;">
          <VueUseDemo />
        </div>
      </section>

      <!-- ==================== 6. 单元测试 ==================== -->
      <section id="adv-test" style="margin-top: 40px;">
        <div class="section-title"><h2>6. 单元测试（Vitest + Vue Test Utils）</h2></div>

        <div class="card">
          <h3 style="margin-top:0;">6.1 Vitest 环境搭建 &amp; 用例编写规范</h3>
          <pre v-code><code>// vitest.config.ts
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',   // 组件测试需 DOM 环境
    globals: true            // 全局 describe/it/expect
  }
})</code></pre>
          <p style="font-size:13px; color:var(--color-text-dim); margin-top:8px;">
            💡 规范：一个组件一个 <code>.test.ts</code>，按"渲染 → 交互 → 断言"组织用例。
          </p>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.2 组件渲染测试 / 事件测试 / 状态测试</h3>
          <pre v-code><code>import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Counter from './Counter.vue'

describe('Counter', () => {
  // 渲染测试
  it('初始渲染包含 0', () =&gt; {
    const wrapper = mount(Counter)
    expect(wrapper.text()).toContain('0')
  })
  // 事件测试
  it('点击按钮 +1', async () =&gt; {
    const wrapper = mount(Counter)
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('1')
  })
  // 状态测试（props）
  it('正确接收 props', () =&gt; {
    const wrapper = mount(Counter, { props: { initial: 5 } })
    expect(wrapper.props('initial')).toBe(5)
  })
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">6.3 工具函数单元测试 &amp; 接口 mock 测试</h3>
          <pre v-code><code>// 工具函数：纯函数直接测
import { sum } from '@/utils/math'
it('sum(1,2) === 3', () =&gt; expect(sum(1, 2)).toBe(3))

// 接口 mock：用 vi.mock 替换模块
import { vi } from 'vitest'
vi.mock('@/api/user', () =&gt; ({
  fetchUser: vi.fn().mockResolvedValue({ id: 1, name: 'kanghua' })
}))
it('fetchUser 返回 mock 数据', async () =&gt; {
  const user = await fetchUser('1')
  expect(user.name).toBe('kanghua')
})</code></pre>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="adv-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li><strong>自定义指令</strong>只用于"直接操作 DOM"的场景（聚焦、权限、懒加载），逻辑优先用 composable</li>
            <li><strong>插件</strong>用于封装应用级能力（全局组件/方法/配置），一行 app.use 接入</li>
            <li><strong>Teleport</strong> 是弹窗/抽屉/Toast 的标准解法，彻底解决层级问题</li>
            <li><strong>VueUse</strong> 提供 200+ 开箱即用 composables，必装库</li>
            <li>动画优先用 CSS 过渡/动画，复杂场景才用 JS 钩子</li>
            <li>测试先覆盖<strong>关键逻辑与组件交互</strong>，不必追求 100% 覆盖率</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/07-typescript" class="btn btn-secondary" style="margin-right:12px;">← TS 融合</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/09-practice" class="btn btn-primary">下一模块：项目实战 →</router-link>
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
