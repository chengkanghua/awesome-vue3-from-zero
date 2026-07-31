<script setup lang="ts">
/**
 * ============================================
 *  模块7：组合式 API 生命周期
 * ============================================
 * Vue3 生命周期钩子：在组件不同阶段自动执行的函数
 *
 * 全部钩子（按执行顺序）：
 *   setup()           — 组件初始化（最先执行）
 *   onBeforeMount()   — 挂载前（DOM 未创建）
 *   onMounted()       — 挂载后（DOM 已创建）★ 最常用
 *   onBeforeUpdate()  — 更新前（数据变，DOM 未变）
 *   onUpdated()       — 更新后（DOM 已更新）
 *   onBeforeUnmount() — 卸载前（清理资源）★ 最重要
 *   onUnmounted()     — 卸载后（组件已销毁）
 *   onActivated()     — keep-alive 激活时
 *   onDeactivated()   — keep-alive 缓存时
 *   onErrorCaptured() — 子组件错误捕获
 */

import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
  onErrorCaptured
} from 'vue'

// ==================== 1. 生命周期日志 ====================
const lifecycleLog = ref<string[]>([])

function log(stage: string, icon: string = '📌'): void {
  const time = new Date().toLocaleTimeString('zh-CN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3  // TS7 target ES2023+ 支持
  } as any)
  lifecycleLog.value.push(`${icon} [${time}] ${stage}`)
}

// ==================== 2. 各阶段钩子注册 ====================

// --- setup() 阶段 ---
// setup() 本身是最先执行的，此时 props 已解析，但 DOM 未创建
log('setup() 开始执行 —— 初始化响应式数据', '🔧')

// --- onBeforeMount：组件即将挂载 ---
onBeforeMount(() => {
  // DOM 尚未创建，不能操作 DOM
  // 一般较少使用，数据初始化在 setup 中直接做
  log('onBeforeMount —— 即将挂载，DOM 还未创建', '⬆️')
})

// --- onMounted：组件已挂载（★ 最常用）---
onMounted(() => {
  // DOM 已创建完成，可以安全操作 DOM、发请求、初始化第三方库
  log('onMounted —— 已挂载 ✅ 可以安全操作 DOM 了', '✅')

  // 典型场景：获取后端数据
  // fetch('/api/users').then(res => res.json()).then(data => { ... })
})

// --- onBeforeUpdate：数据变化，DOM 更新前 ---
// 每次响应式数据变化且 DOM 更新之前触发
// ⚠️ 致命禁忌：绝对不能在这里修改「被模板渲染依赖」的响应式数据（如 lifecycleLog）！
//    否则会形成 更新 → 改数据 → 再更新 → 再改数据 的同步无限递归，最终 Maximum call stack size exceeded
//    所以这里只用普通变量计数 + console 输出，不碰响应式 lifecycleLog
let updateCount = 0
onBeforeUpdate(() => {
  updateCount++
  console.log(`[Lifecycle] onBeforeUpdate (#${updateCount}) —— 数据已变，DOM 即将更新`)
})

// --- onUpdated：DOM 已更新 ---
// 数据变化导致的 DOM 更新完成后触发
// ⚠️ 同样禁止在内部修改响应式数据（否则无限更新循环）。此处只 console.log，不写 lifecycleLog
onUpdated(() => {
  console.log(`[Lifecycle] onUpdated (#${updateCount}) —— DOM 已更新完成`)
})

// --- onBeforeUnmount：组件即将卸载（★ 最重要）---
onBeforeUnmount(() => {
  // 清理所有资源：定时器、事件监听、订阅、WebSocket 等
  log('onBeforeUnmount —— 即将卸载，清理资源中...', '🧹')
})

// --- onUnmounted：组件已卸载 ---
onUnmounted(() => {
  log('onUnmounted —— 组件已完全销毁', '💀')
})

// ==================== 3. 定时器清理演示 ====================
// 这是 onBeforeUnmount 最重要的使用场景
const timerCount = ref(0)
let timerId: ReturnType<typeof setInterval> | null = null

function startTimer(): void {
  if (timerId) return  // 防止重复启动
  timerId = setInterval(() => {
    timerCount.value++
  }, 1000)
  log('定时器已启动（1s/次）', '⏱️')
}

function stopTimer(): void {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
    log('定时器已手动停止', '⏹️')
  }
}

// 自动清理：组件卸载时自动清除定时器
onBeforeUnmount(() => {
  if (timerId) {
    clearInterval(timerId)
    console.log('✅ 组件卸载 → 定时器已自动清除（防止内存泄漏）')
  }
})

