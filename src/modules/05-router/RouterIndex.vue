<script setup lang="ts">
/**
 * ============================================
 *  模块五：Vue Router 4（2~3天）
 * ============================================
 */

import { ref, computed, defineComponent, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'

// ==================== 内联演示子组件 ====================

// 当前路由信息演示
const RouterInfoDemo = defineComponent({
  setup() {
    const route = useRoute()
    const info = computed(() => ({
      path: route.path,
      name: route.name,
      params: route.params,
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
  <div class="module-page">
    <h1>🗺️ 模块五：Vue Router 4</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      路由是单页应用（SPA）的核心，让页面在不刷新的情况下切换。
    </p>

    <section>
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
          <pre><code>import { createRouter, createWebHistory } from 'vue-router'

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

    <section>
      <div class="section-title"><h2>2. 动态路由与参数</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>路径参数获取方式</h4>
          <pre><code>// 路由定义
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

    <section>
      <div class="section-title"><h2>3. 嵌套路由</h2></div>
      <div class="card">
        <div class="demo-area">
          <pre><code>{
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

    <section>
      <div class="section-title"><h2>4. 编程式导航</h2></div>
      <div class="card">
        <NavigationDemo />
      </div>
    </section>

    <section>
      <div class="section-title"><h2>5. 导航守卫</h2></div>
      <div class="card">
        <GuardDemo />
      </div>
    </section>

    <section>
      <div class="section-title"><h2>6. 路由懒加载</h2></div>
      <div class="card">
        <pre><code>// 动态 import —— 代码分割，首屏提速 60%+
() => import('@/views/User.vue')

// 命名 chunk
() => import(/* webpackChunkName: "group-user" */ '@/views/User.vue')</code></pre>
      </div>
    </section>

    <section>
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
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; line-height: 1.6; }
</style>
