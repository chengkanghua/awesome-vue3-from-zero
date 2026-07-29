<script setup lang="ts">
/**
 * ============================================
 *  模块八：进阶生态（2~3天）
 * ============================================
 * 学习目标：
 * - 自定义指令
 * - 自定义插件
 * - Teleport 传送门
 * - Transition 过渡动画
 * - VueUse 工具库
 * - 测试基础（Vitest + Vue Test Utils）
 */

import { ref } from 'vue'
import CustomDirectivesDemo from './CustomDirectivesDemo.vue'
import TeleportDemo from './TeleportDemo.vue'
import TransitionDemo from './TransitionDemo.vue'
import VueUseDemo from './VueUseDemo.vue'
</script>

<template>
  <div class="module-page">
    <h1>🚀 模块八：进阶生态</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      掌握 Vue3 的进阶能力：自定义指令、插件、动画、工具库和测试。
    </p>

    <!-- 1. 自定义指令 -->
    <section>
      <div class="section-title"><h2>1. 自定义指令</h2></div>
      <CustomDirectivesDemo />
    </section>

    <!-- 2. 自定义插件 -->
    <section>
      <div class="section-title"><h2>2. 自定义插件</h2></div>
      <div class="card">
        <CustomPluginDemo />
      </div>
    </section>

    <!-- 3. Teleport -->
    <section>
      <div class="section-title"><h2>3. Teleport —— 传送门</h2></div>
      <TeleportDemo />
    </section>

    <!-- 4. Transition -->
    <section>
      <div class="section-title"><h2>4. Transition —— 过渡动画</h2></div>
      <TransitionDemo />
    </section>

    <!-- 5. VueUse -->
    <section>
      <div class="section-title"><h2>5. VueUse —— 常用组合式工具库</h2></div>
      <VueUseDemo />
    </section>

    <!-- 6. 测试基础 -->
    <section>
      <div class="section-title"><h2>6. 测试基础（Vitest + Vue Test Utils）</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>为什么需要测试？</h4>
          <pre style="font-size:13px;"><code>// 一个简单的组件测试示例（Counter.test.ts）
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Counter from './Counter.vue'

describe('Counter 组件', () => {
  it('点击按钮应该增加计数', async () => {
    const wrapper = mount(Counter)
    expect(wrapper.text()).toContain('0')
    
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('1')
  })
})</code></pre>
        </div>
        <div class="demo-area">
          <h4>测试类型对比</h4>
          <table style="width:100%; font-size:13px; border-collapse:collapse;">
            <thead>
              <tr style="background:var(--color-bg);">
                <th style="padding:8px; text-align:left;">类型</th>
                <th style="padding:8px; text-align:left;">工具</th>
                <th style="padding:8px; text-align:left;">测什么</th>
              </tr>
            </thead>
            <tbody style="color:var(--color-text-dim);">
              <tr><td style="padding:6px 8px;">单元测试</td><td style="padding:6px 8px;">Vitest + VTU</td><td style="padding:6px 8px;">组件逻辑、Composables</td></tr>
              <tr><td style="padding:6px 8px;">组件测试</td><td style="padding:6px 8px;">Vitest + VTU</td><td style="padding:6px 8px;">组件渲染、交互、Props/Emits</td></tr>
              <tr><td style="padding:6px 8px;">E2E 测试</td><td style="padding:6px 8px;">Playwright</td><td style="padding:6px 8px;">真实浏览器中的用户流程</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li><strong>自定义指令</strong>主要用于需要直接操作 DOM 的场景（聚焦、权限控制）</li>
          <li><strong>自定义插件</strong>用于封装"应用级别"的功能（全局方法、全局组件）</li>
          <li><strong>VueUse</strong> 提供了 200+ 开箱即用的 Composables，必装库</li>
          <li>测试先写<strong>关键逻辑的单元测试</strong>，不需要追求 100% 覆盖率</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/07-typescript" class="btn btn-secondary" style="margin-right:12px;">← TS 融合</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/09-practice" class="btn btn-primary">下一模块：项目实战 →</router-link>
    </div>
  </div>
</template>

<!-- ========== 插件演示 ========== -->
<script lang="ts">
import { defineComponent, h } from 'vue'

// 自定义插件演示
const CustomPluginDemo = defineComponent({
  setup() {
    const demoText = ref('')
    return () => h('div', { class: 'demo-area' }, [
      h('h4', { style: 'color:var(--color-warning); margin-bottom:8px;' }, '自定义插件开发模式'),
      h('pre', { style: 'font-size:13px;' }, `// 定义插件（plugins/myPlugin.ts）
export default {
  install(app) {
    // 1. 注册全局组件
    app.component('MyButton', MyButton)
    
    // 2. 注入全局方法
    app.config.globalProperties.$formatDate = (date) => { ... }
    
    // 3. 提供全局数据
    app.provide('apiBaseUrl', 'https://api.example.com')
    
    // 4. 注册全局指令
    app.directive('focus', { mounted(el) { el.focus() } })
  }
}

// 使用插件（main.ts）
import myPlugin from './plugins/myPlugin'
app.use(myPlugin, { /* 选项 */ })`),
    ])
  }
})
</script>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; }
</style>
