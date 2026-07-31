<script setup lang="ts">
/**
 * ============================================
 *  模块十：上线与优化（1~2天）
 * ============================================
 * 学习目标：
 * - 打包优化：代码分割、Tree Shaking、压缩、分包
 * - 环境变量 .env 多环境配置（含 TS 类型声明）
 * - 部署到 EdgeOne Pages / Vercel / Nginx
 * - 性能分析：Lighthouse + Vue DevTools + 监控
 */

import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

// 环境变量演示
const envInfo = computed(() => ({
  MODE: import.meta.env.MODE,
  DEV: import.meta.env.DEV,
  PROD: import.meta.env.PROD,
  BASE_URL: import.meta.env.BASE_URL
}))

// ==================== TOC 目录数据 ====================
interface TocItem {
  id: string
  label: string
}
const tocData: TocItem[] = [
  { id: 'dep-build', label: '1. 打包优化' },
  { id: 'dep-env', label: '2. 环境变量' },
  { id: 'dep-deploy', label: '3. 项目部署' },
  { id: 'dep-perf', label: '4. 性能分析' },
  { id: 'dep-tips', label: '💡 学习建议' },
]

// ==================== TOC 交互逻辑 ====================
const activeId = ref<string>('dep-build')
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
      <div class="toc-title">📤 上线与优化目录</div>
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
      <h1>📤 模块十：上线与优化</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px;">
        开发完成只是第一步！学会优化打包体积、配置多环境变量、把项目部署上线，并用专业工具做性能分析与监控。
      </p>

      <!-- ==================== 1. 打包优化 ==================== -->
      <section id="dep-build">
        <div class="section-title"><h2>1. 打包优化</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          打包优化的核心是<strong>减小首屏体积、提升加载速度、剔除无效代码</strong>。Vite 基于 Rollup，
          默认已开启 Tree-Shaking 与 ES 模块按需加载，我们还需要在代码分割、资源压缩、分包策略上主动优化。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">1.1 代码分割：路由懒加载（首屏减负）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            用动态 <code>import()</code> 定义路由组件，构建时会自动拆分成独立 chunk，
            只在进入该路由时才加载，首屏体积通常可减少 <strong>60%+</strong>。
          </p>
          <pre v-code><code>// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('@/views/Home.vue') },          // 懒加载
  { path: '/about', component: () => import('@/views/About.vue') },    // 拆成独立 chunk
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.2 组件懒加载（defineAsyncComponent）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            对于"重组件"或"按需弹窗"，可用 <code>defineAsyncComponent</code> 懒加载，
            配合 <code>&lt;Suspense&gt;</code> 还能显示加载占位。
          </p>
          <pre v-code><code>import { defineAsyncComponent } from 'vue'

