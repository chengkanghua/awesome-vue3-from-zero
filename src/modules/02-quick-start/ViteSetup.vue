<script setup lang="ts">
/**
 * ============================================
 *  模块1：Vite + Vue3 环境搭建
 * ============================================
 * Vite：新一代前端构建工具，原生 ESM 驱动，极速的冷启动和 HMR
 *
 * 本模块内容：
 *   1. Vite vs Webpack 对比
 *   2. 三种创建方式（npm/pnpm/yarn）
 *   3. 项目目录结构详解（每层作用）
 *   4. main.ts createApp 挂载原理
 *   5. Vite DevServer（HMR / 端口 / 跨域代理）
 *   6. 开发环境 vs 生产环境差异
 *   7. .vue 单文件组件结构 & 编译机制
 */

import { ref } from 'vue'

/** 切换 Tab */
const activeTab = ref<'vite-intro' | 'dir-structure' | 'sfc'>('vite-intro')

// ==================== 交互演示：SFC 结构可视化 ====================
const sfcCodePart = ref<'template' | 'script' | 'style' | null>(null)
const showSfc = ref(false)

function highlightSfcPart(part: 'template' | 'script' | 'style') {
  sfcCodePart.value = part
  showSfc.value = true
}
</script>

<template>
  <div class="card">
    <!-- ========== Tab 导航 ========== -->
    <div class="tab-bar">
      <button :class="{ active: activeTab === 'vite-intro' }" @click="activeTab = 'vite-intro'">
        1.1 Vite/Webpack 对比 + 创建
      </button>
      <button :class="{ active: activeTab === 'dir-structure' }" @click="activeTab = 'dir-structure'">
        1.2 目录结构 + main.ts + DevServer
      </button>
      <button :class="{ active: activeTab === 'sfc' }" @click="activeTab = 'sfc'">
        1.3 .vue SFC + 编译机制
      </button>
    </div>

    <!-- ═══════════════════ 1.1 Vite vs Webpack ═══════════════════ -->
    <div v-if="activeTab === 'vite-intro'" class="tab-content">
      <h4>🔥 Vite vs Webpack 对比</h4>
      <table class="compare-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th>Vite</th>
            <th>Webpack</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>启动方式</strong></td>
            <td>原生 ESM，按需编译</td>
            <td>全量打包后再启动</td>
          </tr>
          <tr>
            <td><strong>冷启动速度</strong></td>
            <td class="highlight">⚡ &lt; 1s</td>
            <td>🐢 10~30s（大型项目）</td>
          </tr>
          <tr>
            <td><strong>热更新 HMR</strong></td>
            <td class="highlight">极速（毫秒级），改动即生效</td>
            <td>较慢（秒级），随项目变大衰减</td>
          </tr>
          <tr>
            <td><strong>底层引擎</strong></td>
            <td>esbuild（Go 编写）预构建</td>
            <td>JS/TS loader 链</td>
          </tr>
          <tr>
            <td><strong>生产构建</strong></td>
            <td>Rollup 打包</td>
            <td>Webpack 自身</td>
          </tr>
          <tr>
            <td><strong>配置复杂度</strong></td>
            <td class="highlight">低，开箱即用</td>
            <td>高，大量 loader / plugin</td>
          </tr>
          <tr>
            <td><strong>浏览器支持</strong></td>
            <td>现代浏览器（ESM 原生支持）</td>
            <td>兼容 IE11 等老旧浏览器</td>
          </tr>
        </tbody>
      </table>

      <div style="margin-top: 24px;">
        <h4>🛠️ 三种创建方式</h4>
        <pre v-code><code># 方式一：npm（Node 自带包管理器）
npm create vite@latest my-vue-app -- --template vue-ts

# 方式二：pnpm（速度更快，磁盘占用更小）🌟 推荐
pnpm create vite my-vue-app --template vue-ts

# 方式三：yarn
yarn create vite my-vue-app --template vue-ts

