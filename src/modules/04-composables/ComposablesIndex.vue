<script setup lang="ts">
/**
 * ============================================
 *  模块四：组合式 API & 逻辑复用（2~3天）
 * ============================================
 */

import { ref, defineComponent, h, computed } from 'vue'
import { useCounter } from './composables/useCounter'
import { useMouse } from './composables/useMouse'
import { useLocalStorage } from './composables/useLocalStorage'
import { useFetch } from './composables/useFetch'
import TemplateRefsDemo from './TemplateRefsDemo.vue'
import UtilityDemo from './UtilityDemo.vue'

// ==================== 内联子组件定义 ====================

// 计数器复用演示组件
const CounterWidget = defineComponent({
  setup() {
    const { count, increment, decrement, reset } = useCounter()
    return () => h('div', { style: 'border:1px dashed var(--color-border); padding:12px; border-radius:8px; flex:1;' }, [
      h('p', { style: 'font-size:13px; color:var(--color-text-dim); margin-bottom:8px;' }, 'useCounter 复用组件'),
      h('div', { style: 'display:flex; align-items:center; gap:8px;' }, [
        h('button', { class: 'btn btn-primary', style: 'font-size:13px;', onClick: decrement }, '-'),
        h('span', { style: 'font-weight:700; font-size:20px; margin:0 8px;' }, count.value),
        h('button', { class: 'btn btn-primary', style: 'font-size:13px;', onClick: increment }, '+'),
        h('button', { class: 'btn btn-secondary', style: 'font-size:12px; margin-left:8px;', onClick: reset }, '重置')
      ])
    ])
  }
})

// 鼠标追踪组件
const MouseTracker = defineComponent({
  setup() {
    const { x, y } = useMouse()
    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '移动鼠标试试 →'),
      h('div', { class: 'result-box' }, `鼠标坐标：X = ${x.value}, Y = ${y.value}`),
      h('p', { style: 'font-size:12px; color:var(--color-text-dim); margin-top:8px;' },
        '组件卸载时自动移除事件监听（onUnmounted 清理）')
    ])
  }
})

// LocalStorage 演示
const LocalStorageDemo = defineComponent({
  setup() {
    const name = useLocalStorage<string>('demo-name', '')
    const count2 = useLocalStorage<number>('demo-count', 0)
    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '刷新页面数据依然保留！'),
      h('div', { style: 'display:flex; flex-direction:column; gap:8px;' }, [
        h('div', {}, [
          h('label', {}, '名称：'),
          h('input', { value: name.value, onInput: (e: any) => name.value = e.target.value, placeholder: '输入名称...' }),
          h('span', { style: 'margin-left:8px; color:var(--color-primary);' }, name.value || '(空)')
        ]),
        h('div', {}, [
          h('label', {}, '计数：'),
          h('button', { class: 'btn btn-primary', style: 'font-size:13px; margin:0 8px;', onClick: () => count2.value-- }, '-'),
          h('span', { style: 'font-weight:700;' }, count2.value),
          h('button', { class: 'btn btn-primary', style: 'font-size:13px; margin:0 8px;', onClick: () => count2.value++ }, '+'),
        ])
      ])
    ])
  }
})

// useFetch 演示
const FetchDemo = defineComponent({
  setup() {
    const url = ref('https://jsonplaceholder.typicode.com/todos/1')
    const { data, loading, error, execute } = useFetch<{ userId: number; id: number; title: string; completed: boolean }>(
      url
    )

    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '封装异步请求逻辑'),
      h('div', { style: 'display:flex; gap:8px; margin-bottom:12px;' }, [
        h('button', { class: 'btn btn-primary', style: 'font-size:13px;', onClick: execute }, '重新请求'),
      ]),
      loading.value && h('div', { style: 'color:var(--color-text-dim);' }, '⏳ 加载中...'),
      error.value && h('div', { style: 'color:var(--color-danger);' }, `❌ ${error.value}`),
      data.value && h('div', { class: 'result-box', style: 'margin-top:8px;' }, [
        h('pre', { style: 'font-size:13px; white-space:pre-wrap;' }, JSON.stringify(data.value, null, 2))
      ])
    ])
  }
})
</script>

<template>
  <div class="module-page">
    <h1>🪝 模块四：组合式 API & 逻辑复用</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      Composition API 是 Vue3 的精髓。通过组合式函数（Composables），你可以像搭积木一样复用有状态的逻辑。
    </p>

    <!-- 1. useCounter -->
    <section>
      <div class="section-title"><h2>1. useCounter —— 计数器逻辑复用</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>两个组件共用同一个 useCounter 逻辑</h4>
          <div style="display:flex; gap:16px;">
            <CounterWidget />
            <CounterWidget />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. useMouse -->
    <section>
      <div class="section-title"><h2>2. useMouse —— 追踪鼠标位置</h2></div>
      <div class="card">
        <MouseTracker />
      </div>
    </section>

    <!-- 3. useLocalStorage -->
    <section>
      <div class="section-title"><h2>3. useLocalStorage —— 持久化存储</h2></div>
      <div class="card">
        <LocalStorageDemo />
      </div>
    </section>

    <!-- 4. useFetch -->
    <section>
      <div class="section-title"><h2>4. useFetch —— 数据请求封装</h2></div>
      <div class="card">
        <FetchDemo />
      </div>
    </section>

    <!-- 5. 模板引用 -->
    <section>
      <div class="section-title"><h2>5. 模板引用（Template Refs）</h2></div>
      <TemplateRefsDemo />
    </section>

    <!-- 6. 工具函数 -->
    <section>
      <div class="section-title"><h2>6. 响应式工具函数</h2></div>
      <UtilityDemo />
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li>Composables 是<strong>Vue3 最重要的设计模式</strong></li>
          <li>命名规范：<strong>use开头的驼峰命名</strong></li>
          <li>Composables 内部使用的响应式变量，要 return 出去给组件使用</li>
          <li>先模仿官方的 VueUse 库，再练习封装自己的 Composables</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/03-components" class="btn btn-secondary" style="margin-right:12px;">← 组件化开发</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/05-router" class="btn btn-primary">下一模块：Vue Router →</router-link>
    </div>
  </div>
</template>