// 异步加载图表组件（含 loading / error 兜底）
const HeavyChart = defineAsyncComponent({
  loader: () => import('./HeavyChart.vue'),
  loadingComponent: () => import('./ChartSkeleton.vue'),
  errorComponent: () => import('./ChartError.vue'),
  delay: 200,
  timeout: 5000,
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.3 Tree-Shaking：剔除死代码</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Tree-Shaking 依赖 ES Module 的静态分析，<strong>只打包被真正引用的导出</strong>。
            要点：①用 <code>import { fn } from 'lib'</code> 取代整体引入；②输出 <code>ESM</code> 格式；
            ③避免副作用代码（在 <code>package.json</code> 标注 <code>"sideEffects": false</code>）。
          </p>
          <pre v-code><code>// ✅ 良好：只引入用到的函数，未用到的被摇掉
import { debounce } from 'lodash-es'

// ❌ 不佳：引入整个库，体积大
import _ from 'lodash'</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.4 静态资源 / 图片 / 字体优化</h3>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
            <li><strong>图片</strong>：使用 <code>webp/avif</code> 格式；小图用 <code>base64</code> 或 Sprite；大图走 CDN + 懒加载（<code>loading="lazy"</code>）</li>
            <li><strong>字体</strong>：用 <code>@font-face</code> + <code>font-display: swap</code> 避免阻塞渲染；子集化只打包用到的字型</li>
            <li><strong>小资源</strong>：小于 <code>assetsInlineLimit</code>（默认 4KB）自动转 base64 内联，减少请求数</li>
          </ul>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.5 大文件分包（manualChunks）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            把不常变动的第三方库（Vue / Router / Pinia / UI 库）单独打包，
            利用浏览器长缓存；避免单包过大触发体积告警。
          </p>
          <pre v-code><code>// vite.config.ts
export default defineConfig({
  build: {
    chunkSizeWarningLimit: 500,   // 超过 500KB 告警
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          'ui-vendor': ['element-plus'],
        },
      },
    },
    minify: 'esbuild',            // 比 terser 更快（或 'terser' 压缩率更高）
  },
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">1.6 Gzip / Brotli 压缩 & 产物精简</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            构建产物用 <code>vite-plugin-compression</code> 预生成 <code>.gz</code> / <code>.br</code> 文件，
            配合服务器开启 Gzip，传输体积可减少 <strong>70%</strong>；生产构建可移除 <code>console</code> / <code>debugger</code>。
          </p>
          <pre v-code><code>// vite.config.ts
import viteCompression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    vue(),
    viteCompression({ algorithm: 'gzip', ext: '.gz' }),
    viteCompression({ algorithm: 'brotliCompress', ext: '.br' }),
  ],
  build: {
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true },
    },
  },
})</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">📊 优化策略对照表</h3>
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">策略</th>
                <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">配置位置</th>
                <th style="padding:10px; text-align:left; border-bottom:1px solid var(--color-border);">效果</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 10px;"><strong>路由懒加载</strong></td>
                <td style="padding:8px 10px;">router 配置</td>
                <td style="padding:8px 10px; color:var(--color-primary);">首屏减少 60%+ 体积</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>vendor 分包</strong></td>
                <td style="padding:8px 10px;">vite.config.ts</td>
                <td style="padding:8px 10px;">框架代码单独缓存</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Tree-Shaking</strong></td>
                <td style="padding:8px 10px;">（Vite 默认开启）</td>
                <td style="padding:8px 10px;">自动移除未使用代码</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>图片 / 字体优化</strong></td>
                <td style="padding:8px 10px;">构建前 + CDN</td>
                <td style="padding:8px 10px;">减少 50-80% 资源体积</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Gzip / Brotli</strong></td>
                <td style="padding:8px 10px;">插件 + 服务器</td>
                <td style="padding:8px 10px;">传输体积减少 70%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== 2. 环境变量 ==================== -->
      <section id="dep-env">
        <div class="section-title"><h2>2. 环境变量</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          通过 <code>.env</code> 文件区分<strong>开发 / 测试 / 生产</strong>环境，实现接口地址、开关等配置自动切换，
          无需改动业务代码。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">2.1 多环境配置文件</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            项目根目录下创建不同后缀的文件，Vite 按 <code>MODE</code> 自动加载对应配置（后者覆盖前者）。
          </p>
          <pre v-code><code>项目根目录：

.env                  # 所有环境都加载（公共配置）
.env.development      # 仅 npm run dev 时加载
.env.production       # 仅 npm run build 时加载
.env.test             # 自定义 test 模式

.env.production 示例：
VITE_API_BASE_URL=https://api.example.com
VITE_APP_TITLE=我的应用
VITE_ENABLE_MOCK=false</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.2 VITE_ 前缀规则 & TS 类型声明</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            只有以 <code>VITE_</code> 开头的变量才会暴露到客户端代码（<code>import.meta.env</code>），
            其余变量仅在 Node 侧可用。务必补充 TS 类型声明，获得类型提示与校验。
          </p>
          <pre v-code><code>// env.d.ts（项目根目录）
/// &lt;reference types="vite/client" /&gt;

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_ENABLE_MOCK: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 代码中使用（带完整类型）
const apiUrl = import.meta.env.VITE_API_BASE_URL</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.3 接口地址自动切换</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            在请求封装层读取环境变量，<strong>开发 / 测试 / 生产</strong> 自动指向不同后端，无需手动改 URL。
          </p>
          <pre v-code><code>// src/utils/request.ts
const baseURL = import.meta.env.VITE_API_BASE_URL

export function request(url: string, options?: RequestInit) {
  return fetch(baseURL + url, options)
}

// 开发环境 → http://localhost:3000/api
// 生产环境 → https://api.example.com/api
// 切换完全由 .env 文件决定</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">2.4 当前运行环境（实时）</h3>
          <pre style="font-size:13px;">{{ JSON.stringify(envInfo, null, 2) }}</pre>
          <p style="color:var(--color-text-dim); font-size:13px; margin-top:8px;">
            ⚠️ 提示：<code>import.meta.env</code> 在构建时被静态替换，生产包中不会包含 <code>.env</code> 之外的敏感信息。
          </p>
        </div>
      </section>

      <!-- ==================== 3. 项目部署 ==================== -->
      <section id="dep-deploy">
        <div class="section-title"><h2>3. 项目部署</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          部署本质就是<strong>把 <code>dist/</code> 静态产物托管出去</strong>。按规模从"零配置平台"到"自建服务器"逐级选择。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">3.1 本地打包产物</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>npm run build</code> 后生成 <code>dist/</code>，可直接用任意静态服务器托管，或交给部署平台。
          </p>
          <pre v-code><code># 本地预览构建产物（等价于生产环境）
