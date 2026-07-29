<script setup lang="ts">
/**
 * TypeScript 前置基础 —— 独立页面
 * 包含 TypeScript 7.0 13 阶段完整教学
 */
import TypeScriptDemos from './TypeScriptDemos.vue'
</script>

<template>
  <div class="module-page">
    <h1>📘 TypeScript 7.0 零基础教学（13 阶段完整路线）🆕</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 20px; line-height: 1.8;">
      🆕 <strong>TypeScript 7.0</strong>（2026-07-08 发布）：Go 重写编译器，<strong>10 倍编译速度</strong>。
      从零开始，涵盖 TS7 全部核心特性、类型系统、工程化体系。
    </p>

    <!-- 子导航：JS / TS 切换 -->
    <div class="sub-nav">
      <router-link to="/01-pre-basics/js" class="sub-nav-item">📗 JavaScript</router-link>
      <router-link to="/01-pre-basics/ts" class="sub-nav-item active">📘 TypeScript</router-link>
    </div>

    <TypeScriptDemos />

    <!-- 底部导航 -->
    <div style="text-align: center; margin-top: 40px;">
      <router-link to="/" class="btn btn-secondary" style="margin-right: 12px;">← 返回首页</router-link>
      <router-link to="/02-quick-start" class="btn btn-primary">下一模块：Vue3 快速上手 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.sub-nav {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}
.sub-nav-item {
  padding: 6px 18px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  color: var(--color-text-dim);
  background: var(--color-bg-dim, rgba(127,127,127,0.08));
  border: 1px solid var(--color-border);
  transition: all 0.2s;
}
.sub-nav-item:hover {
  color: var(--color-text);
  background: var(--color-bg-hover);
  text-decoration: none;
}
.sub-nav-item.active {
  background: rgba(16, 185, 129, 0.15);
  color: var(--color-primary);
  border-color: var(--color-primary);
}
</style>
