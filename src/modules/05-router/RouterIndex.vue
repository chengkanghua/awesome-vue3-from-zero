<script setup lang="ts">
/**
 * ============================================
 *  模块五：Vue Router 4（2~3天）
 * ============================================
 */

import { ref, computed, defineComponent, h, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'router-basic', label: '1. 路由基本概念' },
  { id: 'router-dynamic', label: '2. 动态路由与参数' },
  { id: 'router-nested', label: '3. 嵌套路由' },
  { id: 'router-navigation', label: '4. 编程式导航' },
  { id: 'router-guards', label: '5. 导航守卫' },
  { id: 'router-lazy', label: '6. 路由懒加载' },
  { id: 'router-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('router-basic')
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

// ==================== 内联演示子组件 ====================

// 当前路由信息演示
const RouterInfoDemo = defineComponent({
  setup() {
    const route = useRoute()
    const info = computed(() => ({
      path: route.path,
      name: route.name,
      // params：动态路由片段（路径的一部分），如路由配置 /user/:id，访问 /user/123 时 params = { id: '123' }
      //         —— 必须在路由表里声明，属于「路径结构」，刷新/书签后仍保留，适合标识资源（id、slug）
      params: route.params,
      // query：URL 问号后的键值对，如 /user/123?tab=profile&from=home 时 query = { tab: 'profile', from: 'home' }
      //         —— 不属于路径结构、可任意追加，刷新后仍保留，适合传「可选/筛选」参数（分页、排序、来源）
      query: route.query
    }))
    return () => h('div', { class: 'demo-area', style: 'margin-top:12px;' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '当前路由信息'),
      h('pre', { style: 'font-size:13px;' }, JSON.stringify(info.value, null, 2))
    ])
  }
})

// 编程式导航演示
const NavigationDemo = defineComponent({
  setup() {
    const router = useRouter()
    const lastAction = ref('')

    function goHome() { router.push('/'); lastAction.value = 'router.push("/") → 跳转到首页' }
    function goBack() { router.back(); lastAction.value = 'router.back() → 返回上一页' }
    function goReplace() { router.replace('/01-pre-basics'); lastAction.value = 'router.replace("/01-pre-basics") → 替换当前历史' }

    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '编程式导航 API'),
      h('div', { style: 'display:flex; gap:8px; margin-bottom:12px;' }, [
        h('button', { class: 'btn btn-primary', style: 'font-size:13px;', onClick: goHome }, 'push 跳转'),
        h('button', { class: 'btn btn-secondary', style: 'font-size:13px;', onClick: goBack }, 'back 返回'),
        h('button', { class: 'btn btn-secondary', style: 'font-size:13px;', onClick: goReplace }, 'replace 替换'),
      ]),
      lastAction.value && h('div', { class: 'result-box' }, lastAction.value),
      h('pre', { style: 'font-size:12px; margin-top:12px; color:var(--color-text-dim);' },
        'push(path)   —— 新增历史记录，可后退\nreplace(path) —— 替换当前记录，不可后退\nback()        —— 后退一页\nforward()     —— 前进一页\ngo(n)         —— 前进/后退 N 页')
    ])
  }
})

// 导航守卫演示
const GuardDemo = defineComponent({
  setup() {
    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '三种导航守卫类型'),
      h('table', {
        style: 'width:100%; font-size:13px; border-collapse:collapse; margin-bottom:12px;'
      }, [
        h('thead', {}, [
          h('tr', { style: 'background:var(--color-bg);' }, [
            h('th', { style: 'padding:8px; text-align:left; border-bottom:1px solid var(--color-border);' }, '类型'),
            h('th', { style: 'padding:8px; text-align:left; border-bottom:1px solid var(--color-border);' }, '注册位置'),
            h('th', { style: 'padding:8px; text-align:left; border-bottom:1px solid var(--color-border);' }, '典型用途')
          ])
        ]),
        h('tbody', { style: 'color:var(--color-text-dim);' }, [
          h('tr', {}, [
            h('td', { style: 'padding:6px 8px;' }, h('code', {}, 'router.beforeEach')),
            h('td', { style: 'padding:6px 8px;' }, 'router/index.ts'),
            h('td', { style: 'padding:6px 8px; color:"var(--color-primary)"' }, '★ 全局登录鉴权')
          ]),
          h('tr', {}, [
            h('td', { style: 'padding:6px 8px;' }, h('code', {}, 'beforeEnter')),
            h('td', { style: 'padding:6px 8px;' }, '路由配置中'),
            h('td', { style: 'padding:6px 8px;' }, '特定路由权限控制')
          ]),
          h('tr', {}, [
            h('td', { style: 'padding:6px 8px;' }, h('code', {}, 'onBeforeRouteUpdate')),
            h('td', { style: 'padding:6px 8px;' }, '组件内'),
            h('td', { style: 'padding:6px 8px;' }, '离开页面前提示保存')
          ])
        ])
      ]),
      h('pre', { style: 'font-size:13px;' }, `// 最常见的用法——全局登录鉴权
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})`)
    ])
  }
})
</script>