# 进入项目并启动
cd my-vue-app
npm install     # 或 pnpm install / yarn
npm run dev     # 启动开发服务器 → 浏览器打开 http://localhost:5173</code></pre>
      </div>

      <div style="margin-top: 24px;">
        <h4>📌 开发环境 vs 生产环境关键差异</h4>
        <table class="compare-table">
          <thead>
            <tr><th>特性</th><th>开发环境（npm run dev）</th><th>生产环境（npm run build）</th></tr>
          </thead>
          <tbody>
            <tr><td>模块加载</td><td>浏览器原生 ESM 按需加载</td><td>打包为单一/少量 bundle</td></tr>
            <tr><td>HMR 热更新</td><td>✅ 启用（修改即刷新）</td><td>❌ 不适用（静态文件）</td></tr>
            <tr><td>代码压缩</td><td>❌ 不压缩（方便调试）</td><td>✅ Tree-shaking + 压缩混淆</td></tr>
            <tr><td>Source Map</td><td>内联（快速定位源码行）</td><td>默认关闭（减少体积）</td></tr>
            <tr><td>vue-tsc</td><td>不运行（仅 Vite 转译）</td><td>vue-tsc --noEmit 类型检查</td></tr>
            <tr><td>部署方式</td><td>—</td><td>dist/ 目录上传到 CDN/服务器</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ═══════════════════ 1.2 目录结构 ═══════════════════ -->
    <div v-if="activeTab === 'dir-structure'" class="tab-content">
      <h4>📁 项目目录结构逐层精讲</h4>
      <div class="dir-tree">
        <pre v-code><code>my-vue-app/
├── index.html          ← 【Vite 入口】&lt;script type="module" src="/src/main.ts"&gt;
│                           Vite 从这里开始加载，不走传统 webpack html-webpack-plugin
│
├── package.json        ← 项目元信息 + 脚本 + 依赖版本
├── vite.config.ts      ← Vite 配置文件（插件/别名/代理/构建选项）
├── tsconfig.json       ← TypeScript 编译配置
├── tsconfig.node.json  ← Node 端（vite.config.ts）专用 TS 配置
│
├── public/             ← 【静态资源】不经过编译，直接复制到 dist/
│   └── favicon.ico     ← 例如：站点图标、robots.txt、不需要处理的图片
│
├── src/                ← 【源码目录】所有业务代码写在这里
│   ├── main.ts         ← 【应用入口 ★】createApp + mount，一切从这里开始
│   ├── App.vue         ← 【根组件】所有组件的最终祖先
│   ├── components/     ← 存放可复用的子组件
│   ├── router/         ← Vue Router 路由配置（页面跳转）
│   ├── stores/         ← Pinia 状态管理（全局共享数据）
│   ├── views/          ← 页面级组件（对应路由）
│   ├── modules/        ← 功能模块（按业务领域组织）
│   ├── assets/         ← 需要编译处理的静态资源（CSS/图片/字体）
│   └── env.d.ts        ← 环境变量 + Vite 客户端类型声明
│
└── env.d.ts            ← 全局类型扩充（*.vue 模块声明等）</code></pre>
      </div>

      <h4 style="margin-top: 24px;">🔑 main.ts —— createApp 链式挂载原理</h4>
      <pre v-code><code>// ===== main.ts —— Vue3 应用入口 =====
// ① 从 vue 包中导入 createApp 工厂函数
import { createApp } from 'vue'

// ② 导入根组件（所有组件的祖先）
import App from './App.vue'

// ③ 导入路由和状态管理（插件）
import router from './router'
import { createPinia } from 'pinia'

// ④ createApp() 创建应用实例 → 链式调用注册插件 → mount 挂载到 DOM
const app = createApp(App)  // 以 App.vue 为根组件创建应用

app.use(createPinia())      // 注册 Pinia（全局状态）
app.use(router)              // 注册路由（页面导航）
app.mount('#app')            // 挂载到 index.html 中的 &lt;div id="app"&gt;

