<script setup lang="ts">
/**
 * ============================================
 *  自定义指令演示
 * ============================================
 * Vue3 指令钩子（和组件生命周期类似）：
 * created → beforeMount → mounted → beforeUpdate → updated → beforeUnmount → unmounted
 */

import { ref } from 'vue'

const permission = ref('admin') // 模拟当前用户权限

// v-focus 指令 —— 自动聚焦
const vFocus = {
  mounted(el: HTMLElement) {
    el.focus()
  }
}

// v-permission 指令 —— 权限控制
const vPermission = {
  mounted(el: HTMLElement, binding: { value: string }) {
    // 如果用户权限不匹配，隐藏元素
    if (binding.value !== 'admin') {
      el.style.display = 'none'
    }
  }
}

// v-color 指令 —— 动态颜色
const currentColor = ref('#10b981')
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>v-focus —— 页面加载后自动聚焦</h4>
      <!-- 使用局部指令 v-focus -->
      <input v-focus placeholder="这个输入框会自动聚焦..." style="width:300px;" />
      <pre v-code style="margin-top:8px; font-size:13px;"><code>// 定义局部指令
const vFocus = {
  mounted(el: HTMLElement) {
    el.focus()  // 挂载后自动获取焦点
  }
}

// 模板中使用
&lt;input v-focus /&gt;</code></pre>
    </div>

    <div class="demo-area">
      <h4>v-permission —— 权限控制指令</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        当前角色：<strong>{{ permission }}</strong>
        <button class="btn btn-secondary" style="margin-left:8px; font-size:12px;"
                @click="permission = permission === 'admin' ? 'user' : 'admin'">
          切换角色
        </button>
      </p>
      <div v-permission="'admin'"
           style="padding:12px; background:rgba(239,68,68,0.1); border:1px dashed var(--color-danger); border-radius:8px;">
        🔒 此区域仅管理员可见 [admin]
      </div>
      <p v-if="permission !== 'admin'" style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        ↑ 上方内容已被隐藏（角色不是 admin）
      </p>
    </div>

    <div class="demo-area">
      <h4>指令钩子函数完整列表</h4>
      <pre v-code style="font-size:13px;"><code>const vDemo = {
  // 在绑定元素的 attribute 或事件监听器应用前调用
  created(el, binding, vnode) {},
  // 在元素被插入 DOM 前调用
  beforeMount(el, binding, vnode) {},
  // 在绑定元素的父组件及自身所有子节点挂载后调用
  mounted(el, binding, vnode) {},         // ★ 最常用
  // 在父组件更新前调用
  beforeUpdate(el, binding, vnode, prevVnode) {},
  // 在父组件及其所有子节点更新后调用
  updated(el, binding, vnode, prevVnode) {},
  // 在父组件卸载前调用
  beforeUnmount(el, binding, vnode) {},
  // 在父组件卸载后调用
  unmounted(el, binding, vnode) {}        // ★ 用于清理
}</code></pre>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
