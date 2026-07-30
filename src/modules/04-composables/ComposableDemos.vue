<script setup lang="ts">
/**
 * ComposableDemos —— 组合式函数四大演示
 * useCounter / useMouse / useLocalStorage / useFetch
 */
import { ref } from 'vue'
import { useCounter } from './composables/useCounter'
import { useMouse } from './composables/useMouse'
import { useLocalStorage } from './composables/useLocalStorage'
import { useFetch } from './composables/useFetch'

// ==================== useCounter 演示 ====================
// 每个组件实例调用 useCounter() 都会创建独立的闭包，互不影响
const { count: c1, increment: inc1, decrement: dec1, reset: reset1 } = useCounter()
const { count: c2, increment: inc2, decrement: dec2, reset: reset2 } = useCounter(5)

// ==================== useMouse 演示 ====================
const { x, y } = useMouse()

// ==================== useLocalStorage 演示 ====================
const name = useLocalStorage<string>('demo-name', '')
const storageCount = useLocalStorage<number>('demo-count', 0)

// ==================== useFetch 演示 ====================
const url = ref('https://jsonplaceholder.typicode.com/todos/1')
const { data, loading, error, execute } = useFetch<{
  userId: number
  id: number
  title: string
  completed: boolean
}>(url)
</script>

<template>
  <div class="demos">

    <!-- ====== useCounter ====== -->
    <div class="demo-section">
      <h4>1. useCounter —— 逻辑复用（两个组件实例独立）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        每个 <code>useCounter()</code> 返回独立的响应式状态，互不影响。
        右侧实例初始值为 5。
      </p>
      <div style="display:flex; gap:16px;">
        <div class="counter-widget">
          <span style="font-size:12px; color:var(--color-text-dim);">组件 A</span>
          <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
            <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="dec1">-</button>
            <span style="font-weight:700; font-size:20px;">{{ c1 }}</span>
            <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="inc1">+</button>
            <button class="btn btn-secondary" style="font-size:12px; padding:4px 8px;" @click="reset1">重置</button>
          </div>
        </div>
        <div class="counter-widget">
          <span style="font-size:12px; color:var(--color-text-dim);">组件 B（初始=5）</span>
          <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
            <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="dec2">-</button>
            <span style="font-weight:700; font-size:20px;">{{ c2 }}</span>
            <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="inc2">+</button>
            <button class="btn btn-secondary" style="font-size:12px; padding:4px 8px;" @click="reset2">重置</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ====== useMouse ====== -->
    <div class="demo-section">
      <h4>2. useMouse —— 追踪鼠标位置</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        在 composable 内部用 <code>onMounted</code> 注册事件、<code>onUnmounted</code> 自动清理，防止内存泄漏。
      </p>
      <div class="mouse-box">
        <span>移动鼠标试试 →</span>
        <span style="margin-left:16px; font-weight:700; color:var(--color-secondary);">
          X = {{ x }}, Y = {{ y }}
        </span>
      </div>
    </div>

    <!-- ====== useLocalStorage ====== -->
    <div class="demo-section">
      <h4>3. useLocalStorage —— 响应式持久化存储</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        数据自动同步到 localStorage，<strong>刷新页面数据依然保留</strong>。带泛型约束 + watch 深度监听。
      </p>
      <div style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <label style="font-size:13px;">名称：</label>
          <input v-model="name" placeholder="输入名称..." style="flex:1;" />
          <span style="color:var(--color-primary); font-size:13px;">{{ name || '(空)' }}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <label style="font-size:13px;">计数：</label>
          <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="storageCount--">-</button>
          <span style="font-weight:700; min-width:24px; text-align:center;">{{ storageCount }}</span>
          <button class="btn btn-primary" style="font-size:13px; padding:4px 12px;" @click="storageCount++">+</button>
        </div>
      </div>
    </div>

    <!-- ====== useFetch ====== -->
    <div class="demo-section">
      <h4>4. useFetch —— 数据请求封装</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        封装 loading/error/data 三态、<code>MaybeRefOrGetter</code> 参数可传 ref 或普通值、
        <code>immediate</code> 控制是否自动请求。
      </p>
      <button class="btn btn-primary" style="margin-bottom:10px; font-size:13px;" @click="execute">
        重新请求
      </button>
      <div v-if="loading" style="color:var(--color-text-dim);">⏳ 加载中...</div>
      <div v-else-if="error" style="color:var(--color-danger);">❌ {{ error }}</div>
      <div v-else-if="data" class="result-box">
        <div><strong>userId:</strong> {{ data.userId }}</div>
        <div><strong>id:</strong> {{ data.id }}</div>
        <div><strong>title:</strong> {{ data.title }}</div>
        <div>
          <strong>completed:</strong>
          <span :style="{ color: data.completed ? 'var(--color-primary)' : 'var(--color-danger)' }">
            {{ data.completed ? '✅ 已完成' : '❌ 未完成' }}
          </span>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.demos > .demo-section {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
}
.demos > .demo-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}
.demo-section h4 {
  color: var(--color-warning);
  margin-bottom: 8px;
}
.counter-widget {
  border: 1px dashed var(--color-border);
  padding: 12px;
  border-radius: 8px;
  flex: 1;
}
.mouse-box {
  padding: 12px;
  border: 1px dashed var(--color-secondary);
  border-radius: 8px;
  font-size: 14px;
}
</style>