// 原理：mount('#app') 会将 &lt;div id="app"&gt;&lt;/div&gt;
// 替换为 App.vue 组件渲染出的完整 DOM 树</code></pre>

      <h4 style="margin-top: 24px;">⚡ Vite DevServer 配置要点</h4>
      <pre v-code><code>// ===== vite.config.ts =====
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],   // 必须：让 Vite 能够编译 .vue 文件

  server: {
    port: 5173,       // 开发服务器端口（默认 5173）
    open: true,       // 启动后自动打开浏览器
    host: true,       // 允许局域网访问（手机/同事可访问你的 IP）

    // 跨域代理：解决开发时前后端分离的跨域问题
    proxy: {
      '/api': {
        target: 'http://localhost:3000',  // 后端服务地址
        changeOrigin: true,               // 修改请求头 Origin
        rewrite: (path) => path.replace(/^\/api/, '')  // 去掉 /api 前缀
      }
    }
    // → 前端请求 /api/users → 代理转发到 http://localhost:3000/users
  }
})</code></pre>
    </div>

    <!-- ═══════════════════ 1.3 SFC 单文件组件 ═══════════════════ -->
    <div v-if="activeTab === 'sfc'" class="tab-content">
      <h4>🧩 .vue 单文件组件（SFC）结构</h4>
      <p style="color:var(--color-text-dim); margin-bottom: 12px;">
        Vue 的核心创新：一个文件同时包含模板、逻辑、样式，点击下方三个色块查看各部分作用
      </p>

      <!-- SFC 可视化交互 -->
      <div class="sfc-demo">
        <div class="sfc-parts">
          <div class="sfc-part sfc-template"
               :class="{ active: sfcCodePart === 'template' }"
               @click="highlightSfcPart('template')">
            <strong>&lt;template&gt;</strong>
            <span>HTML 模板（视图层）</span>
          </div>
          <div class="sfc-part sfc-script"
               :class="{ active: sfcCodePart === 'script' }"
               @click="highlightSfcPart('script')">
            <strong>&lt;script setup&gt;</strong>
            <span>JS/TS 逻辑（数据+方法）</span>
          </div>
          <div class="sfc-part sfc-style"
               :class="{ active: sfcCodePart === 'style' }"
               @click="highlightSfcPart('style')">
            <strong>&lt;style scoped&gt;</strong>
            <span>CSS 样式（组件隔离）</span>
          </div>
        </div>

        <div v-if="showSfc" class="sfc-detail">
          <div v-if="sfcCodePart === 'template'" class="sfc-explain">
            <h5>📝 &lt;template&gt; —— 模板（视图）</h5>
            <ul>
              <li>写 HTML 结构，使用 <code v-pre>{{ 变量 }}</code> 插值和 Vue 指令</li>
              <li><strong>只能有一个根元素</strong>（Vue3 已放宽，支持多根 Fragment）</li>
              <li>编译时：模板 → <code>render()</code> 函数 → 虚拟 DOM → 真实 DOM</li>
            </ul>
          </div>
          <div v-if="sfcCodePart === 'script'" class="sfc-explain">
            <h5>⚙️ &lt;script setup&gt; —— 逻辑（数据+方法）</h5>
            <ul>
              <li><code>setup</code> 是 Vue3 组合式 API 的语法糖，代码更简洁</li>
              <li>顶层变量/函数 <strong>自动暴露给模板</strong>，不需要 return</li>
              <li>导入的组件 <strong>自动注册</strong>，不需要 components 选项</li>
              <li>编译时：脚本编译为 JS → 响应式 Proxy 代理 → 模板绑定</li>
            </ul>
          </div>
          <div v-if="sfcCodePart === 'style'" class="sfc-explain">
            <h5>🎨 &lt;style scoped&gt; —— 样式（CSS 隔离）</h5>
            <ul>
              <li><code>scoped</code> 属性让 CSS <strong>只作用于当前组件</strong></li>
              <li>原理：Vue 为每个元素添加唯一属性 <code>data-v-xxxxx</code></li>
              <li>支持普通 CSS、CSS Module、CSS in JS、预处理器（SCSS/Less）</li>
              <li>编译时：给选择器加 <code>[data-v-xxxxx]</code> 属性选择器</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 完整 SFC 示例代码 -->
      <h4 style="margin-top: 24px;">📄 完整 .vue 组件示例</h4>
      <pre v-code v-pre><code>&lt;script setup lang="ts"&gt;
// ===== &lt;script setup&gt;: TS/JS 逻辑 =====
import { ref } from 'vue'

// ref() 创建响应式数据，模板中自动解包
const count = ref&lt;number&gt;(0)

