<script setup lang="ts">
/**
 * ============================================
 *  模块十：上线与优化（1~2天）
 * ============================================
 * 学习目标：
 * - 打包优化：代码分割、Tree Shaking、压缩
 * - 环境变量 .env 多环境配置
 * - 部署到 EdgeOne Pages / Vercel / 服务器
 * - 性能分析：Lighthouse + Vue DevTools
 */

import { ref, computed } from 'vue'

// 环境变量演示
const envInfo = computed(() => ({
  MODE: import.meta.env.MODE,
  DEV: import.meta.env.DEV,
  PROD: import.meta.env.PROD,
  BASE_URL: import.meta.env.BASE_URL
}))
</script>

<template>
  <div class="module-page">
    <h1>📤 模块十：上线与优化</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      开发完成只是第一步！学习如何优化打包体积、配置环境变量、部署到云端。
    </p>

    <!-- 1. 打包优化 -->
    <section>
      <div class="section-title"><h2>1. 打包构建优化</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>生产构建命令与组成</h4>
          <pre><code># 构建命令
npm run build

# 输出目录 dist/ 的典型结构
dist/
├── index.html              ← 入口 HTML
├── assets/
│   ├── index-abc123.js     ← 主业务包
│   ├── index-abc123.css    ← 样式
│   ├── vue-vendor-xyz.js   ← Vue/Router/Pinia 公共包
│   └── module09-def789.js  ← 懒加载的路由模块
└── favicon.ico</code></pre>
        </div>

        <div class="demo-area">
          <h4>优化策略详解</h4>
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
                <td style="padding:8px 10px;">框架代码单独打包，浏览器可缓存</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Tree Shaking</strong></td>
                <td style="padding:8px 10px;">（Vite 默认开启）</td>
                <td style="padding:8px 10px;">自动移除未使用的代码</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>图片压缩</strong></td>
                <td style="padding:8px 10px;">构建前压缩</td>
                <td style="padding:8px 10px;">减少 50-80% 图片体积</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Gzip 压缩</strong></td>
                <td style="padding:8px 10px;">服务器配置</td>
                <td style="padding:8px 10px;">传输体积减少 70%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="demo-area">
          <h4>vite.config.ts 打包配置示例</h4>
          <pre><code>build: {
  // 目标浏览器
  target: 'es2020',
  // chunk 大小警告阈值（KB）
  chunkSizeWarningLimit: 500,
  rollupOptions: {
    output: {
      // 手动分包 —— 第三方依赖单独打包
      manualChunks: {
        'vue-vendor': ['vue', 'vue-router', 'pinia'],
        'ui-vendor': ['element-plus']  // 如果有 UI 库
      }
    }
  },
  // 压缩选项
  minify: 'terser',  // 或 'esbuild'（更快）
  terserOptions: {
    compress: {
      drop_console: true,    // 移除 console.log
      drop_debugger: true    // 移除 debugger
    }
  }
}</code></pre>
        </div>
      </div>
    </section>

    <!-- 2. 环境变量 -->
    <section>
      <div class="section-title"><h2>2. 环境变量 .env</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>当前运行环境</h4>
          <pre style="font-size:13px;">{{ JSON.stringify(envInfo, null, 2) }}</pre>
        </div>

        <div class="demo-area">
          <h4>多环境配置文件</h4>
          <pre><code>项目根目录下创建：

.env                  # 所有环境都加载
.env.development      # 仅 npm run dev 时加载
.env.production       # 仅 npm run build 时加载

.env 文件示例：
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_TITLE=我的应用

使用方式（代码中）：
const apiUrl = import.meta.env.VITE_API_BASE_URL

