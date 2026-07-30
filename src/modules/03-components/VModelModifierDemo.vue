<script setup lang="ts">
/**
 * VModelModifierDemo —— v-model 自定义修饰符交互演示
 */
import { ref } from 'vue'
import CapitalizeInput from './CapitalizeInput.vue'

const withMod = ref('')
const withoutMod = ref('')
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>v-model 自定义修饰符（capitalize）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        左侧带 <code>.capitalize</code> 修饰符，写入时自动首字母大写；右侧无修饰符，原样保存。
      </p>
      <div style="display:flex; gap:24px; flex-wrap:wrap;">
        <div style="flex:1; min-width:200px;">
          <p style="font-size:12px; color:var(--color-text-dim);"><code>v-model.capitalize="withMod"</code></p>
          <CapitalizeInput v-model.capitalize="withMod" />
          <p style="margin-top:6px;">父组件值：<strong>{{ withMod }}</strong></p>
        </div>
        <div style="flex:1; min-width:200px;">
          <p style="font-size:12px; color:var(--color-text-dim);"><code>v-model="withoutMod"</code></p>
          <CapitalizeInput v-model="withoutMod" />
          <p style="margin-top:6px;">父组件值：<strong>{{ withoutMod }}</strong></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
