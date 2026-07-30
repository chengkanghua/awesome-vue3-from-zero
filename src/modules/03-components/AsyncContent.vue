<script setup lang="ts">
/**
 * AsyncContent —— 异步组件演示
 * 模拟一个体积较大、需要按需加载的重型组件
 * 真实场景中可能包含大量子组件、第三方库等
 */
import { ref } from 'vue'

const loadTime = new Date().toLocaleTimeString()
const typed = ref('')

// 模拟一个重型功能：实时字符计数
const charCount = ref(0)
const wordCount = ref(0)

function onInput(e: Event) {
  const val = (e.target as HTMLTextAreaElement).value
  typed.value = val
  charCount.value = val.length
  wordCount.value = val.trim() ? val.trim().split(/\s+/).length : 0
}
</script>

<template>
  <div style="color: var(--color-text);">
    <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 8px;">
      ✅ 异步组件加载成功！（加载时间：{{ loadTime }}）
    </p>
    <p style="font-size: 13px; color: var(--color-text-dim); margin-bottom: 12px;">
      这是一个模拟的"重型组件"，生产环境中类似这样的组件通过<strong>异步加载 + 代码分割</strong>
      减小首屏 Bundle 体积，用户访问时才按需加载。
    </p>

    <!-- 模拟重型组件的功能：文本分析器 -->
    <div class="async-feature">
      <label style="font-size: 13px; color: var(--color-text-dim);">📝 输入文本试试：</label>
      <textarea
        style="width: 100%; min-height: 60px; margin-top: 6px; padding: 8px;
               border: 1px solid var(--color-border); border-radius: 6px;
               font-size: 13px; resize: vertical;"
        placeholder="输入一些文字，看看这个组件提供的文本分析功能..."
        @input="onInput"
      ></textarea>
      <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 13px;">
        <span>字符数：<strong style="color: var(--color-secondary);">{{ charCount }}</strong></span>
        <span>单词数：<strong style="color: var(--color-secondary);">{{ wordCount }}</strong></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.async-feature {
  padding: 12px;
  background: var(--color-bg, #f9fafb);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}
</style>
