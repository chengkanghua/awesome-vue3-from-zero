<script setup lang="ts">
/**
 * ============================================
 *  响应式工具函数
 * ============================================
 * toRef / toRefs / unref / isRef / isReactive / isProxy
 */

import { ref, reactive, toRef, toRefs, unref, isRef, isReactive, computed } from 'vue'

// ==================== 1. toRef / toRefs ====================
const state = reactive({
  foo: 'hello',
  bar: 42
})

// toRef —— 将 reactive 对象的某个属性转为 ref
const fooRef = toRef(state, 'foo')
fooRef.value = 'world' // 修改 ref 会同步到原对象
const stateDisplay = computed(() => JSON.stringify(state))

// toRefs —— 将所有属性转为 ref
const { foo, bar } = toRefs(state)
const toRefsDisplay = computed(() => `foo = ${foo.value}, bar = ${bar.value}`)

// ==================== 2. unref ====================
// unref 获取 ref 的值或普通值（isRef(val) ? val.value : val）
const refVal = ref(100)
const plainVal = 200
const unrefDisplay = computed(() =>
  `unref(refVal) = ${unref(refVal)}, unref(plainVal) = ${unref(plainVal)}`
)

// ==================== 3. isRef / isReactive ====================
const checkRef = ref(10)
const checkReactive = reactive({ a: 1 })
// checkDisplay 是一个 computed：把 isRef / isReactive 两个类型判断的结果拼接成字符串
// 作用：① 自动追踪 checkRef / checkReactive 的响应式依赖（本例为常量只是演示），
//       依赖变化时结果会自动重新计算；② 直接在模板里 {{ checkDisplay }} 显示判断结果，
//       无需手动维护一个冗余的显示变量。computed 本身只读（getter），返回最新派生值。
const checkDisplay = computed(() =>
  `isRef(checkRef) = ${isRef(checkRef)}, isReactive(checkReactive) = ${isReactive(checkReactive)}`
)

// ==================== 4. shallowRef / shallowReactive ====================
// 浅层响应式 —— 只有顶层属性是响应式的
import { shallowRef, shallowReactive, triggerRef } from 'vue'

const shallowCount = shallowRef({ value: 0 })

function incrementShallow() {
  shallowCount.value.value++
  // 浅层 ref 不会自动触发更新，需要手动触发
  triggerRef(shallowCount)
}
const shallowDisplay = computed(() => `shallowRef 内部值：${shallowCount.value.value}`)
</script>

<template>
  <div class="card">
    <div class="demo-area">
      <h4>1. toRef / toRefs —— 解构保持响应性</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        reactive 对象解构后会丢失响应性，toRefs 可以解决这个问题
      </p>
      <div class="result-box">state: {{ stateDisplay }}</div>
      <div class="result-box" style="margin-top:8px;">toRefs 后: {{ toRefsDisplay }}</div>
      <button class="btn btn-primary" style="margin-top:8px;" @click="fooRef = fooRef === 'hello' ? 'world' : 'hello'">
        切换 foo 值
      </button>
    </div>

    <div class="demo-area">
      <h4>2. unref —— 统一取值</h4>
      <div class="result-box">{{ unrefDisplay }}</div>
    </div>

    <div class="demo-area">
      <h4>3. isRef / isReactive —— 类型判断</h4>
      <div class="result-box">{{ checkDisplay }}</div>
    </div>

    <div class="demo-area">
      <h4>4. shallowRef —— 浅层响应式（非深层追踪）</h4>
      <div class="result-box">{{ shallowDisplay }}</div>
      <button class="btn btn-primary" style="margin-top:8px;" @click="incrementShallow">
        递增（需要 triggerRef 手动触发）
      </button>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
