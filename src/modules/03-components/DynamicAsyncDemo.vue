<script setup lang="ts">
/**
 * ============================================
 *  动态组件 & KeepAlive & 异步组件
 * ============================================
 * - <component :is="xxx"> 动态切换组件
 * - <KeepAlive> 缓存组件状态，避免销毁重建
 * - defineAsyncComponent() 异步加载组件，配合 Suspense
 */

import { ref, defineAsyncComponent } from 'vue'

// ==================== 动态组件 ====================
const TabA = { name: 'TabA', template: '<div>📋 这是 Tab A 的内容 —— 用户列表</div>' }
const TabB = { name: 'TabB', template: '<div>📊 这是 Tab B 的内容 —— 数据报表</div>' }
const TabC = { name: 'TabC', template: '<div>⚙️ 这是 Tab C 的内容 —— 系统设置</div>' }

const tabs = [TabA, TabB, TabC]
const activeTab = ref(TabA)
const tabIndex = ref(0)

function switchTab(index: number) {
  tabIndex.value = index
  activeTab.value = tabs[index]
}

// ==================== KeepAlive ====================
const counter = ref(0)

// ==================== 异步组件 ====================
// defineAsyncComponent 定义异步加载的组件
// 实际项目中路由懒加载就是基于此
const AsyncContent = defineAsyncComponent(() => {
  return new Promise<{ template: string }>((resolve) => {
    setTimeout(() => {
      resolve({
        template: '<div style="color:var(--color-primary);">✅ 异步组件加载成功！（模拟 1.5s 延迟）</div>'
      })
    }, 1500)
  })
})

const showAsync = ref(false)
</script>

<template>
  <div class="card">
    <!-- 1. 动态组件 -->
    <div class="demo-area">
      <h4>1. 动态组件 &lt;component :is="xxx"&gt;</h4>
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button
          v-for="(tab, i) in ['用户', '报表', '设置']"
          :key="i"
          class="btn"
          :class="tabIndex === i ? 'btn-primary' : 'btn-secondary'"
          style="font-size:13px;"
          @click="switchTab(i)"
        >
          {{ tab }}
        </button>
      </div>
      <div class="tab-content">
        <!-- component :is 根据变量动态渲染不同组件 -->
        <component :is="activeTab" />
      </div>
    </div>

    <!-- 2. KeepAlive -->
    <div class="demo-area">
      <h4>2. KeepAlive —— 保持组件状态</h4>
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button
          v-for="(tab, i) in ['用户', '报表', '设置']"
          :key="i"
          class="btn"
          :class="tabIndex === i ? 'btn-primary' : 'btn-secondary'"
          style="font-size:13px;"
          @click="switchTab(i)"
        >
          {{ tab }}
        </button>
        <button class="btn btn-secondary" style="font-size:13px;" @click="counter++">
          计数: {{ counter }}
        </button>
      </div>
      <!-- KeepAlive 包裹动态组件，切换时保留组件状态 -->
      <KeepAlive>
        <component :is="activeTab" />
      </KeepAlive>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        切换 Tab 后再切回来，<strong>组件状态保留</strong>（不会被销毁重建）
      </p>
    </div>

    <!-- 3. 异步组件 + Suspense -->
    <div class="demo-area">
      <h4>3. 异步组件 + Suspense（加载状态处理）</h4>
      <button class="btn btn-primary" @click="showAsync = !showAsync" style="margin-bottom:12px;">
        {{ showAsync ? '隐藏' : '加载' }}异步组件
      </button>
      <div v-if="showAsync" class="async-box">
        <!-- Suspense 处理异步组件加载状态 -->
        <Suspense>
          <!-- 加载完成后显示 -->
          <AsyncContent />
          <!-- 加载中显示（fallback 插槽） -->
          <template #fallback>
            <div style="display:flex; align-items:center; gap:8px; color:var(--color-text-dim);">
              <span class="spinner"></span>
              正在加载组件...
            </div>
          </template>
        </Suspense>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-content, .async-box {
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  min-height: 80px;
}
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
