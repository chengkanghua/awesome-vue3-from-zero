<script setup lang="ts">
/**
 * ============================================
 *  Vite + Vue3 环境搭建说明
 * ============================================
 * 本文件展示项目是如何创建的，以及目录结构的作用
 */
</script>

<template>
  <div class="card">
    <h3>🛠️ 项目创建命令</h3>
    <pre><code># 使用 Vite 创建 Vue3 + TypeScript 项目
npm create vite@latest my-vue-app -- --template vue-ts

# 进入项目目录
cd my-vue-app

# 安装依赖
npm install

# 启动开发服务器
npm run dev</code></pre>

    <h3>📁 项目目录结构解析</h3>
    <div class="dir-tree">
      <pre><code>my-vue-app/
├── index.html          ← 入口 HTML，Vite 从这里开始
├── package.json        ← 项目配置 & 依赖列表
├── vite.config.ts      ← Vite 构建工具配置
├── tsconfig.json       ← TypeScript 配置
├── src/
│   ├── main.ts         ← 【应用入口】创建 Vue 实例并挂载
│   ├── App.vue         ← 【根组件】所有组件的根
│   ├── components/     ← 存放可复用的组件
│   ├── router/         ← Vue Router 路由配置
│   ├── stores/         ← Pinia 状态管理
│   └── assets/         ← 静态资源（CSS、图片等）
└── public/             ← 不会被编译的静态文件</code></pre>
    </div>

    <h3>🔑 核心概念速览</h3>
    <ul style="padding-left:20px; color:var(--color-text-dim); line-height:2;">
      <li><strong>Vite</strong>：极速构建工具，开发时使用原生 ESM，打包用 Rollup</li>
      <li><strong>SFC</strong>：Single File Component（单文件组件），.vue 文件包含 template、script、style</li>
      <li><strong>main.ts</strong>：一切从这里开始，createApp() → .mount('#app')</li>
      <li><strong>dev server</strong>：npm run dev 启动，支持热更新（HMR），改代码浏览器即刻更新</li>
    </ul>
  </div>
</template>

<style scoped>
.dir-tree pre {
  font-size: 13px;
  line-height: 1.8;
}
</style>
