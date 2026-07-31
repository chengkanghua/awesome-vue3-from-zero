<script setup lang="ts">
/**
 * ============================================
 *  Transition 过渡动画演示
 * ============================================
 * Vue 内置的 Transition 组件：
 * - 单个元素/组件的进入/离开动画
 * - 6 个 CSS 类名自动切换
 * - TransitionGroup 用于列表动画
 */

import { ref } from 'vue'

const show = ref(true)
const items = ref([1, 2, 3, 4, 5])

function toggleShow() {
  show.value = !show.value
}

function addItem() {
  items.value.push(items.value.length + 1)
}

function removeItem() {
  items.value.pop()
}

function shuffle() {
  items.value = items.value.sort(() => Math.random() - 0.5)
}
</script>

<template>
  <div class="card">
    <!-- 1. 基本 Transition -->
    <div class="demo-area">
      <h4>1. Transition 基本用法 —— 淡入淡出</h4>
      <button class="btn btn-primary" @click="toggleShow" style="margin-bottom:16px;">
        {{ show ? '隐藏' : '显示' }}
      </button>
      <!-- Transition 包裹单个元素，name 对应 CSS 类名前缀 -->
      <Transition name="fade">
        <div v-if="show" class="animated-box">
          ✨ 淡入淡出效果
        </div>
      </Transition>
      <pre v-code style="margin-top:12px; font-size:12px;"><code>/* 对应 CSS 类名：.fade-enter-active / .fade-leave-active 等 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}</code></pre>
    </div>

    <!-- 2. 多种动画效果 -->
    <div class="demo-area">
      <h4>2. 多种动画效果对比</h4>
      <button class="btn btn-primary" @click="toggleShow" style="margin-bottom:16px;">切换</button>

      <!-- 滑动效果 -->
      <Transition name="slide">
        <div v-if="show" class="animated-box small">Slide 滑动</div>
      </Transition>

      <!-- 缩放效果 -->
      <Transition name="scale">
        <div v-if="show" class="animated-box small">Scale 缩放</div>
      </Transition>

      <!-- 弹跳效果 -->
      <Transition name="bounce">
        <div v-if="show" class="animated-box small">Bounce 弹跳</div>
      </Transition>
    </div>

    <!-- 3. TransitionGroup 列表动画 -->
    <div class="demo-area">
      <h4>3. TransitionGroup —— 列表动画</h4>
      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <button class="btn btn-primary" style="font-size:13px;" @click="addItem">+ 添加</button>
        <button class="btn btn-secondary" style="font-size:13px;" @click="removeItem">- 移除</button>
        <button class="btn btn-secondary" style="font-size:13px;" @click="shuffle">🔀 打乱</button>
      </div>
      <!-- TransitionGroup 自动为列表项的增删移动添加动画 -->
      <TransitionGroup name="list" tag="div" class="tg-container">
        <div v-for="item in items" :key="item" class="tg-item">
          {{ item }}
        </div>
      </TransitionGroup>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        点击添加/移除/打乱，观察每一项的进入、离开和移动动画
      </p>
    </div>

    <!-- 4. 过渡 6 个类名说明 -->
    <div class="demo-area">
      <h4>4. Transition 的 6 个 CSS 类名周期</h4>
      <table style="width:100%; font-size:13px; border-collapse:collapse;">
        <thead>
          <tr style="background:var(--color-bg);">
            <th style="padding:8px; text-align:left;">阶段</th>
            <th style="padding:8px; text-align:left;">类名</th>
            <th style="padding:8px; text-align:left;">时机</th>
          </tr>
        </thead>
        <tbody style="color:var(--color-text-dim);">
          <tr><td style="padding:6px 8px;" rowspan="3">进入</td><td style="padding:6px 8px;">v-enter-from</td><td style="padding:6px 8px;">进入开始状态</td></tr>
          <tr><td style="padding:6px 8px;">v-enter-active</td><td style="padding:6px 8px;">进入过程（定义过渡）</td></tr>
          <tr><td style="padding:6px 8px;">v-enter-to</td><td style="padding:6px 8px;">进入结束状态</td></tr>
          <tr><td style="padding:6px 8px;" rowspan="3">离开</td><td style="padding:6px 8px;">v-leave-from</td><td style="padding:6px 8px;">离开开始状态</td></tr>
          <tr><td style="padding:6px 8px;">v-leave-active</td><td style="padding:6px 8px;">离开过程（定义过渡）</td></tr>
          <tr><td style="padding:6px 8px;">v-leave-to</td><td style="padding:6px 8px;">离开结束状态</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.animated-box {
  padding: 16px;
  background: var(--color-primary);
  border-radius: 8px;
  margin-bottom: 8px;
  text-align: center;
  font-weight: 600;
}
.animated-box.small {
  padding: 8px 16px;
  font-size: 14px;
  display: inline-block;
  margin-right: 8px;
}
.tg-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tg-item {
  width: 40px; height: 40px;
  background: var(--color-primary);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 16px;
}
</style>

<!-- 全局过渡样式 -->
<style>
/* 1. 淡入淡出 */
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* 2. 滑动 */
.slide-enter-active, .slide-leave-active { transition: all 0.4s ease; }
.slide-enter-from { transform: translateX(30px); opacity: 0; }
.slide-leave-to { transform: translateX(-30px); opacity: 0; }

/* 3. 缩放 */
.scale-enter-active, .scale-leave-active { transition: all 0.3s ease; }
.scale-enter-from, .scale-leave-to { transform: scale(0.5); opacity: 0; }

/* 4. 弹跳 */
.bounce-enter-active { animation: bounce-in 0.5s; }
.bounce-leave-active { animation: bounce-in 0.5s reverse; }
@keyframes bounce-in {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

/* 5. 列表动画 */
.list-enter-active, .list-leave-active { transition: all 0.4s ease; }
.list-enter-from { opacity: 0; transform: translateY(20px); }
.list-leave-to { opacity: 0; transform: scale(0); }
.list-move { transition: transform 0.4s ease; }
</style>
