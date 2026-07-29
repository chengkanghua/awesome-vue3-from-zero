<template>
  <div class="named-slot-box">
    <div class="ns-header">
      <slot name="header">默认标题</slot>
    </div>
    <div class="ns-body">
      <slot>默认内容</slot>
    </div>
    <div class="ns-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.named-slot-box { border:1px solid var(--color-secondary); border-radius:8px; overflow:hidden; }
.ns-header { padding:10px 16px; background:rgba(99,102,241,0.1); border-bottom:1px solid var(--color-border); }
.ns-body { padding:16px; }
.ns-footer { padding:10px 16px; border-top:1px solid var(--color-border); text-align:right; }
</style>
