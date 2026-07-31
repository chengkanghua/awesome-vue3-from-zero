<script setup lang="ts">
/**
 * ============================================
 *  动态组件 & KeepAlive & 异步组件
 * ============================================
 * - <component :is="xxx"> 动态切换组件
 * - <KeepAlive> 缓存组件状态，避免销毁重建
 * - defineAsyncComponent() 异步加载组件，配合 Suspense
 *
 * 所有演示组件均为真实 .vue 文件，贴近生产环境用法。
 */

import { ref, shallowRef, defineAsyncComponent } from 'vue'
import TabUser from './TabUser.vue'
import TabReport from './TabReport.vue'
import TabSettings from './TabSettings.vue'

// ==================== 1. 动态组件（无 KeepAlive） ====================
// 生产环境常见场景：Tab 切换、多步骤表单、仪表盘面板切换
// 每个 Tab 是一个独立的 .vue 文件，通过 import 引入
const dynamicTabs = [TabUser, TabReport, TabSettings]
// 组件定义（函数/对象）不应被 reactive 深度代理，否则触发
// "Vue received a Component that was made a reactive object" 警告。
// 用 shallowRef：只对 .value 整体替换做响应，不深层代理组件内部。
const dynamicActive = shallowRef(TabUser)
const dynamicIndex = ref(0)

function switchDynamic(index: number) {
  dynamicIndex.value = index
  dynamicActive.value = dynamicTabs[index]
}

// ==================== 2. KeepAlive（复用同一组组件定义） ====================
// 同一批 .vue 组件，只是外面包了 <KeepAlive>，效果完全不同
// 组件定义相同，但 KeepAlive 内的实例是独立的（不会和第 1 节共享状态）
const kaTabs = [TabUser, TabReport, TabSettings]
const kaActive = shallowRef(TabUser)
const kaIndex = ref(0)

function switchKA(index: number) {
  kaIndex.value = index
  kaActive.value = kaTabs[index]
}

// ==================== 3. 异步组件 —— 生产环境标准写法 ====================
// defineAsyncComponent 接收一个返回 Promise<Component> 的工厂函数
// 生产环境直接 import() 即可，打包工具会自动做代码分割（Code Splitting）
//
// 这里故意用 setTimeout 套一层，模拟 1.5 秒网络延迟，
// 让你看到 Suspense 的 fallback 加载态——真实项目去掉 setTimeout 即可：
//
//   const AsyncContent = defineAsyncComponent(() => import('./AsyncContent.vue'))
//
const AsyncContent = defineAsyncComponent(
  //       ①                  ②  ③
  (): Promise<typeof import('./AsyncContent.vue')['default']> =>
  // ④ ⑤ ⑥     ⑦            ⑧             ⑨
  //    ↑ 参数列表（无参数）
  //       ↑ 冒号后是 TS 返回类型标注
  //          ↑ 工厂函数必须返回一个 Promise<组件>

    new Promise((resolve) => {
      // ⑩ setTimeout 模拟 1.5s 网络延迟（真实项目删掉这层包装）
      setTimeout(() => {
        // ⑪ import() ES 动态导入，Vite 会单独打包这个 .vue 为独立 chunk
        resolve(import('./AsyncContent.vue').then((m) => m.default))
        //                                ⑫  .then((m) => m.default)
        //                                    import() 返回的是模块对象
        //                                    .default 取出 SFC 的默认导出（组件对象）
      }, 1500)
    })
  // 真实项目去掉 setTimeout，简化为一行：
  // const AsyncContent = defineAsyncComponent(() => import('./AsyncContent.vue'))
)

const showAsync = ref(false)
</script>

