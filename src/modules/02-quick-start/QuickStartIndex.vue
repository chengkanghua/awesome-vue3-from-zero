<script setup lang="ts">
/**
 * ============================================
 *  模块二：Vue3 快速上手（2~3天）
 * ============================================
 * 学习目标：
 * - Vite 创建项目、理解目录结构
 * - 声明式渲染、模板语法
 * - 响应式核心：ref / reactive
 * - 计算属性 computed 和侦听器 watch / watchEffect
 * - Class/Style 绑定
 * - 组件生命周期钩子
 */

import { ref } from 'vue'
import ViteSetup from './ViteSetup.vue'
import TemplateDemo from './TemplateDemo.vue'
import ReactivityDemo from './ReactivityDemo.vue'
import ComputedWatchDemo from './ComputedWatchDemo.vue'
import LifecycleDemo from './LifecycleDemo.vue'
</script>

<template>
  <div class="module-page">
    <h1>⚡ 模块二：Vue3 快速上手</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      从零搭建第一个 Vue3 项目，掌握声明式渲染、响应式系统和核心 API。
      学完本模块，你就能写出简单的 Vue3 页面了！
    </p>

    <section>
      <div class="section-title"><h2>1. Vite + Vue3 环境搭建</h2></div>
      <ViteSetup />
    </section>

    <section>
      <div class="section-title"><h2>2. 模板语法 & 指令</h2></div>
      <TemplateDemo />
    </section>

    <section>
      <div class="section-title"><h2>3. 响应式核心</h2></div>
      <ReactivityDemo />
    </section>

    <section>
      <div class="section-title"><h2>4. 计算属性 & 侦听器</h2></div>
      <ComputedWatchDemo />
    </section>

    <section>
      <div class="section-title"><h2>5. 生命周期钩子</h2></div>
      <LifecycleDemo />
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li>重点理解 <strong>ref() vs reactive()</strong> 的区别和使用场景</li>
          <li>搞懂 <strong>computed 缓存 vs 方法</strong> 的区别</li>
          <li>watch 和 watchEffect 都能监听变化，<strong>先掌握 watch 为主</strong></li>
          <li>生命周期钩子记住最常用的三个：<strong>onMounted / onUpdated / onUnmounted</strong></li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/01-pre-basics" class="btn btn-secondary" style="margin-right:12px;">← 前置基础</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/03-components" class="btn btn-primary">下一模块：组件化开发 →</router-link>
    </div>
  </div>
</template>
