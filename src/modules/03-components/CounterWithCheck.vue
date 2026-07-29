<script setup lang="ts">
/**
 * CounterWithCheck —— 多 v-model 演示
 */
const count = defineModel<number>('count', { required: true })
const checked = defineModel<boolean>('checked', { required: true })
</script>

<template>
  <div style="border:1px dashed var(--color-secondary); padding:12px; border-radius:8px;">
    <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:8px;">↓ CounterWithCheck 子组件 ↓</p>
    <button class="btn btn-primary" style="margin-right:8px;" @click="count--">-</button>
    <span style="font-weight:700; margin:0 8px;">{{ count }}</span>
    <button class="btn btn-primary" @click="count++">+</button>
    <label style="margin-left:16px;">
      <input type="checkbox" :checked="checked" @change="checked = ($event.target as HTMLInputElement).checked" />
      启用
    </label>
  </div>
</template>