npm run build
npm run preview          # vite 启动本地静态服务器预览 dist

# dist/ 典型结构
dist/
├── index.html              ← 入口 HTML
├── assets/
│   ├── index-abc123.js     ← 主业务包
│   ├── index-abc123.css    ← 样式
│   ├── vue-vendor-xyz.js   ← Vue/Router/Pinia 公共包
│   └── module09-def789.js  ← 懒加载路由模块
└── favicon.ico</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.2 EdgeOne Pages / Vercel 一键部署（推荐）</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            连接 Git 仓库后<strong>自动 CI/CD</strong>：push 代码即触发构建与发布，免费且自带 HTTPS、CDN。
          </p>
          <pre v-code><code># EdgeOne Pages（腾讯云）
#   控制台连接 GitHub → 构建命令：npm run build → 输出目录：dist → 部署
npx @tencent/edgeone-pages-cli deploy

# Vercel
npm i -g vercel
vercel --prod           # 或 vercel.com 直接导入仓库，自动识别 Vite</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.3 Nginx 部署 + history 模式</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            <code>createWebHistory</code> 路由需要服务器把所有路径回退到 <code>index.html</code>，
            否则刷新子路由 404。下面同时给出反向代理与静态资源缓存配置。
          </p>
          <pre v-code><code># /etc/nginx/conf.d/my-app.conf
