<script setup lang="ts">
/**
 * ============================================
 *  模板引用（Template Refs）
 * ============================================
 * 使用 ref 获取 DOM 元素或组件实例的引用
 */

import { ref, onMounted, nextTick } from 'vue'

// ==================== 1. 获取 DOM 元素 ====================
// 创建一个 ref，初始值为 null
// 变量名必须和模板中 ref="xxx" 的值一致！
const inputRef = ref<HTMLInputElement | null>(null)
const displayText = ref('')

function focusInput() {
  // 通过 ref 直接访问 DOM 元素
  inputRef.value?.focus()
}

function getInputValue() {
  displayText.value = inputRef.value?.value || '(空)'
}

// ==================== 2. v-for 中的 ref ====================
const listRef = ref<(HTMLElement | null)[]>([])
const itemCount = ref(0)

onMounted(() => {
  // onMounted 后 ref 才可用
  itemCount.value = listRef.value.length
})

// ==================== 3. nextTick ====================
// 等待 DOM 更新完成后再操作
const tickMsg = ref('')

async function demonstrateNextTick() {
  tickMsg.value = '修改了数据...'
  // nextTick 确保 DOM 更新完成后再执行
  await nextTick()
  tickMsg.value = 'DOM 已更新完毕！✅'
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>1. 获取 DOM 元素引用</h4>
      <!-- ref="inputRef" 将 DOM 元素绑定到 inputRef -->
      <input ref="inputRef" placeholder="输入点东西..." style="margin-right:8px;" />
      <button class="btn btn-primary" @click="focusInput">聚焦</button>
      <button class="btn btn-secondary" @click="getInputValue" style="margin-left:8px;">获取值</button>
      <div v-if="displayText" class="result-box">输入值：{{ displayText }}</div>
    </div>

    <div class="demo-area">
      <h4>2. v-for 中的 ref</h4>
      <ul>
        <li v-for="i in 3" :key="i" :ref="el => { if (el) listRef[i-1] = el as HTMLElement }">
          列表项 {{ i }}
        </li>
      </ul>
      <p style="font-size:13px; color:var(--color-text-dim);">
        列表项数量（onMounted 后）：{{ itemCount }}
      </p>
    </div>

    <div class="demo-area">
      <h4>3. nextTick —— 等待 DOM 更新</h4>
      <button class="btn btn-primary" @click="demonstrateNextTick">演示 nextTick</button>
      <div class="result-box" style="margin-top:8px;">{{ tickMsg }}</div>
    </div>
  </div>
</template>
