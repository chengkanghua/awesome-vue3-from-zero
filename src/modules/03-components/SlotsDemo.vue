<script setup lang="ts">
/**
 * ============================================
 *  Slots —— 插槽完整演示
 * ============================================
 * 三种插槽：默认插槽、具名插槽、作用域插槽
 */

import { ref } from 'vue'
import CardBox from './CardBox.vue'
import NamedSlotPanel from './NamedSlotPanel.vue'
import ScopedSlotList from './ScopedSlotList.vue'

const userList = ref([
  { id: 1, name: '张三', role: '管理员', status: 'active' },
  { id: 2, name: '李四', role: '编辑', status: 'inactive' },
  { id: 3, name: '王五', role: '游客', status: 'active' }
])
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>1. 默认插槽 —— 把内容塞进组件</h4>
      <CardBox>
        <p>这是通过<strong>默认插槽</strong>传进来的内容！</p>
        <p style="color:var(--color-warning); font-size:13px;">任何 HTML 或组件都可以放在这里</p>
      </CardBox>
    </div>

    <div class="demo-area">
      <h4>2. 具名插槽 —— 精确填充多个位置</h4>
      <NamedSlotPanel>
        <template #header>
          <h4 style="color:var(--color-secondary); margin:0;">📋 用户管理面板</h4>
        </template>
        <template #default>
          <p>这是默认区域的内容，可以不写 #default</p>
        </template>
        <template #footer>
          <button class="btn btn-primary" style="font-size:13px; padding:6px 16px;">确认操作</button>
        </template>
      </NamedSlotPanel>
    </div>

    <div class="demo-area">
      <h4>3. 作用域插槽（★高级★）—— 子组件把数据传给父组件</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        父组件决定如何渲染子组件的数据，是封装可复用列表/表格的核心技术
      </p>
      <ScopedSlotList :items="userList">
        <template #default="{ item, index }">
          <div class="user-row" :style="{ opacity: item.status === 'inactive' ? 0.5 : 1 }">
            <span class="row-index">{{ index + 1 }}</span>
            <span class="row-name">{{ item.name }}</span>
            <span class="tag" :class="item.role === '管理员' ? 'tag-success' : ''">{{ item.role }}</span>
            <span :style="{ color: item.status === 'active' ? 'var(--color-primary)' : 'var(--color-danger)' }">
              {{ item.status === 'active' ? '🟢 在线' : '🔴 离线' }}
            </span>
          </div>
        </template>
      </ScopedSlotList>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
.user-row { display:flex; align-items:center; gap:12px; }
.row-index { width:24px; height:24px; background:var(--color-bg); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; }
.row-name { flex:1; font-weight:500; }
</style>
