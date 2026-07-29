<script setup lang="ts">
/**
 * ScopedSlotList —— 作用域插槽示例组件
 */
interface ListItem {
  id: number
  name: string
  role: string
  status: string
}

const props = defineProps<{ items: ListItem[] }>()
</script>

<template>
  <div class="scoped-list">
    <div v-for="(item, index) in props.items" :key="item.id" class="scoped-row">
      <slot :item="item" :index="index" />
    </div>
  </div>
</template>

<style scoped>
.scoped-list { border:1px solid var(--color-border); border-radius:8px; overflow:hidden; }
.scoped-row { padding:10px 16px; border-bottom:1px solid var(--color-border); }
.scoped-row:last-child { border-bottom:none; }
</style>