server {
    listen 80;
    server_name example.com;
    root /var/www/my-app/dist;
    index index.html;

    # SPA history 模式：未命中文件一律回退 index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 反向代理后端 API（避免跨域）
    location /api/ {
        proxy_pass https://api.example.com/;
        proxy_set_header Host $host;
    }

    # 静态资源长缓存（文件名带 hash，可放心缓存）
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/css application/javascript;
}</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">3.4 域名绑定 / HTTPS / 缓存策略</h3>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
            <li><strong>域名</strong>：在平台/解析控制台把域名 CNAME 到部署地址，或用 Nginx 绑定 <code>server_name</code></li>
            <li><strong>HTTPS</strong>：部署平台自动签发（免费证书）；自建服务器用 <code>certbot</code> 申请 Let's Encrypt 并开启 443</li>
            <li><strong>缓存策略</strong>：带 hash 的 <code>/assets/*</code> 设永久缓存；<code>index.html</code> 设 <code>no-cache</code> 保证发版即时生效</li>
          </ul>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">📊 部署方案对比</h3>
          <table style="width:100%; font-size:13px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:10px; text-align:left;">方案</th>
                <th style="padding:10px; text-align:left;">难度</th>
                <th style="padding:10px; text-align:left;">费用</th>
                <th style="padding:10px; text-align:left;">适合</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr>
                <td style="padding:8px 10px; color:var(--color-primary);"><strong>EdgeOne Pages</strong></td>
                <td style="padding:8px 10px;">⭐ 简单</td>
                <td style="padding:8px 10px;">免费</td>
                <td style="padding:8px 10px;">★ 推荐！静态网站首选</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Vercel</strong></td>
                <td style="padding:8px 10px;">⭐ 简单</td>
                <td style="padding:8px 10px;">免费</td>
                <td style="padding:8px 10px;">个人项目、Demo</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Nginx 服务器</strong></td>
                <td style="padding:8px 10px;">⭐⭐⭐ 中等</td>
                <td style="padding:8px 10px;">按服务器</td>
                <td style="padding:8px 10px;">企业级、完全控制</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Docker + K8s</strong></td>
                <td style="padding:8px 10px;">⭐⭐⭐⭐ 复杂</td>
                <td style="padding:8px 10px;">按资源</td>
                <td style="padding:8px 10px;">大型集群部署</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== 4. 性能分析 ==================== -->
      <section id="dep-perf">
        <div class="section-title"><h2>4. 性能分析</h2></div>
        <p style="color: var(--color-text-dim); line-height: 1.9; margin-bottom: 16px;">
          上线前/后用专业工具<strong>量化性能、定位瓶颈</strong>，把"感觉卡"变成"可优化的指标"。
        </p>

        <div class="card">
          <h3 style="margin-top:0;">4.1 Vue DevTools 性能面板</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            在 DevTools 的 <strong>Performance</strong> 标签录制交互，查看<strong>组件渲染耗时、重渲染次数、事件触发</strong>，
            快速定位"哪个组件渲染太慢 / 被不必要地反复渲染"。
          </p>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
            <li>组件树：检查是否有超大组件、嵌套过深</li>
            <li>Timeline：分析 <code>setup</code> / <code>render</code> 耗时</li>
            <li>Pinia / Router 面板：辅助排查状态与路由问题</li>
          </ul>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.2 Lighthouse 全方位评分</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            Chrome DevTools 内置 Lighthouse，一键生成<strong>性能 / 可访问性 / 最佳实践 / SEO</strong> 评分。
            重点关注：首屏（FCP/LCP 时间）、白屏（TTI）、渲染阻塞（未压缩大资源、未用 CDN）。
          </p>
          <pre v-code><code># 核心 Web Vitals 指标
LCP (Largest Contentful Paint)  &lt; 2.5s  ← 最大内容渲染
FID (First Input Delay)         &lt; 100ms ← 首次交互延迟
CLS (Cumulative Layout Shift)   &lt; 0.1   ← 累计布局偏移</code></pre>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.3 三类常见问题排查</h3>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
            <li><strong>内存泄漏</strong>：未销毁的事件监听 / 定时器 / 全局订阅（务必在 <code>onBeforeUnmount</code> 清理）</li>
            <li><strong>请求冗余</strong>：重复请求、未做防抖/缓存、轮询过频（用 <code>AbortController</code> + 缓存）</li>
            <li><strong>渲染冗余</strong>：大列表未虚拟滚动、<code>v-for</code> 缺 <code>key</code>、响应式数据粒度过大（用 <code>shallowRef</code> / <code>computed</code> 收敛）</li>
          </ul>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3 style="margin-top:0;">4.4 打包体积可视化 & 长期监控</h3>
          <p style="color:var(--color-text-dim); line-height:1.8;">
            用 <code>rollup-plugin-visualizer</code> 分析每个依赖占了多少体积；线上接入监控 SDK
            （如 Web Vitals 上报、Sentry 性能采样），形成<strong>长期性能基线</strong>，回归即时告警。
          </p>
          <pre v-code><code>// vite.config.ts
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    vue(),
    visualizer({ open: true, gzipSize: true, brotliSize: true, filename: 'stats.html' }),
  ],
})
// 构建后自动打开 stats.html，按模块查看体积占比</code></pre>
        </div>
      </section>

      <!-- ==================== 学习建议 ==================== -->
      <section id="dep-tips">
        <div class="section-title"><h2>💡 学习建议</h2></div>
        <div class="card">
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li>📦 <strong>优化是渐进的</strong>：先路由懒加载 + 分包（性价比最高），再图体积压缩</li>
            <li>🔐 <strong>环境变量分层</strong>：公共配置放 <code>.env</code>，密钥绝不进 <code>VITE_</code> 体系</li>
            <li>🚀 <strong>优先托管平台</strong>：EdgeOne Pages / Vercel 自带 CI/CD 与 HTTPS，省心</li>
            <li>📉 <strong>用数据说话</strong>：Lighthouse + DevTools 量化瓶颈，再针对性优化</li>
            <li>📈 <strong>建立监控基线</strong>：线上指标持续跟踪，避免性能悄悄劣化</li>
          </ul>
          <p style="font-size:16px; line-height:2; color:var(--color-text-dim); margin-top:16px;">
            你已完成从<strong style="color:var(--color-primary);">零基础</strong>到<strong style="color:var(--color-warning);">能独立上线 Vue3 项目</strong>的全部学习！
          </p>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
            <li>📖 阅读《Vue.js 设计与实现》深入源码原理</li>
            <li>🚀 学习 Nuxt 3 掌握 SSR 全栈开发</li>
            <li>📱 尝试 Uni-app 开发跨端小程序</li>
          </ul>
        </div>

        <div style="text-align:center; margin-top:40px;">
          <router-link to="/09-practice" class="btn btn-secondary" style="margin-right:12px;">← 项目实战</router-link>
          <router-link to="/" class="btn btn-primary">🏠 返回首页</router-link>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* ========== 布局：左侧 TOC + 右侧内容 ========== */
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
.section-title { margin: 8px 0 16px; border-left: 4px solid var(--color-primary, #10b981); padding-left: 12px; }
.card {
  background: #2e394b;
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: 10px;
  padding: 18px 20px;
}
.card h3 { color: var(--color-text, #333); margin-bottom: 10px; }
pre {
  background: #1e293b;
  color: #e2e8f0;
  padding: 14px 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.7;
  margin: 8px 0;
}
code { font-family: 'Fira Code', Consolas, monospace; }
</style>
