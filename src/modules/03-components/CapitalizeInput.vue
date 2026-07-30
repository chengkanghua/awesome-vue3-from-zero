<script setup lang="ts">
/**
 * CapitalizeInput —— v-model 自定义修饰符演示子组件
 * 通过 defineModel 的第二个泛型声明修饰符，并在 set 中转换
 */
const [model, modifiers] = defineModel<string, 'capitalize'>({
  set(value) {
    if (modifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
    return value
  }
})
</script>

<template>
  <input class="mod-input" v-model="model" placeholder="输入内容..." />
</template>

<style scoped>
.mod-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 14px;
}
</style>
