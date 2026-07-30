<script setup lang="ts">
import { inject, computed, ref } from 'vue'
import type { Ref } from 'vue'

// inject 获取祖先提供的数据（跨越多层组件）
//<Ref<string>> — 泛型，声明取出来的类型  //'theme' — 注入的 key  // ref('dark') — 默认值
const theme = inject<Ref<string>>('theme', ref('dark'))
const version = inject<string>('appVersion', 'unknown')

const cardStyle = computed(() => ({
  backgroundColor: theme.value === 'dark' ? '#1e293b' : '#f8fafc',
  color: theme.value === 'dark' ? '#e2e8f0' : '#1e293b',
  border: `2px solid ${theme.value === 'dark' ? '#334155' : '#cbd5e1'}`,
  padding: '12px',
  borderRadius: '8px',
  transition: 'all 0.3s'
}))
</script>

<template>
  <div :style="cardStyle">
    <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:4px;">↓↓ 深层后代组件 ↓↓</p>
    <p>🎨 当前主题：<strong>{{ theme }}</strong></p>
    <p>📦 应用版本：<strong>{{ version }}</strong></p>
    <p style="font-size:12px; color:var(--color-text-dim); margin-top:4px;">
      💡 主题数据跨越了两层组件，无需通过 Props 传递
    </p>
  </div>
</template>
