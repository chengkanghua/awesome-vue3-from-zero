<template>
  <div class="slot-card">
    <div class="slot-card-title">📦 CardBox 组件</div>
    <div class="slot-card-body">
      <!-- 默认插槽——父组件传来的内容渲染在这里 -->
      <slot />
    </div>
  </div>
</template>

<style scoped>
.slot-card { border:1px solid var(--color-border); border-radius:8px; overflow:hidden; margin-bottom:12px; }
.slot-card-title { padding:8px 16px; background:var(--color-bg); font-weight:600; font-size:14px; border-bottom:1px solid var(--color-border); }
.slot-card-body { padding:16px; }
</style>
