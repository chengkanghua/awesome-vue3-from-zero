<script setup lang="ts">
/**
 * ============================================
 *  ChildComponent —— Props/Emits 演示子组件
 * ============================================
 */

interface Props {
  message: string
  items?: { id: number; text: string }[]
  defaultText?: string
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  defaultText: '我是默认值'
})

const emit = defineEmits<{
  reply: [message: string]
}>()

function sendReply() {
  emit('reply', `收到消息"${props.message}"，这是子组件的回复！`)
}
</script>

<template>
  <div class="child-box">
    <h5 style="color:var(--color-secondary);">↓ 我是子组件 ↓</h5>
    <p>接收到父组件的消息：<strong style="color:var(--color-primary);">{{ message }}</strong></p>
    <p>默认文字：{{ defaultText }}</p>
    <div v-if="items && items.length" style="margin-top:8px;">
      <p>待办清单：</p>
      <ul style="padding-left:20px;">
        <li v-for="item in items" :key="item.id">{{ item.text }}</li>
      </ul>
    </div>
    <button class="btn btn-secondary" style="margin-top:12px; font-size:13px;" @click="sendReply">
      📤 向父组件回复
    </button>
    <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
      💡 Props 是单向数据流——子组件不能修改父组件传来的值
    </p>
  </div>
</template>

<style scoped>
.child-box {
  margin-top: 16px;
  padding: 16px;
  border: 2px dashed var(--color-secondary);
  border-radius: 8px;
  background: rgba(99, 102, 241, 0.05);
}
</style>