<template>
  <div class="comp-layout" :class="{ 'toc-hidden': !tocSidebarVisible }">

    <!-- ========== 左侧 TOC 目录 ========== -->
    <aside class="toc-sidebar" v-show="tocSidebarVisible">
      <div class="toc-title">📑 Vue Router 目录</div>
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
      <h1>🗺️ 模块五：Vue Router 4</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        路由是单页应用（SPA）的核心，让页面在不刷新的情况下切换。
      </p>

      <section id="router-basic">
        <div class="section-title"><h2>1. 路由基本概念</h2></div>
        <div class="card">
          <div class="demo-area">
            <h4>核心三要素</h4>
            <table style="width:100%; font-size:14px; border-collapse:collapse;">
              <thead>
                <tr style="background:var(--color-bg);">
                  <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">组件</th>
                  <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">作用</th>
                </tr>
              </thead>
              <tbody style="color:var(--color-text-dim);">
                <tr><td style="padding:8px 10px;"><code>&lt;router-link&gt;</code></td><td style="padding:8px 10px;">导航链接，to 属性指定目标路由</td></tr>
                <tr><td style="padding:8px 10px;"><code>&lt;router-view&gt;</code></td><td style="padding:8px 10px;">路由出口，匹配到的组件渲染在这里</td></tr>
                <tr><td style="padding:8px 10px;"><code>useRouter() / useRoute()</code></td><td style="padding:8px 10px;">JS 中获取路由实例和当前路由信息</td></tr>
              </tbody>
            </table>
          </div>
          <div class="demo-area">
            <h4>路由配置示例</h4>
            <pre v-code><code>import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/Home.vue') },
  { path: '/user/:id', name: 'user', component: () => import('@/views/User.vue'),
    meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})</code></pre>
          </div>
        </div>
      </section>

      <section id="router-dynamic" style="margin-top: 40px;">
        <div class="section-title"><h2>2. 动态路由与参数</h2></div>
        <div class="card">
          <div class="demo-area">
            <h4>路径参数获取方式</h4>
            <pre v-code><code>// 路由定义
{ path: '/user/:id', name: 'user', component: User }

// 在组件中获取参数
import { useRoute } from 'vue-router'
const route = useRoute()
console.log(route.params.id)   // :id 参数
console.log(route.query.page)  // ?page=1 查询参数</code></pre>
          </div>
          <RouterInfoDemo />
        </div>
      </section>

      <section id="router-nested" style="margin-top: 40px;">
        <div class="section-title"><h2>3. 嵌套路由</h2></div>
        <div class="card">
          <div class="demo-area">
            <pre v-code><code>{
  path: '/dashboard', component: DashboardLayout,
  children: [
    { path: '', component: DashboardHome },         // /dashboard
    { path: 'users', component: DashboardUsers },    // /dashboard/users
    { path: 'settings', component: DashboardSettings } // /dashboard/settings
  ]
}
// 父组件需要再放一个 &lt;router-view&gt; 渲染子路由</code></pre>
          </div>
        </div>
      </section>

      <section id="router-navigation" style="margin-top: 40px;">
        <div class="section-title"><h2>4. 编程式导航</h2></div>
        <div class="card">
            <!-- 模板里直接写变量名当标签，Vue 会把它当作组件渲染 defineComponent 返回的对象-->
          <NavigationDemo />
        </div>
      </section>

      <section id="router-guards" style="margin-top: 40px;">
        <div class="section-title"><h2>5. 导航守卫</h2></div>
        <div class="card">
          <GuardDemo />
        </div>
      </section>

      <section id="router-lazy" style="margin-top: 40px;">
        <div class="section-title"><h2>6. 路由懒加载</h2></div>
        <div class="card">
            <pre v-code><code>// 动态 import —— 代码分割，首屏提速 60%+
() => import('@/views/User.vue')

// 命名 chunk
() => import(/* webpackChunkName: "group-user" */ '@/views/User.vue')</code></pre>
        </div>
      </section>

      <section id="router-tips" style="margin-top: 40px;">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li>路由表设计是项目架构的第一步，<strong>先规划再编码</strong></li>
            <li>所有路由组件<strong>默认使用懒加载</strong></li>
            <li>导航守卫是实现<strong>登录鉴权、权限控制</strong>的关键</li>
          </ol>
        </div>
      </section>

      <div style="text-align:center; margin-top:40px;">
        <router-link to="/04-composables" class="btn btn-secondary" style="margin-right:12px;">← 组合式API</router-link>
        <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
        <router-link to="/06-pinia" class="btn btn-primary">下一模块：Pinia →</router-link>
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
pre { font-size: 13px; line-height: 1.6; }
</style>
