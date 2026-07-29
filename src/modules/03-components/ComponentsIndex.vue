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

import PropsDemo from './PropsDemo.vue'
import SlotsDemo from './SlotsDemo.vue'
import VModelDemo from './VModelDemo.vue'
import ProvideInjectDemo from './ProvideInjectDemo.vue'
import DynamicAsyncDemo from './DynamicAsyncDemo.vue'
</script>

<template>
  <div class="module-page">
    <h1>🧩 模块三：组件化开发 ★重点</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      组件是 Vue 应用的基本构造块。本模块深入学习组件的各种通信方式和高级特性，
      是 Vue3 开发中最核心、最常用的部分。
    </p>

    <section>
      <div class="section-title"><h2>1. Props —— 父传子</h2></div>
      <PropsDemo />
    </section>

    <section>
      <div class="section-title"><h2>2. Slots —— 插槽</h2></div>
      <SlotsDemo />
    </section>

    <section>
      <div class="section-title"><h2>3. 组件 v-model —— 双向绑定</h2></div>
      <VModelDemo />
    </section>

    <section>
      <div class="section-title"><h2>4. provide / inject —— 跨层级通信</h2></div>
      <ProvideInjectDemo />
    </section>

    <section>
      <div class="section-title"><h2>5. 动态组件 & KeepAlive & 异步组件</h2></div>
      <DynamicAsyncDemo />
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li><strong>Props + Emits</strong> 是父子通信的基础，必须滚瓜烂熟</li>
          <li><strong>作用域插槽</strong> 是封装可复用组件的关键（比如表格、列表）</li>
          <li><strong>v-model</strong> 本质是 Props + Emit 的语法糖，其原理必须理解</li>
          <li><strong>provide/inject</strong> 适合跨层级传参，但不建议滥用（可读性下降）</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/02-quick-start" class="btn btn-secondary" style="margin-right:12px;">← 快速上手</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/04-composables" class="btn btn-primary">下一模块：组合式API →</router-link>
    </div>
  </div>
</template>
