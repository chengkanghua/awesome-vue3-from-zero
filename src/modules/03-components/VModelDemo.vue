<script setup lang="ts">
/**
 * ============================================
 *  组件 v-model —— 双向绑定
 * ============================================
 * Vue 3.4+ defineModel() 大大简化了写法！
 */

import { ref } from 'vue'
import CustomInput from './CustomInput.vue'
import CounterWithCheck from './CounterWithCheck.vue'

const text = ref('初始文本')
const count = ref(0)
const checked = ref(false)
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>1. v-model 基础（defineModel）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        父组件的值：<strong>{{ text }}</strong>
      </p>
      <CustomInput v-model="text" />
    </div>

    <div class="demo-area">
      <h4>2. 多个 v-model（命名 v-model）</h4>
      <div style="display:flex; gap:24px; align-items:center;">
        <CounterWithCheck v-model:count="count" v-model:checked="checked" />
        <div class="result-box">
          count = {{ count }}<br/>
          checked = {{ checked }}
        </div>
      </div>
    </div>

    <div class="demo-area">
      <h4>3. v-model 原理剖析</h4>
      <pre v-code><code>// 父组件使用
&lt;Child v-model="val" /&gt;

// 等价于
&lt;Child :modelValue="val" @update:modelValue="val = $event" /&gt;

// Vue 3.4+ defineModel —— 一行搞定！
const model = defineModel&lt;string&gt;()</code></pre>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