// ==================== 4. 触发更新演示 ====================
const updateTrigger = ref(0)

function triggerUpdate(): void {
  updateTrigger.value++
}

// ==================== 5. onErrorCaptured 错误捕获 ====================
// 捕获来自所有后代组件的错误（不包含自身）
// 返回 false 阻止错误继续向上传播
onErrorCaptured((err: Error, instance, info: string) => {
  log(`onErrorCaptured —— 捕获子组件错误: ${err.message}`, '⚠️')
  console.error('错误详情：', err, info)
  // 返回 false 阻止继续传播
  return false
})

// ==================== 6. 生命周期最佳业务场景表 ====================
const lifecycleBestPractices = [
  { hook: 'setup()', stage: '初始化', scene: '定义响应式数据、computed、方法。最早执行，没有 this。' },
  { hook: 'onBeforeMount', stage: '挂载前', scene: '几乎不用。需要服务端渲染相关逻辑时偶尔使用。' },
  { hook: 'onMounted', stage: '挂载后', scene: '★ 发起 API 请求、操作 DOM、初始化第三方库（图表/地图/富文本）、注册全局事件。' },
  { hook: 'onBeforeUpdate', stage: '更新前', scene: '极少使用。获取更新前的 DOM 状态（如滚动位置）。' },
  { hook: 'onUpdated', stage: '更新后', scene: 'DOM 更新后操作。⚠ 不要在内部修改数据（会导致循环更新）。' },
  { hook: 'onBeforeUnmount', stage: '卸载前', scene: '★ 清除定时器/事件监听/订阅/WebSocket。防止内存泄漏的核心钩子。' },
  { hook: 'onUnmounted', stage: '卸载后', scene: '组件销毁后的日志/埋点。此时 this 和 DOM 都已销毁。' },
  { hook: 'onActivated', stage: '激活', scene: '配合 &lt;KeepAlive&gt; 使用。缓存组件重新激活时触发。' },
  { hook: 'onDeactivated', stage: '缓存', scene: '配合 &lt;KeepAlive&gt; 使用。组件被缓存时触发。' },
  { hook: 'onErrorCaptured', stage: '错误', scene: '捕获后代组件错误。全局错误边界组件的基础。' },
]
</script>

<template>
  <div class="card">
    <!-- ═══════════════ 1. 生命周期日志 ═══════════════ -->
    <div class="demo-area">
      <h4>1. 生命周期执行顺序（实时日志）</h4>
      <p class="demo-note">
        组件创建、更新、销毁的全过程日志。打开控制台可观察更详细的信息
      </p>
      <div class="log-box" ref="logBox">
        <div
          v-for="(line, i) in lifecycleLog"
          :key="i"
          class="log-line"
          :class="{
            'log-setup': line.startsWith('🔧'),
            'log-mounted': line.startsWith('✅'),
            'log-update': line.startsWith('🔄') || line.startsWith('📄'),
            'log-unmount': line.startsWith('🧹') || line.startsWith('💀'),
          }"
        >
          {{ line }}
        </div>
      </div>
    </div>

    <!-- ═══════════════ 2. 定时器清理演示 ═══════════════ -->
    <div class="demo-area">
      <h4>2. onBeforeUnmount —— 定时器清理（防内存泄漏 ★）</h4>
      <p class="demo-note">
        组件卸载时不清理定时器 → 定时器继续运行 → 引用已销毁的组件数据 → 内存泄漏！
      </p>
      <div class="result-box">
        计时器：<strong>{{ timerCount }}</strong> 秒
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" @click="startTimer">启动定时器</button>
        <button class="btn btn-secondary" @click="stopTimer">手动停止</button>
      </div>
      <div class="callout" style="margin-top:12px;">
        <strong>🔑 核心代码</strong>
        <pre v-code style="font-size:13px; margin-top:4px;"><code>// 在 &lt;script setup&gt; 中直接写 onBeforeUnmount
