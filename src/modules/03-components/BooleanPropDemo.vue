<script setup lang="ts">
/**
 * BooleanPropDemo —— Boolean 类型 Props 传值坑点交互演示
 */
import { ref } from 'vue'
import BooleanChild from './BooleanChild.vue'

const isDisabled = ref(false)
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>Boolean 类型 Props 传值坑点</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;">
        布尔 prop 的坑：<strong>静态写 <code>disabled</code>（出现即 true）</strong>；
        想传 <code>false</code> 必须加 <code>:</code> 用动态绑定 <code>:disabled="false"</code>。
      </p>

      <label style="margin-right:16px; font-size:14px;">
        <input type="checkbox" v-model="isDisabled" /> 切换父组件的 isDisabled（当前：{{ isDisabled }}）
      </label>

      <div style="margin-top:16px; display:flex; gap:32px; flex-wrap:wrap;">
        <div>
          <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:6px;">
            ① 动态绑定（正确）：<code>:disabled="isDisabled"</code>
          </p>
          <BooleanChild :disabled="isDisabled" label="动态" />
        </div>
        <div>
          <p style="font-size:12px; color:var(--color-text-dim); margin-bottom:6px;">
            ② 静态写法（坑）：<code>disabled</code> 出现即 true，与变量无关
          </p>
          <BooleanChild disabled label="静态" />
        </div>
      </div>

      <p style="font-size:12px; color:var(--color-danger); margin-top:12px;">
        ⚠️ 忘记加 <code>:</code> 写成 <code>&lt;Child disabled="isDisabled" /&gt;</code> 会按静态属性解析，
        永远为 <code>true</code>——这是最常见的布尔 prop 错误。
      </p>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
