<script setup lang="ts">
/**
 * ============================================
 *  组件生命周期钩子
 * ============================================
 * 生命周期钩子让你在组件的不同阶段执行代码
 * Vue3 组合式 API 的钩子都以 on 开头
 *
 * 常用顺序：onBeforeMount → onMounted → onBeforeUpdate → onUpdated → onBeforeUnmount → onUnmounted
 */

import { ref, onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted } from 'vue'

// 记录各阶段执行时间
const lifecycleLog = ref<string[]>([])
const currentTime = ref('')

function log(stage: string) {
  const time = new Date().toLocaleTimeString()
  lifecycleLog.value.push(`[${time}] ${stage}`)
  currentTime.value = time
}

// ==================== 挂载阶段 ====================
onBeforeMount(() => {
  // 组件即将挂载，此时 DOM 尚未创建
  // 一般较少使用，数据初始化在 setup 中直接做即可
  log('onBeforeMount - 即将挂载，DOM 还未创建')
})

onMounted(() => {
  // 【最常用】组件已挂载，DOM 已创建完成
  // 适合：发请求获取数据、操作 DOM、初始化第三方库
  log('onMounted - 已挂载，DOM 已创建 ✅ 可以操作 DOM 了')
})

// ==================== 更新阶段 ====================
onBeforeUpdate(() => {
  // 数据变化后、DOM 更新前
  // 较少使用，一般不需要
  log('onBeforeUpdate - 数据变化，DOM 即将更新')
})

onUpdated(() => {
  // DOM 更新完成
  // 注意：不要在 onUpdated 里修改数据，可能导致无限循环！
  log('onUpdated - DOM 已更新完成')
})

// ==================== 卸载阶段 ====================
onBeforeUnmount(() => {
  // 组件即将卸载
  // 适合：清除定时器、取消订阅、移除事件监听
  log('onBeforeUnmount - 即将卸载，清理资源')
})

onUnmounted(() => {
  // 组件已卸载
  log('onUnmounted - 已卸载')
})

// 定时器示例 —— 展示为什么需要在 onBeforeUnmount 中清理
const timerCount = ref(0)
let timerId: ReturnType<typeof setInterval> | null = null

function startTimer() {
  if (timerId) return
  timerId = setInterval(() => {
    timerCount.value++
  }, 1000)
}

onBeforeUnmount(() => {
  // 【重要】清除定时器，防止内存泄漏！
  if (timerId) {
    clearInterval(timerId)
    console.log('✅ 定时器已清除')
  }
})

// 触发更新的演示
const updateCount = ref(0)

function triggerUpdate() {
  updateCount.value++
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>1. 生命周期钩子执行日志</h4>
      <div class="result-box" style="max-height:300px; overflow-y:auto;">
        <div v-for="(line, i) in lifecycleLog" :key="i"
             style="font-size:13px; padding:2px 0;"
             :style="{ color: i < 2 ? 'var(--color-primary)' : 'var(--color-text-dim)' }">
          {{ line }}
        </div>
      </div>
    </div>

    <div class="demo-area">
      <h4>2. 定时器 + 清理 演示（onBeforeUnmount 的作用）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        组件卸载时自动清除定时器（在代码中写在 setup 里的 onBeforeUnmount）
      </p>
      <div class="result-box">
        计时器：{{ timerCount }} 秒
      </div>
      <button class="btn btn-primary" style="margin-top:8px;" @click="startTimer">启动定时器</button>
    </div>

    <div class="demo-area">
      <h4>3. 触发更新（观察 onBeforeUpdate / onUpdated）</h4>
      <button class="btn btn-secondary" @click="triggerUpdate">
        触发更新（{{ updateCount }} 次）
      </button>
    </div>

    <div class="demo-area">
      <h4>📋 生命周期速查表</h4>
      <table style="width:100%; font-size:13px; border-collapse:collapse;">
        <thead>
          <tr style="background:var(--color-bg);">
            <th style="padding:8px; text-align:left; border-bottom:1px solid var(--color-border);">阶段</th>
            <th style="padding:8px; text-align:left; border-bottom:1px solid var(--color-border);">钩子</th>
            <th style="padding:8px; text-align:left; border-bottom:1px solid var(--color-border);">常用场景</th>
          </tr>
        </thead>
        <tbody style="color:var(--color-text-dim);">
          <tr><td style="padding:6px 8px;">创建</td><td style="padding:6px 8px;">setup()</td><td style="padding:6px 8px;">初始化数据</td></tr>
          <tr><td style="padding:6px 8px;">挂载前</td><td style="padding:6px 8px;">onBeforeMount</td><td style="padding:6px 8px;">—</td></tr>
          <tr style="color:var(--color-primary);"><td style="padding:6px 8px;">挂载后</td><td style="padding:6px 8px;">onMounted</td><td style="padding:6px 8px;">★ 发请求、操作 DOM</td></tr>
          <tr><td style="padding:6px 8px;">更新前</td><td style="padding:6px 8px;">onBeforeUpdate</td><td style="padding:6px 8px;">—</td></tr>
          <tr><td style="padding:6px 8px;">更新后</td><td style="padding:6px 8px;">onUpdated</td><td style="padding:6px 8px;">DOM 更新后操作</td></tr>
          <tr style="color:var(--color-danger);"><td style="padding:6px 8px;">卸载前</td><td style="padding:6px 8px;">onBeforeUnmount</td><td style="padding:6px 8px;">★ 清除定时器、事件监听</td></tr>
          <tr><td style="padding:6px 8px;">卸载后</td><td style="padding:6px 8px;">onUnmounted</td><td style="padding:6px 8px;">—</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