<template>
  <div class="card">

    <!-- ========== 1. 动态组件（无缓存） ========== -->
    <div class="demo-area">
      <h4>1. 动态组件 &lt;component :is="xxx"&gt;</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        根据 <code>activeTab</code> 变量动态切换渲染不同的组件。切换时<strong>旧组件销毁、新组件创建</strong>。
      </p>
      <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:8px;">
        💡 三个 Tab 是三个真实的 <code>.vue</code> 文件（TabUser/TabReport/TabSettings），通过 <code>import</code> 引入。
      </p>

      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button
          v-for="(label, i) in ['用户', '报表', '设置']"
          :key="i"
          class="btn"
          :class="dynamicIndex === i ? 'btn-primary' : 'btn-secondary'"
          style="font-size:13px;"
          @click="switchDynamic(i)"
        >
          {{ label }}
        </button>
      </div>
      <div class="tab-content">
        <component :is="dynamicActive" />
      </div>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        ⚠️ 先点几次按钮增加计数，再切换到其他 Tab，回来时<strong>计数会重置 + 创建时间会变</strong>（组件被销毁重建了）
      </p>
    </div>

    <!-- ========== 2. KeepAlive —— 保持组件状态 ========== -->
    <div class="demo-area">
      <h4>2. KeepAlive —— 缓存组件状态</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        用 <code>&lt;KeepAlive&gt;</code> 包裹动态组件，切换时<strong>组件被缓存而非销毁</strong>，状态完整保留。
        和上面是<strong>同一批 .vue 组件</strong>，只是多包了一层 KeepAlive。
      </p>

      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button
          v-for="(label, i) in ['用户', '报表', '设置']"
          :key="i"
          class="btn"
          :class="kaIndex === i ? 'btn-primary' : 'btn-secondary'"
          style="font-size:13px;"
          @click="switchKA(i)"
        >
          {{ label }}
        </button>
      </div>
      <div class="tab-content">
        <KeepAlive>
          <component :is="kaActive" />
        </KeepAlive>
      </div>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        ✅ 先点几次按钮增加计数，切换到其他 Tab 再切回来——<strong>计数和创建时间都保留</strong>！
        对比上面第 1 节，直观感受 KeepAlive 的缓存效果。
      </p>
    </div>

    <!-- ========== 3. 异步组件 + Suspense ========== -->
    <div class="demo-area">
      <h4>3. 异步组件 + Suspense（#fallback = 加载中占位）</h4>

      <!-- 生产环境标准写法 -->
      <div class="code-note">
        <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:4px;">
          📌 <strong>生产环境标准写法</strong>（去掉模拟延迟）：
        </p>
        <pre v-code><code>// 异步加载 —— 打包工具会自动做代码分割
import { defineAsyncComponent } from 'vue'

const AsyncContent = defineAsyncComponent(
  () => import('./AsyncContent.vue')
  //    ↑ 动态 import，Vite/Webpack 自动拆出 chunk
)</code></pre>
      </div>

      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        <code>&lt;Suspense&gt;</code> 有两个<strong>具名插槽</strong>：<br/>
        · <code>default</code>（默认）→ 异步组件加载<strong>完成后</strong>显示<br/>
        · <code>#fallback</code>（<code>v-slot:fallback</code> 简写）→ 加载<strong>过程中</strong>显示的占位 UI
      </p>

      <button class="btn btn-primary" @click="showAsync = !showAsync" style="margin-bottom:12px;">
        {{ showAsync ? '隐藏' : '加载' }}异步组件
      </button>

      <div v-if="showAsync" class="async-box">
        <!--
          Suspense 工作流程：
          showAsync === false → Suspense 未挂载
          showAsync === true →
            ① Suspense 挂载，执行 AsyncContent 工厂函数（setTimeout 1.5s）
            ② 加载期间：显示 #fallback（loading spinner）
            ③ 1.5s 后 AsyncContent.vue 加载完成：自动替换为 default 内容
          showAsync === false → 销毁，下次重复 ①②③
        -->
        <Suspense>
          <!-- 加载完成后 —— default 插槽 -->
          <AsyncContent />

          <!-- 加载过程中 —— #fallback 插槽 -->
          <template #fallback>
            <div style="display:flex; align-items:center; gap:8px; color:var(--color-text-dim);">
              <span class="spinner"></span>
              正在加载 AsyncContent.vue 组件... 等待约 1.5 秒
            </div>
          </template>
        </Suspense>
      </div>
    </div>

  </div>
</template>

<style scoped>
.demo-area {
  margin-bottom: 24px;
}
.demo-area h4 {
  color: var(--color-warning);
  margin-bottom: 8px;
}
.tab-content,
.async-box {
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  min-height: 100px;
}
.code-note {
  padding: 10px 14px;
  background: var(--color-bg, #f9fafb);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  margin-bottom: 12px;
}
.code-note pre {
  margin: 0;
  font-size: 13px;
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
