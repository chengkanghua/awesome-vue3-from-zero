<script setup lang="ts">
/**
 * TabReport —— 动态组件演示（数据报表）
 * 有内部计数器，用于验证 KeepAlive 是否缓存了状态
 */
import { ref } from 'vue'

const counter = ref(0)
const createdAt = new Date().toLocaleTimeString()
</script>

<template>
  <div>
    <p>📊 数据报表分析</p>
    <p style="font-size: 11px; color: var(--color-text-dim); margin-top: 4px;">
      组件创建时间：{{ createdAt }}
    </p>
    <p style="font-size: 13px; margin-top: 4px;">
      点击次数：
      <strong style="color: var(--color-primary);">{{ counter }}</strong>
    </p>
    <button
      class="btn btn-secondary"
      style="font-size: 12px; margin-top: 8px; padding: 2px 12px;"
      @click="counter++"
    >
      点我 +1
    </button>
  </div>
</template>
