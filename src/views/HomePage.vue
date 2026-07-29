<script setup lang="ts">
/**
 * ============================================
 *  App.vue —— 首页导航
 * ============================================
 * 作为整个教学项目的首页，展示 10 个模块的导航卡片
 * 点击每个模块跳转到对应的教学页面
 */

import { ref } from 'vue'

// 模块列表数据
const modules = ref([
  {
    id: 'JS',
    title: 'JavaScript 前置基础',
    path: '/01-pre-basics/js',
    emoji: '📗',
    days: '7~10 天',
    desc: 'ES2026+ 从零到精通，13 阶段完整路线：基础语法 → 异步体系 → 底层原理 → 全栈实战',
    tags: ['ES2026+', 'Promise', '原型链', '工程化']
  },
  {
    id: 'TS',
    title: 'TypeScript 前置基础',
    path: '/01-pre-basics/ts',
    emoji: '📘',
    days: '5~7 天',
    desc: 'TS7 零基础入门：类型系统 → 泛型 → 高级类型编程 → 双环境实战 → 类型体操',
    tags: ['TS7', 'Go编译器', '泛型', '类型体操']
  },
  {
    id: '02',
    title: 'Vue3 快速上手',
    path: '/02-quick-start',
    emoji: '⚡',
    days: '2~3 天',
    desc: 'Vite + 声明式渲染 + 模板语法 + 响应式核心 + 计算侦听 + 生命周期',
    tags: ['Vite', 'ref/reactive', 'v-model', 'computed', 'watch']
  },
  {
    id: '03',
    title: '组件化开发',
    path: '/03-components',
    emoji: '🧩',
    days: '3~4 天★重点',
    desc: '单文件组件、Props/Emits、插槽、v-model、provide/inject、异步组件',
    tags: ['SFC', 'Props', 'Slots', 'defineModel', 'KeepAlive']
  },
  {
    id: '04',
    title: '组合式 API & 逻辑复用',
    path: '/04-composables',
    emoji: '🪝',
    days: '2~3 天',
    desc: 'Composables 抽离复用逻辑、模板引用、工具函数、实战封装',
    tags: ['useXxx', 'toRefs', 'unref', 'useFetch']
  },
  {
    id: '05',
    title: 'Vue Router 4',
    path: '/05-router',
    emoji: '🗺️',
    days: '2~3 天',
    desc: '路由配置、动态路由、嵌套路由、导航守卫、路由元信息、懒加载',
    tags: ['Router', 'Guard', 'LazyLoad', 'Params']
  },
  {
    id: '06',
    title: 'Pinia 状态管理',
    path: '/06-pinia',
    emoji: '📦',
    days: '2~3 天',
    desc: 'Store 定义、State/Getters/Actions、持久化、购物车实战',
    tags: ['Pinia', 'Setup Store', '持久化', '模块化']
  },
  {
    id: '07',
    title: 'TypeScript 与 Vue3',
    path: '/07-typescript',
    emoji: '🔷',
    days: '2~3 天',
    desc: '.vue 类型标注、泛型、组件类型获取、Store/Route 类型扩展',
    tags: ['泛型', 'InstanceType', '声明合并']
  },
  {
    id: '08',
    title: '进阶生态',
    path: '/08-advanced',
    emoji: '🚀',
    days: '2~3 天',
    desc: '自定义指令、插件、Teleport、Transition、VueUse、测试基础',
    tags: ['指令', '插件', 'Teleport', '动画', 'Vitest']
  },
  {
    id: '09',
    title: '项目实战',
    path: '/09-practice',
    emoji: '💼',
    days: '5~7 天',
    desc: 'TodoList + 后台管理 + H5 商城，从需求分析到完整实现',
    tags: ['CRUD', '权限', '购物车', '全栈联调']
  },
  {
    id: '10',
    title: '上线与优化',
    path: '/10-deploy',
    emoji: '📤',
    days: '1~2 天',
    desc: '打包优化、代码分割、环境变量、部署上线、性能分析',
    tags: ['build', 'env', 'deploy', 'Lighthouse']
  }
])
</script>

