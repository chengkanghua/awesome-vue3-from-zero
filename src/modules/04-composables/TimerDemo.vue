<script setup lang="ts">
/**
 * TimerDemo —— 定时器自动销毁演示
 */
import { ref } from 'vue'
import { useTimer } from './composables/useTimer'

// ==================== useTimer 演示 ====================
const elapsed = ref(0)

const { isRunning, start, stop, restart } = useTimer(
  () => {
    elapsed.value++
  },
  1000,   // 每秒执行一次
  false   // 不立即执行
)

function resetTimer() {
  stop()
  elapsed.value = 0
}
</script>

<template>
  <div>

    <!-- ====== 定时器 ====== -->
    <div class="demo-section">
      <h4>useTimer —— 定时器自动销毁（防内存泄漏）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        <strong>场景：轮询、倒计时、实时刷新</strong>——用 <code>useTimer</code> 封装后，
        组件卸载时自动 <code>clearInterval</code>，无需手动清理。
      </p>

      <!-- 倒计时显示 -->
      <div style="text-align:center; margin-bottom:16px;">
        <div style="font-size:48px; font-weight:700; color:var(--color-primary); font-family:monospace;">
          <!--
            String(elapsed)      : 将响应式数字 elapsed 转成字符串，避免数字类型下 padStart 报错
            .padStart(2, '0')    : 左侧补零至 2 位，例如 5 → "05"，保证倒计时始终两位显示
          -->
          {{ String(elapsed).padStart(2, '0') }}
        </div>
        <div style="font-size:13px; color:var(--color-text-dim); margin-top:4px;">秒</div>
      </div>

      <!-- 控制按钮 -->
      <div style="display:flex; gap:8px; justify-content:center;">
        <button
          class="btn"
          :class="isRunning ? 'btn-secondary' : 'btn-primary'"
          style="font-size:13px;"
          @click="start"
          :disabled="isRunning"
        >
          ▶ 开始
        </button>
        <button
          class="btn btn-secondary"
          style="font-size:13px;"
          @click="stop"
          :disabled="!isRunning"
        >
          ⏸ 暂停
        </button>
        <button
          class="btn btn-primary"
          style="font-size:13px;"
          @click="restart"
        >
          🔄 重启
        </button>
        <button
          class="btn btn-secondary"
          style="font-size:13px;"
          @click="resetTimer"
        >
          ⏹ 归零
        </button>
      </div>

      <p style="font-size:12px; color:var(--color-text-dim); margin-top:12px; text-align:center;">
        💡 切到其他页面再回来，定时器仍然运行——但如果<strong>组件本身被销毁</strong>，定时器会自动清除。
      </p>
    </div>

    <!-- ====== 代码示例 ====== -->
    <div class="code-card">
      <h4 style="color:var(--color-warning); margin:0 0 8px 0;">useTimer 源码核心逻辑</h4>
      <pre v-code><code>export function useTimer(callback, ms = 1000) {
  const isRunning = ref(false)
  let timer = null

  function start() { timer = setInterval(callback, ms) }
  function stop()  { clearInterval(timer) }

  // 组件卸载时自动执行 stop()
  onUnmounted(stop)  // ← 关键：防止内存泄漏

  return { isRunning, start, stop, restart }
}</code></pre>
    </div>

  </div>
</template>

<style scoped>
.demo-section {
  margin-bottom: 20px;
}
.demo-section h4 {
  color: var(--color-warning);
  margin-bottom: 8px;
}
.code-card {
  padding: 14px;
  background: var(--color-bg, #f9fafb);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}
.code-card pre {
  margin: 0;
  font-size: 13px;
}
</style>