// 顶层函数自动暴露给模板
function increment(): void {
  count.value++  // JS 中用 .value 访问
}
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- ===== &lt;template&gt;: HTML 视图 ===== --&gt;
  &lt;div class="counter"&gt;
    &lt;p&gt;当前计数：{{ count }}&lt;/p&gt;    &lt;!-- {{ }} 插值表达式 --&gt;
    &lt;button @click="increment"&gt;+1&lt;/button&gt;  &lt;!-- @click 事件绑定 --&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;style scoped&gt;
/* ===== &lt;style scoped&gt;: 组件隔离样式 ===== */
.counter {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.counter button {
  background: #10b981;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
&lt;/style&gt;</code></pre>

      <h4 style="margin-top: 24px;">🔬 SFC 编译机制</h4>
      <table class="compare-table">
        <thead>
          <tr><th>编译阶段</th><th>处理内容</th><th>产出</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>① 解析</strong></td>
            <td>@vue/compiler-sfc 将 .vue 拆为 template / script / style 三块</td>
            <td>三个独立的代码块</td>
          </tr>
          <tr>
            <td><strong>② 编译 template</strong></td>
            <td>模板 → AST → render() 函数（h() 调用链）</td>
            <td>JS render 函数</td>
          </tr>
          <tr>
            <td><strong>③ 编译 script</strong></td>
            <td>TS → JS（esbuild / tsc），setup 语法糖展开</td>
            <td>标准 JS</td>
          </tr>
          <tr>
            <td><strong>④ 编译 style</strong></td>
            <td>scoped → 注入 data-v-xxx 属性选择器</td>
            <td>带作用域的 CSS</td>
          </tr>
          <tr>
            <td><strong>⑤ 组合</strong></td>
            <td>三块合并为一个组件对象（render + setup + styles）</td>
            <td>Vue 组件实例</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
/* ===== Tab 导航 ===== */
.tab-bar {
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  border-bottom: 2px solid var(--color-border, #e5e7eb);
}
.tab-bar button {
  padding: 8px 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-text-dim, #666);
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all 0.2s;
}
.tab-bar button.active {
  color: var(--color-primary, #10b981);
  border-bottom-color: var(--color-primary, #10b981);
  font-weight: 600;
}
.tab-content {
  animation: fadeIn 0.3s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ===== 对比表格 ===== */
.compare-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin: 12px 0;
}
.compare-table th {
  background: var(--color-bg, #f3f4f6);
  padding: 8px 12px;
  text-align: left;
  border-bottom: 2px solid var(--color-border, #e5e7eb);
  font-weight: 600;
}
.compare-table td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--color-border, #e5e7eb);
  color: var(--color-text-dim, #666);
  vertical-align: top;
}
.compare-table .highlight {
  color: var(--color-primary, #10b981);
  font-weight: 600;
}

/* ===== 目录树 ===== */
.dir-tree pre {
  font-size: 13px;
  line-height: 1.9;
  overflow-x: auto;
}

/* ===== SFC 交互演示 ===== */
.sfc-demo {
  background: var(--color-bg, #f9fafb);
  border-radius: 12px;
  padding: 20px;
}
.sfc-parts {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.sfc-part {
  flex: 1;
  min-width: 140px;
  padding: 16px;
  border-radius: 10px;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s;
  border: 2px solid transparent;
}
.sfc-part strong {
  display: block;
  margin-bottom: 4px;
  font-size: 15px;
}
.sfc-part span {
  font-size: 12px;
  opacity: 0.85;
}
.sfc-template {
  background: #ecfdf5;
  color: #065f46;
}
.sfc-script {
  background: #eff6ff;
  color: #1e40af;
}
.sfc-style {
  background: #fef3c7;
  color: #92400e;
}
.sfc-part:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.sfc-part.active {
  border-color: var(--color-primary, #10b981);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
}
.sfc-detail {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed var(--color-border, #e5e7eb);
}
.sfc-explain h5 {
  color: var(--color-primary);
  margin-bottom: 8px;
}
.sfc-explain ul {
  padding-left: 20px;
  line-height: 1.9;
  font-size: 13px;
  color: var(--color-text-dim);
}
.sfc-explain code {
  background: var(--color-bg);
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
}
</style>
