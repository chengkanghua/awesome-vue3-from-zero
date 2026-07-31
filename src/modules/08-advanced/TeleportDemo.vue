<script setup lang="ts">
/**
 * ============================================
 *  Teleport 传送门演示
 * ============================================
 * Teleport 可以将组件的内容"传送"到 DOM 中任意位置
 * 最常见用途：模态框、通知、弹出层渲染到 body 下
 */

import { ref } from 'vue'

const showModal = ref(false)
const showToast = ref(false)

function openModal() {
  showModal.value = true
}
function closeModal() {
  showModal.value = false
}

function showToastMsg() {
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>为什么需要 Teleport？</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        模态框如果在组件内部渲染，可能受父组件的 <code>overflow: hidden</code> 或 <code>z-index</code> 限制。
        Teleport 把内容"传送"到 <code>&lt;body&gt;</code> 下，彻底解决层级问题。
      </p>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-primary" @click="openModal">打开模态框</button>
        <button class="btn btn-secondary" @click="showToastMsg">显示 Toast</button>
      </div>

      <!-- ======================================== -->
      <!--  Teleport 将内容渲染到 body > #modals     -->
      <!-- ======================================== -->
      <Teleport to="body">
        <!-- 模态框 —— 渲染在 body 下，z-index 不受父组件影响 -->
        <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
          <div class="modal-content">
            <h3>📋 这是一个模态框</h3>
            <p style="color:var(--color-text-dim);">
              注意：这个模态框被 <strong>Teleport</strong> 传送到了 <code>&lt;body&gt;</code> 下
            </p>
            <p style="font-size:13px; color:var(--color-text-dim);">
              检查 DevTools 的 Elements 面板，它不在当前组件的位置！
            </p>
            <button class="btn btn-primary" style="margin-top:12px;" @click="closeModal">关闭</button>
          </div>
        </div>

        <!-- Toast 通知 —— 同样渲染在 body 下 -->
        <div v-if="showToast" class="toast toast-success">
          ✅ 操作成功！
        </div>
      </Teleport>
    </div>

    <div class="demo-area">
      <h4>Teleport 语法</h4>
      <pre v-code style="font-size:13px;"><code>&lt;!-- 传送到 body --&gt;
&lt;Teleport to="body"&gt;
  &lt;Modal /&gt;
&lt;/Teleport&gt;

&lt;!-- 传送到指定 ID 的容器 --&gt;
&lt;Teleport to="#modal-container"&gt;
  &lt;Modal /&gt;
&lt;/Teleport&gt;

&lt;!-- 条件禁用传送 --&gt;
&lt;Teleport to="body" :disabled="isMobile"&gt;
  &lt;Modal /&gt;
&lt;/Teleport&gt;</code></pre>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
/* 模态框样式（因为 Teleport 到 body，不能用 scoped） */
</style>

<!-- 全局模态框样式（Teleport 后的元素不受 scoped 影响） -->
<style>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}
.modal-content {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 32px;
  max-width: 420px;
  width: 90%;
  color: #e2e8f0;
}
.modal-content h3 {
  margin-bottom: 12px;
  color: #10b981;
}
</style>
