<script setup lang="ts">
/**
 * ============================================
 *  模块二：Vue3 快速上手（2~3天）
 * ============================================
 * 学习目标：
 * 1. Vite 创建项目、理解目录结构、SFC 编译机制
 * 2. 声明式渲染：插值 / v-bind（数据驱动视图）
 * 3. 模板语法全集：v-if / v-show / v-for / v-on / v-model
 * 4. 响应式核心：ref / reactive / Proxy / shallowRef / readonly
 * 5. 计算属性与侦听：computed / watch / watchEffect
 * 6. 动态样式绑定：class / style 对象与数组语法
 * 7. 组合式 API 生命周期：全部钩子 + 最佳业务场景
 */

import { ref, onMounted, onBeforeUnmount } from 'vue'
import StyleDemo from './StyleDemo.vue'
import ViteSetup from './ViteSetup.vue'
import TemplateDemo from './TemplateDemo.vue'
import ReactivityDemo from './ReactivityDemo.vue'
import ComputedWatchDemo from './ComputedWatchDemo.vue'
import LifecycleDemo from './LifecycleDemo.vue'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'qs-module-1', label: '1. Vite + Vue3 环境搭建' },
  { id: 'qs-module-2', label: '2+3. 声明式渲染 + 模板语法全集' },
  { id: 'qs-module-4', label: '4. 响应式核心' },
  { id: 'qs-module-5', label: '5. 计算属性 & 侦听器' },
  { id: 'qs-module-6', label: '6. 动态样式绑定' },
  { id: 'qs-module-7', label: '7. 组合式 API 生命周期' },
  { id: 'qs-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('qs-module-1')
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
      // 顶部预留 80px（导航栏高度），底部缩减 35%（避免底部元素过早激活）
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
  <div class="qs-layout" :class="{ 'toc-hidden': !tocSidebarVisible }">
    <!-- ========== 左侧 TOC 目录 ========== -->
    <aside class="toc-sidebar" v-show="tocSidebarVisible">
      <div class="toc-title">📑 快速上手目录</div>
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
    <main class="qs-content">
      <h1>⚡ 模块二：Vue3 快速上手</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px; line-height: 1.8;">
        从零搭建第一个 Vue3 项目，全面掌握声明式渲染、响应式系统、模板语法、生命周期等核心 API。<br/>
        7 个模块、30+ 交互演示、所有代码均带注释说明。学完即可独立开发 Vue3 页面！
      </p>

      <section id="qs-module-1">
        <div class="section-title"><h2>1：Vite + Vue3 环境搭建</h2></div>
        <ViteSetup />
      </section>

      <section id="qs-module-2">
        <div class="section-title"><h2>2+3：声明式渲染 + 模板语法全集</h2></div>
        <TemplateDemo />
      </section>

      <section id="qs-module-4">
        <div class="section-title"><h2>4：响应式核心（ref / reactive / Proxy / shallowRef / readonly）</h2></div>
        <ReactivityDemo />
      </section>

      <section id="qs-module-5">
        <div class="section-title"><h2>5：计算属性 & 侦听器（computed / watch / watchEffect）</h2></div>
        <ComputedWatchDemo />
      </section>

      <section id="qs-module-6">
        <div class="section-title"><h2>6：动态样式绑定（class / style 对象与数组）</h2></div>
        <StyleDemo />
      </section>

      <section id="qs-module-7">
        <div class="section-title"><h2>7：组合式 API 生命周期（全部钩子 + 最佳业务场景）</h2></div>
        <LifecycleDemo />
      </section>

      <section id="qs-tips">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.4;">
            <li>先理解 <strong>数据驱动视图</strong> 的核心思想（声明式 vs 命令式）</li>
            <li>重点掌握 <strong>ref() vs reactive()</strong> 的区别和选型规范（优先 ref）</li>
            <li>搞懂 <strong>computed 缓存 vs methods</strong> 的区别（性能关键）</li>
            <li>区分 <strong>watch</strong>（显式指定依赖）和 <strong>watchEffect</strong>（自动追踪）的使用场景</li>
            <li>记住 <strong>onMounted</strong>（发请求/操作DOM）和 <strong>onBeforeUnmount</strong>（清理资源）</li>
            <li><strong>v-if vs v-show</strong> 根据切换频率选型（低频 v-if / 高频 v-show）</li>
            <li>动态样式优先用 <strong>computed 集中管理</strong>，模板保持简洁</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/01-pre-basics" class="btn btn-secondary" style="margin-right:12px;">← 前置基础</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/03-components" class="btn btn-primary">下一模块：组件化开发 →</router-link>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ========== 整体布局 ========== */
.qs-layout {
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
.qs-content {
  flex: 1;
  min-width: 0;
  padding: 32px 10px;
  max-width: 1100px;
}

/* ========== 响应式：窄屏隐藏 TOC ========== */
@media (max-width: 900px) {
  .qs-layout {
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
  .qs-content {
    padding: 20px 16px;
  }
}
</style>
