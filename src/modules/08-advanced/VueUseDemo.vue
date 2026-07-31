<script setup lang="ts">
/**
 * ============================================
 *  VueUse 工具库演示
 * ============================================
 * VueUse 是一个包含 200+ 组合式函数的工具库
 * 覆盖：浏览器 API、传感器、状态、动画、时间等
 * 官网：https://vueuse.org/
 *
 * 由于本教学项目未安装 VueUse 依赖，这里用注释 + 模拟代码展示常用 API
 */

import { ref, onMounted, onUnmounted } from 'vue'

// ==================== 模拟一些 VueUse 的常用函数 ====================
// 实际使用时：npm install @vueuse/core，然后 import { useStorage, useToggle, ... }

// 模拟 useToggle —— 布尔值切换
function useToggle(initial = false) {
  const value = ref(initial)
  const toggle = (v?: boolean) => {
    value.value = v !== undefined ? v : !value.value
  }
  return [value, toggle] as const
}

// 模拟 useDark —— 暗黑模式
const [isDark, toggleDark] = useToggle(false)

// 模拟 useClipboard —— 剪贴板
function useClipboard() {
  const text = ref('')
  const copied = ref(false)
  const copy = async (str: string) => {
    try {
      await navigator.clipboard.writeText(str)
      copied.value = true
      setTimeout(() => copied.value = false, 2000)
    } catch {
      console.error('复制失败')
    }
  }
  return { text, copied, copy }
}

const { text: clipText, copied, copy: copyText } = useClipboard()

// 模拟 useDebounceFn —— 防抖函数
function useDebounceFn(fn: Function, delay = 300) {
  let timer: ReturnType<typeof setTimeout>
  return (...args: any[]) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

const searchInput = ref('')
const debouncedSearch = ref('')
const debouncedUpdate = useDebounceFn((val: string) => {
  debouncedSearch.value = val
}, 500)

function onInput(e: Event) {
  const val = (e.target as HTMLInputElement).value
  searchInput.value = val
  debouncedUpdate(val)
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>VueUse 是什么？</h4>
      <pre v-code style="font-size:13px;"><code>// 安装
npm install @vueuse/core

// 使用 —— 开箱即用的 Composables
import { useStorage, useToggle, useDark, 
         useClipboard, useDebounceFn, 
         useTitle, useMouse, useScroll } from '@vueuse/core'</code></pre>
    </div>

    <div class="demo-area">
      <h4>常用 API 速览</h4>
      <table style="width:100%; font-size:13px; border-collapse:collapse;">
        <thead>
          <tr style="background:var(--color-bg);">
            <th style="padding:8px; text-align:left;">类别</th>
            <th style="padding:8px; text-align:left;">API</th>
            <th style="padding:8px; text-align:left;">说明</th>
          </tr>
        </thead>
        <tbody style="color:var(--color-text-dim);">
          <tr><td style="padding:6px 8px;">状态</td><td style="padding:6px 8px;"><code>useStorage</code></td><td style="padding:6px 8px;">响应式 localStorage</td></tr>
          <tr><td style="padding:6px 8px;">状态</td><td style="padding:6px 8px;"><code>useToggle</code></td><td style="padding:6px 8px;">布尔值切换</td></tr>
          <tr><td style="padding:6px 8px;">状态</td><td style="padding:6px 8px;"><code>useDark</code></td><td style="padding:6px 8px;">暗黑模式切换</td></tr>
          <tr><td style="padding:6px 8px;">浏览器</td><td style="padding:6px 8px;"><code>useClipboard</code></td><td style="padding:6px 8px;">剪贴板操作</td></tr>
          <tr><td style="padding:6px 8px;">浏览器</td><td style="padding:6px 8px;"><code>useTitle</code></td><td style="padding:6px 8px;">动态修改页面标题</td></tr>
          <tr><td style="padding:6px 8px;">传感器</td><td style="padding:6px 8px;"><code>useMouse</code></td><td style="padding:6px 8px;">鼠标位置追踪</td></tr>
          <tr><td style="padding:6px 8px;">传感器</td><td style="padding:6px 8px;"><code>useScroll</code></td><td style="padding:6px 8px;">滚动位置监听</td></tr>
          <tr><td style="padding:6px 8px;">工具</td><td style="padding:6px 8px;"><code>useDebounceFn</code></td><td style="padding:6px 8px;">防抖函数</td></tr>
          <tr><td style="padding:6px 8px;">工具</td><td style="padding:6px 8px;"><code>useThrottleFn</code></td><td style="padding:6px 8px;">节流函数</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 模拟演示 -->
    <div class="demo-area">
      <h4>模拟演示（本地实现，实际用 VueUse 更简洁）</h4>

      <!-- useToggle -->
      <div style="margin-bottom:12px;">
        <strong>useToggle：</strong>
        <button class="btn" :class="isDark ? 'btn-primary' : 'btn-secondary'"
                style="font-size:13px; margin-left:8px;" @click="toggleDark()">
          {{ isDark ? '🌙 暗黑模式' : '☀️ 亮色模式' }}
        </button>
      </div>

      <!-- useClipboard -->
      <div style="margin-bottom:12px;">
        <strong>useClipboard：</strong>
        <input v-model="clipText" placeholder="要复制的内容..." style="width:200px; margin:0 8px;" />
        <button class="btn btn-primary" style="font-size:13px;" @click="copyText(clipText)">复制</button>
        <span v-if="copied" style="margin-left:8px; color:var(--color-primary);">✅ 已复制！</span>
      </div>

      <!-- useDebounceFn -->
      <div>
        <strong>useDebounceFn：</strong>
        <input :value="searchInput" @input="onInput" placeholder="输入搜索（500ms 防抖）..." style="width:250px; margin:0 8px;" />
        <span style="color:var(--color-primary);">防抖结果：{{ debouncedSearch || '(空)' }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
