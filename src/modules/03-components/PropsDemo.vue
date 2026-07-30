<script setup lang="ts">
/**
 * ============================================
 *  Props + Emits 父子组件通信
 * ============================================
 * Props：父组件向子组件传递数据（单向数据流）
 * Emits：子组件向父组件发送事件
 *
 * 规则：父 → 子用 Props，子 → 父用 Emits
 */

import { ref } from 'vue'
import ChildComponent from './ChildComponent.vue'

const parentMessage = ref('来自父组件的问候！')
const childReply = ref('')
const items = ref([
  { id: 1, text: '学习 Vue3' },
  { id: 2, text: '练习组件传参' },
  { id: 3, text: '完成项目实战' }
])

function handleReply(message: string) {
  childReply.value = message
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>演示：父组件 👆</h4>
      <div class="parent-box">
        <p>父组件消息：<strong>{{ parentMessage }}</strong></p>
        <p v-if="childReply" style="color:var(--color-warning);">
          子组件回复：<strong>{{ childReply }}</strong>
        </p>value

        <!-- 传递 Props 给子组件 -->
        <ChildComponent
          :message="parentMessage"
          :items="items"
          :default-text="'这是一段默认文字'"
          @reply="handleReply"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.parent-box {
  padding: 16px;
  border: 2px dashed var(--color-primary);
  border-radius: 8px;
}
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
