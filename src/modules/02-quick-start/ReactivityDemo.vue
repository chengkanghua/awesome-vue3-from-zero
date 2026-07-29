<script setup lang="ts">
/**
 * ============================================
 *  响应式核心：ref() vs reactive()
 * ============================================
 * Vue3 的响应式系统基于 ES6 Proxy ——
 * 当你修改响应式数据时，视图自动更新！
 *
 * ref()   —— 包装基本类型（string/number/boolean）
 * reactive() —— 包装对象/数组
 *
 * 💡 现代 Vue3 推荐主要使用 ref()
 */

import { ref, reactive, toRefs } from 'vue'

// ==================== 1. ref() 基本用法 ====================
// ref 将基本类型包装成响应式对象，.value 访问/修改值
const count = ref(0)         // number
const name = ref('Vue3')     // string
const isActive = ref(true)   // boolean

function increment() {
  count.value++ // 👈 JS 中必须用 .value 访问
}

function toggle() {
  isActive.value = !isActive.value
}

// ==================== 2. reactive() 基本用法 ====================
// reactive 让整个对象变成响应式，不需要 .value
const user = reactive({
  name: '张三',
  age: 25,
  skills: ['Vue', 'React']
})

function updateUser() {
  user.age++       // 👈 直接访问属性，不用 .value
  user.name = '张三（已更新）'
}

function addSkill() {
  user.skills.push('TypeScript')
}

// ==================== 3. ref vs reactive 对比 ====================
const comparison = ref(`
ref():
  ✅ 支持基本类型和对象
  ✅ 需要 .value 访问（模板中自动解包）
  ✅ 可整体替换（count.value = 10）
  ✅ 解构后仍保持响应性

reactive():
  ❌ 仅支持对象/数组
  ✅ 直接访问属性
  ✅ 不可整体替换（会丢失响应性）
  ❌ 解构后会丢失响应性（需 toRefs 配合）
`)

// ==================== 4. toRefs() ====================
// 将 reactive 对象的属性转换成 ref，解构后仍保持响应性
const { name: userName, age: userAge } = toRefs(user)

// ==================== 5. 深层响应性演示 ====================
const nestedData = reactive({
  level1: {
    level2: {
      level3: {
        value: '深层数据'
      }
    }
  }
})

function updateNested() {
  // 深层嵌套也能被侦测到！
  nestedData.level1.level2.level3.value = `已修改 ${new Date().toLocaleTimeString()}`
}
</script>

<template>
  <div class="card">
    <!-- 1. ref() -->
    <div class="demo-area">
      <h4>1. ref() —— 基本类型响应式</h4>
      <div class="result-box">
        count = {{ count }} | name = {{ name }} | active = {{ isActive }}
      </div>
      <div style="margin-top:12px; display:flex; gap:8px;">
        <button class="btn btn-primary" @click="increment">count++</button>
        <button class="btn btn-secondary" @click="toggle">切换 active</button>
        <input v-model="name" placeholder="修改 name" style="max-width:150px;" />
      </div>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        💡 模板中使用 ref 时，Vue 自动解包，不需要写 .value
      </p>
    </div>

    <!-- 2. reactive() -->
    <div class="demo-area">
      <h4>2. reactive() —— 对象响应式</h4>
      <div class="result-box">
        {{ JSON.stringify(user) }}
      </div>
      <div style="margin-top:12px; display:flex; gap:8px;">
        <button class="btn btn-primary" @click="updateUser">修改用户信息</button>
        <button class="btn btn-secondary" @click="addSkill">添加技能</button>
      </div>
    </div>

    <!-- 3. 对比总结 -->
    <div class="demo-area">
      <h4>3. ref() vs reactive() 对比总结</h4>
      <pre style="white-space: pre-wrap; font-size:13px;">{{ comparison }}</pre>
    </div>

    <!-- 4. toRefs -->
    <div class="demo-area">
      <h4>4. toRefs() —— 解构保持响应性</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        reactive 直接解构会丢失响应性，toRefs 转换后解构依然响应
      </p>
      <div class="result-box">
        解构后：name = {{ userName }}, age = {{ userAge }}
      </div>
    </div>

    <!-- 5. 深层响应 -->
    <div class="demo-area">
      <h4>5. 深层响应性演示</h4>
      <div class="result-box">
        {{ nestedData.level1.level2.level3.value }}
      </div>
      <button class="btn btn-primary" style="margin-top:8px;" @click="updateNested">
        修改深层数据
      </button>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        Vue3 基于 Proxy，能侦测到深层属性的变化（Vue2 的 Object.defineProperty 做不到）
      </p>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
