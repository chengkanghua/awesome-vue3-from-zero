<script setup lang="ts">
/**
 * ============================================
 *  provide / inject —— 跨层级通信
 * ============================================
 * 不需要通过 Props 一层层传递，祖先组件 provide，
 * 任意后代组件 inject 即可获取
 */

import { ref, provide, readonly } from 'vue'
import GrandChild from './GrandChild.vue'

const theme = ref('dark')
const appVersion = '1.0.0'

provide('theme', readonly(theme))
provide('appVersion', appVersion)

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>provide / inject 演示</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        祖先组件 provide 数据，后代组件 inject 获取（无需 Props 层层传递）
      </p>

      <div class="parent-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span>👆 父组件 —— 控制主题：<strong>{{ theme }}</strong></span>
          <button class="btn btn-primary" style="font-size:13px; padding:6px 12px;" @click="toggleTheme">
            切换主题
          </button>
        </div>
        <!-- 后代组件自动获取主题，无需传 Props -->
        <div class="child-box" style="padding:16px; border:1px dashed var(--color-secondary); border-radius:8px; margin-top:8px;">
          <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:8px;">中间层组件（无需接收/传递 Props）</p>
          <GrandChild />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.parent-box {
  padding: 16px;
  border: 2px dashed var(--color-primary);
  border-radius: 8px;
}
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