⚠️ 注意：必须以 VITE_ 开头才能在客户端代码中使用！</code></pre>
        </div>

        <div class="demo-area">
          <h4>常用场景</h4>
          <table style="width:100%; font-size:13px; border-collapse:collapse; color:var(--color-text-dim);">
            <tr style="background:var(--color-bg);">
              <th style="padding:8px; text-align:left;">变量</th>
              <th style="padding:8px; text-align:left;">开发环境</th>
              <th style="padding:8px; text-align:left;">生产环境</th>
            </tr>
            <tr><td style="padding:6px 8px;">VITE_API_BASE</td><td style="padding:6px 8px;">http://localhost:3000</td><td style="padding:6px 8px;">https://api.example.com</td></tr>
            <tr><td style="padding:6px 8px;">VITE_APP_TITLE</td><td style="padding:6px 8px;">开发-我的应用</td><td style="padding:6px 8px;">我的应用</td></tr>
            <tr><td style="padding:6px 8px;">VITE_ENABLE_MOCK</td><td style="padding:6px 8px;">true</td><td style="padding:6px 8px;">false</td></tr>
          </table>
        </div>
      </div>
    </section>

    <!-- 3. 部署上线 -->
    <section>
      <div class="section-title"><h2>3. 部署上线方案</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>方案对比</h4>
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
                <td style="padding:8px 10px;">个人项目、Demo 展示</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Nginx 服务器</strong></td>
                <td style="padding:8px 10px;">⭐⭐⭐ 中等</td>
                <td style="padding:8px 10px;">按服务器</td>
                <td style="padding:8px 10px;">企业级、需要完全控制</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;"><strong>Docker + K8s</strong></td>
                <td style="padding:8px 10px;">⭐⭐⭐⭐ 复杂</td>
                <td style="padding:8px 10px;">按资源</td>
                <td style="padding:8px 10px;">大型项目、集群部署</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="demo-area">
          <h4>EdgeOne Pages 部署（推荐）</h4>
          <pre><code># 1. 构建项目
npm run build

# 2. 在 EdgeOne Pages 控制台：
#    - 连接 Git 仓库（GitHub/GitLab）
#    - 设置构建命令：npm run build
#    - 设置输出目录：dist
#    - 点击部署，自动分配域名

# 3. 或使用 CLI 部署
npx @tencent/edgeone-pages-cli deploy</code></pre>
        </div>

        <div class="demo-area">
          <h4>Vercel 部署</h4>
          <pre><code># 1. 安装 Vercel CLI
npm i -g vercel

# 2. 部署
vercel --prod

# 3. 或直接在 vercel.com 导入 GitHub 仓库
#    - 自动检测 Vite 项目
#    - 构建命令：npm run build
#    - 输出目录：dist</code></pre>
        </div>

        <div class="demo-area">
          <h4>Nginx 部署（传统服务器）</h4>
          <pre><code># Nginx 配置示例（SPA 需要 history 模式支持）
server {
    listen 80;
    server_name example.com;
    root /var/www/my-app/dist;
    index index.html;

    # SPA 路由 fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/css application/javascript;
}</code></pre>
        </div>
      </div>
    </section>

    <!-- 4. 性能分析 -->
    <section>
      <div class="section-title"><h2>4. 性能分析与监控</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>常用性能分析工具</h4>
          <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
            <li><strong>Lighthouse</strong> —— Chrome DevTools 内置，评估性能/可访问性/SEO/最佳实践</li>
            <li><strong>Vue DevTools</strong> —— 查看组件树、Pinia 状态、路由、性能时间线</li>
            <li><strong>rollup-plugin-visualizer</strong> —— 打包体积可视化分析</li>
            <li><strong>Web Vitals</strong> —— 核心指标：LCP / FID / CLS</li>
          </ul>
        </div>

        <div class="demo-area">
          <h4>Vite 打包分析插件配置</h4>
          <pre><code>// 安装：npm i -D rollup-plugin-visualizer
// vite.config.ts
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    vue(),
    visualizer({
      open: true,             // 构建后自动打开分析页面
      gzipSize: true,         // 显示 gzip 压缩后大小
      brotliSize: true,       // 显示 brotli 压缩后大小
      filename: 'stats.html'  // 输出文件名
    })
  ]
})

// 运行 npm run build 后自动打开 stats.html 查看分析结果</code></pre>
        </div>
      </div>
    </section>

    <section>
      <div class="section-title"><h2>🎉 恭喜完成全部 10 个模块！</h2></div>
      <div class="card">
        <p style="font-size:16px; line-height:2; color:var(--color-text-dim);">
          你已完成了从<strong style="color:var(--color-primary);">零基础</strong>到<strong style="color:var(--color-warning);">能独立开发 Vue3 项目</strong>的全部学习。
        </p>
        <p style="font-size:14px; color:var(--color-text-dim); margin-top:12px;">
          建议下一步：
        </p>
        <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li>📖 阅读《Vue.js 设计与实现》深入源码原理</li>
          <li>🚀 学习 Nuxt 3 掌握 SSR 全栈开发</li>
          <li>📱 尝试 Uni-app 开发跨端小程序</li>
          <li>🔧 为 Vue 生态贡献开源项目</li>
        </ul>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/09-practice" class="btn btn-secondary" style="margin-right:12px;">← 项目实战</router-link>
      <router-link to="/" class="btn btn-primary">🏠 返回首页</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; line-height: 1.7; }
</style>
