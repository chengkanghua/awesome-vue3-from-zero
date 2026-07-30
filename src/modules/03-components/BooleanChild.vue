<script setup lang="ts">
/**
 * BooleanChild —— Boolean 类型 Props 演示子组件
 */
interface Props {
  disabled?: boolean
  label?: string
}
const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  label: '按钮'
})
</script>

<template>
  <button
    class="btn"
    :class="disabled ? 'btn-secondary' : 'btn-primary'"
    :disabled="disabled"
  >
    {{ label }}（disabled = {{ disabled }}）
  </button>
</template>
