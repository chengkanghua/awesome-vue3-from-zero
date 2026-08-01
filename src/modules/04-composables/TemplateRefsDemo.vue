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
// 用于收集 v-for 渲染出的多个 DOM 元素：
// 数组元素类型是 (HTMLElement | null)，null 对应 Vue 卸载时传给 ref 函数的空值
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
  // nextTick：等待 Vue 把这次数据变更对应的 DOM 真正刷新完成后再继续
  // 适用场景：改完数据后需要立即「读/操作」更新后的真实 DOM
  // （如读取元素尺寸 getBoundingClientRect、聚焦、滚动、初始化图表等）
  // 若只是让界面自己重渲染，模板会自动响应，无需手动 nextTick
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
        <!--
          函数式模板引用（function ref）：v-for 中收集一组元素
          · :ref 绑定的是函数，Vue 在每次挂载/更新该元素时把当前元素作为 el 传入；
            元素卸载时会再调用一次并传入 null（用于清理）
          · el => { if (el) ... }：用 if (el) 做空值保护，避免卸载时 el 为 null 报错
          · listRef[i-1] = el：v-for="i in 3" 中 i 从 1 开始（1/2/3），
            所以用 i-1 把下标映射成 0/1/2，按顺序存入数组
          · el as HTMLElement：TS 类型断言，ref 回调里 el 可能是 ComponentPublicInstance，
            此处确定是 DOM 元素，断言为 HTMLElement 以消除类型报错
          · 注意用「按索引赋值」而不是 push，否则更新时会重复 push 导致数组膨胀
        -->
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
