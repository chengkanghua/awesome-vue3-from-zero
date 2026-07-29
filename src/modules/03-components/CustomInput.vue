<script setup lang="ts">
/**
 * CustomInput —— v-model 子组件演示
 * defineModel() Vue 3.4+ 简化语法
 */
const model = defineModel<string>({ required: true })
</script>

<template>
  <div style="border:1px dashed var(--color-primary); padding:12px; border-radius:8px;">
    <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:8px;">↓ CustomInput 子组件 ↓</p>
    <input :value="model" @input="model = ($event.target as HTMLInputElement).value"
           placeholder="输入内容..." style="width:100%;" />
    <p style="font-size:12px; color:var(--color-text-dim); margin-top:4px;">
      子组件中的值：<strong>{{ model }}</strong>（和父组件同步）
    </p>
  </div>
</template>