<template>
  <div class="home">
    <!-- 顶部 Hero 区域 -->
    <header class="hero">
      <div class="container">
        <h1 class="hero-title">
          <span class="gradient-text">Awesome Vue3</span>
          <span class="subtitle">从零开始</span>
        </h1>
        <p class="hero-desc">
          基于 Vue 官方文档 + 主流培训机构大纲，精心设计的<span class="highlight">零基础系统教学项目</span>
        </p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">11</span>
            <span class="stat-label">教学模块</span>
          </div>
          <div class="stat">
            <span class="stat-num">~30</span>
            <span class="stat-label">学习天数</span>
          </div>
          <div class="stat">
            <span class="stat-num">全</span>
            <span class="stat-label">源码注释</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 模块导航卡片 -->
    <main class="container modules-grid">
      <h2 class="grid-title">📚 学习路径（点击进入）</h2>
      <div class="grid">
        <router-link
          v-for="mod in modules"
          :key="mod.id"
          :to="mod.path"
          class="module-card"
        >
          <span class="card-emoji">{{ mod.emoji }}</span>
          <div class="card-header">
            <span class="card-id">{{ mod.id }}</span>
            <span class="card-days">{{ mod.days }}</span>
          </div>
          <h3 class="card-title">{{ mod.title }}</h3>
          <p class="card-desc">{{ mod.desc }}</p>
          <div class="card-tags">
            <span v-for="tag in mod.tags" :key="tag" class="card-tag">{{ tag }}</span>
          </div>
        </router-link>
      </div>
    </main>

    <!-- 底部信息 -->
    <footer class="footer">
      <div class="container">
        <p>
          技术栈：<strong>Vue 3.4</strong> + <strong>Vite 5</strong> + <strong>TypeScript</strong> + <strong>Vue Router 4</strong> + <strong>Pinia</strong>
        </p>
        <p class="footer-tip">💡 每个模块的源码都有<strong>详尽的中文注释</strong>，从零开始，逐行解释</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ========== Hero ========== */
.hero {
  padding: 60px 0 40px;
  text-align: center;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border-bottom: 1px solid var(--color-border);
}
.hero-title {
  font-size: 48px;
  margin-bottom: 16px;
}
.gradient-text {
  background: linear-gradient(135deg, #10b981, #34d399, #6366f1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.subtitle {
  display: block;
  font-size: 24px;
  color: var(--color-text-dim);
  font-weight: 400;
  margin-top: 4px;
}
.hero-desc {
  font-size: 18px;
  color: var(--color-text-dim);
  max-width: 600px;
  margin: 0 auto 32px;
}
.highlight {
  color: var(--color-primary);
  font-weight: 600;
}
.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-num {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-primary);
}
.stat-label {
  font-size: 14px;
  color: var(--color-text-dim);
}

/* ========== Module Grid ========== */
.grid-title {
  text-align: center;
  margin: 48px 0 32px;
  font-size: 24px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}
.module-card {
  display: flex;
  flex-direction: column;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
}
.module-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(16, 185, 129, 0.15);
  text-decoration: none;
}
.module-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  opacity: 0;
  transition: opacity 0.3s;
}
.module-card:hover::before {
  opacity: 1;
}
.card-emoji {
  font-size: 36px;
  margin-bottom: 12px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.card-id {
  background: var(--color-primary);
  color: white;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 12px;
}
.card-days {
  font-size: 12px;
  color: var(--color-text-dim);
}
.card-title {
  font-size: 20px;
  margin: 4px 0 8px;
  color: var(--color-text);
}
.card-desc {
  font-size: 14px;
  color: var(--color-text-dim);
  flex: 1;
  line-height: 1.6;
}
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}
.card-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 12px;
  background: rgba(99, 102, 241, 0.15);
  color: var(--color-secondary);
  font-weight: 500;
}

/* ========== Footer ========== */
.footer {
  text-align: center;
  padding: 32px 0;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-dim);
  font-size: 14px;
  line-height: 2;
}
.footer strong {
  color: var(--color-text);
}
.footer-tip {
  color: var(--color-warning);
}

/* ========== Responsive ========== */
@media (max-width: 768px) {
  .hero-title { font-size: 32px; }
  .hero-stats { gap: 24px; }
  .stat-num { font-size: 24px; }
  .grid { grid-template-columns: 1fr; }
}
</style>
