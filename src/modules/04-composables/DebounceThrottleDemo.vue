<script setup lang="ts">
/**
 * DebounceThrottleDemo —— 防抖 & 节流演示
 */
import { ref } from 'vue'
import { useDebounce } from './composables/useDebounce'
import { useThrottle } from './composables/useThrottle'

// ==================== 防抖演示 ====================
const debounceInput = ref('')
const debounceResult = ref('')
const debounceCount = ref(0)

function saveSearch(val: string) {
  debounceResult.value = val
  debounceCount.value++
}

// 输入停止 500ms 后才触发保存
const { run: debouncedSave, cancel: cancelDebounce } = useDebounce(saveSearch, 500)

function onDebounceInput(e: Event) {
  const val = (e.target as HTMLInputElement).value
  debounceInput.value = val
  debouncedSave(val)
}

// ==================== 节流演示 ====================
const throttleCount = ref(0)
const throttleCalls = ref(0)

function onThrottledClick() {
  throttleCount.value++
}

// 最多每 1000ms 触发一次
const { run: throttledClick } = useThrottle(onThrottledClick, 1000)

function handleThrottleClick() {
  throttleCalls.value++
  throttledClick()
}
</script>

<template>
  <div class="demos">

    <!-- ====== 防抖 ====== -->
    <div class="demo-section">
      <h4>1. useDebounce —— 防抖（输入停止 500ms 后触发）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:10px;">
        <strong>场景：搜索框</strong>——用户连续输入时不发送请求，停下来 500ms 后才发。
      </p>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <label style="font-size:13px;">搜索：</label>
          <input
            :value="debounceInput"
            @input="onDebounceInput"
            placeholder="快速输入多个字试试..."
            style="flex:1;"
          />
        </div>
        <div style="display:flex; gap:16px; font-size:13px;">
          <span>已停止输入的值：<strong style="color:var(--color-primary);">{{ debounceResult || '(未触发)' }}</strong></span>
          <span>触发次数：<strong>{{ debounceCount }}</strong></span>
        </div>
      </div>
    </div>

    <!-- ====== 节流 ====== -->
    <div class="demo-section">
      <h4>2. useThrottle —— 节流（每 1000ms 最多执行一次）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:10px;">
        <strong>场景：按钮防连点</strong>——快速点击按钮，但每秒最多触发一次有效操作。
      </p>
      <div style="display:flex; align-items:center; gap:16px;">
        <button class="btn btn-primary" style="font-size:14px; padding:8px 20px;" @click="handleThrottleClick">
          疯狂点击我！
        </button>
        <div style="font-size:13px;">
          <span>实际点击：<strong>{{ throttleCalls }}</strong></span>
          <span style="margin-left:12px;">有效执行：<strong style="color:var(--color-primary);">{{ throttleCount }}</strong></span>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.demos > .demo-section {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
}
.demos > .demo-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}
.demo-section h4 {
  color: var(--color-warning);
  margin-bottom: 8px;
}
</style>