onBeforeUnmount(() => {
  if (timerId) {
    clearInterval(timerId)  // ← 自动清理，防止内存泄漏
  }
})</code></pre>
      </div>
    </div>

    <!-- ═══════════════ 3. 更新周期演示 ═══════════════ -->
    <div class="demo-area">
      <h4>3. 触发更新 —— 观察 onBeforeUpdate / onUpdated</h4>
      <p class="demo-note">
        每次点击，数据变化 → onBeforeUpdate → 虚拟 DOM 比对 → DOM 更新 → onUpdated
      </p>
      <div class="result-box">
        更新次数：<strong>{{ updateTrigger }}</strong>
        <br/><span style="font-size:12px; color:var(--color-text-dim);">
          观察日志中 🔄 onBeforeUpdate 和 📄 onUpdated 的触发
        </span>
      </div>
      <button class="btn btn-primary" @click="triggerUpdate">
        触发更新（{{ updateTrigger }} 次）
      </button>
      <p class="demo-tip">
        ⚠️ 不要在 onUpdated 中修改响应式数据 → 会导致无限更新循环！
      </p>
    </div>

    <!-- ═══════════════ 4. 最佳业务场景表 ═══════════════ -->
    <div class="demo-area">
      <h4>4. 全部生命周期最佳业务场景表（重点面试+实战）★</h4>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead>
            <tr>
              <th style="width:18%;">钩子</th>
              <th style="width:12%;">阶段</th>
              <th>最佳业务场景</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in lifecycleBestPractices" :key="item.hook">
              <td><code>{{ item.hook }}</code></td>
              <td>{{ item.stage }}</td>
              <td>{{ item.scene }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ═══════════════ 5. onMounted vs setup 请求时机 ═══════════════ -->
    <div class="demo-area" style="border-bottom:none;">
      <h4>5. onMounted 为什么是最佳数据请求时机？</h4>
      <div class="callout callout-green">
        <strong>🔬 原理分析</strong>
        <ul style="margin-top:8px; font-size:13px; color:var(--color-text-dim); line-height:2;">
          <li>setup 在组件创建时同步执行 → 此时组件还未挂载 → 无法访问 DOM</li>
          <li>onMounted 在 DOM 创建后执行 → 可以安全操作 DOM 元素</li>
          <li>在 onMounted 中发请求 → 组件已渲染（用户看到骨架/loading）→ 数据返回后更新 → UX 更好</li>
          <li>如果用 setup 内顶层 await → 整个组件等待请求完成才渲染 → 白屏时间更长</li>
        </ul>
      </div>
      <pre v-code style="margin-top:12px; font-size:13px;"><code>// ✅ 推荐：onMounted 中发请求
onMounted(async () => {
  // 组件已渲染 → 用户看到 loading 状态
  const data = await fetch('/api/users').then(r => r.json())
  users.value = data  // 数据返回 → 自动更新视图
})

// ⚠️ 也可以用（Vue3 支持）：setup 顶层 await
// 但组件在请求完成前不渲染 → 适合 Skeleton + Suspense 场景</code></pre>
    </div>
  </div>
</template>

<style scoped>
.demo-area {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px dashed var(--color-border, #e5e7eb);
}
.demo-area h4 {
  color: var(--color-warning, #f59e0b);
  margin-bottom: 8px;
  font-size: 16px;
}
.demo-note {
  font-size: 13px;
  color: var(--color-text-dim, #666);
  margin-bottom: 8px;
  line-height: 1.8;
}
.demo-tip {
  font-size: 12px;
  color: var(--color-primary, #10b981);
  margin-top: 8px;
  line-height: 1.8;
}
.btn-row {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

/* ===== 日志盒子 ===== */
.log-box {
  background: #1e293b;
  color: #e2e8f0;
  padding: 12px 16px;
  border-radius: 8px;
  max-height: 360px;
  overflow-y: auto;
  font-family: 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
  font-size: 12px;
  line-height: 2;
}
.log-line {
  padding: 1px 0;
}
.log-setup { color: #93c5fd; }
.log-mounted { color: #6ee7b7; }
.log-update { color: #fcd34d; }
.log-unmount { color: #fca5a5; }

/* ===== callout ===== */
.callout {
  background: #eff6ff;
  border-left: 4px solid var(--color-primary, #10b981);
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.9;
  color: var(--color-text-dim);
}
.callout-green {
  background: #ecfdf5;
}

/* ===== 生命周期表格 ===== */
.lc-table-wrap {
  overflow-x: auto;
}
.lc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.lc-table th {
  background: var(--color-bg, #f3f4f6);
  padding: 8px 12px;
  text-align: left;
  border-bottom: 2px solid var(--color-border, #e5e7eb);
  font-weight: 600;
  white-space: nowrap;
}
.lc-table td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--color-border, #e5e7eb);
  color: var(--color-text-dim);
  vertical-align: top;
}
.lc-table code {
  background: var(--color-bg);
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
}
</style>
