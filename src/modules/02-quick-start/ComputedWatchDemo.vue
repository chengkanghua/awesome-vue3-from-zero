<script setup lang="ts">
/**
 * ============================================
 *  计算属性 & 侦听器
 * ============================================
 * computed —— 基于响应式数据计算派生值，有缓存
 * watch    —— 监听响应式数据变化，执行副作用
 * watchEffect —— 自动追踪依赖的 watch
 */

import { ref, reactive, computed, watch, watchEffect } from 'vue'

// ==================== 1. computed 计算属性 ====================
// computed 会自动追踪依赖，依赖不变时返回缓存值
const firstName = ref('张')
const lastName = ref('三')

// 计算属性 —— 基于 firstName 和 lastName 自动计算
const fullName = computed(() => {
  console.log('computed 重新计算了！') // 只有依赖变化时才重新计算
  return `${firstName.value}${lastName.value}`
})

// computed 也可用于复杂计算
const price = ref(100)
const quantity = ref(3)
const discount = ref(0.8)

const totalPrice = computed(() => {
  return (price.value * quantity.value * discount.value).toFixed(2)
})

// ==================== 2. computed vs 方法 ====================
let methodCallCount = 0
function getFullNameByMethod() {
  methodCallCount++
  return `${firstName.value}${lastName.value}`
}

const computedVsMethodResult = computed(() => {
  return `computed 有缓存（依赖不变不重新计算），方法每次渲染都执行`
})

// ==================== 3. watch 侦听器 ====================
const searchText = ref('')
const watchLog = ref<string[]>([])

// 监听单个 ref
watch(searchText, (newVal, oldVal) => {
  watchLog.value.unshift(`单值: "${oldVal}" → "${newVal}"`)
  if (watchLog.value.length > 5) watchLog.value.pop()
})

// ==================== 4. watch 监听对象 ====================
const formData = reactive({
  username: '',
  email: ''
})

watch(
  () => formData.username, // 监听对象某个属性
  (newVal) => {
    console.log('用户名变为：', newVal)
  }
)

// ==================== 5. watchEffect ====================
// watchEffect 自动追踪内部用到的响应式数据，不需要显式指定
const autoDepsLog = ref('')

watchEffect(() => {
  // 自动追踪 firstName 和 lastName 的变化
  autoDepsLog.value = `watchEffect 自动追踪: ${firstName.value}${lastName.value}`
})

// ==================== 6. 实例：搜索防抖 ====================
let timer: ReturnType<typeof setTimeout> | null = null
const debounceSearch = ref('')
const searchResult = ref('')

watch(debounceSearch, (newVal) => {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    searchResult.value = newVal ? `搜索结果: 找到了关于"${newVal}"的内容` : ''
  }, 500)
})
</script>

<template>
  <div class="card">
    <!-- 1. computed -->
    <div class="demo-area">
      <h4>1. computed（计算属性）</h4>
      <div style="display:flex; gap:8px; align-items:center;">
        <input v-model="firstName" placeholder="姓" style="max-width:120px;" />
        <input v-model="lastName" placeholder="名" style="max-width:120px;" />
      </div>
      <div class="result-box">
        computed fullName: <strong>{{ fullName }}</strong>
      </div>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        💡 打开控制台看 computed 只在其依赖变化时才重新执行（缓存机制）
      </p>
    </div>

    <!-- 2. 购物车计算 -->
    <div class="demo-area">
      <h4>2. computed 实战：购物车总价</h4>
      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <label>单价: <input v-model.number="price" type="number" style="max-width:100px;" /></label>
        <label>数量: <input v-model.number="quantity" type="number" style="max-width:100px;" /></label>
        <label>折扣: <input v-model.number="discount" type="number" step="0.1" style="max-width:100px;" /></label>
      </div>
      <div class="result-box">
        总价：<strong>¥{{ totalPrice }}</strong>
      </div>
    </div>

    <!-- 3. watch 单值 -->
    <div class="demo-area">
      <h4>3. watch —— 监听数据变化</h4>
      <input v-model="searchText" placeholder="输入搜索关键词..." style="width:100%;" />
      <div class="result-box" v-if="watchLog.length">
        <div v-for="(line, i) in watchLog" :key="i" style="font-size:13px;">
          {{ line }}
        </div>
      </div>
    </div>

    <!-- 4. watchEffect -->
    <div class="demo-area">
      <h4>4. watchEffect —— 自动追踪依赖</h4>
      <div class="result-box">{{ autoDepsLog }}</div>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        watchEffect 不需要手动指定依赖，自动追踪内部使用的所有响应式数据
      </p>
    </div>

    <!-- 5. 防抖搜索 -->
    <div class="demo-area">
      <h4>5. watch 实战：防抖搜索</h4>
      <input v-model="debounceSearch" placeholder="输入关键词搜索（500ms 防抖）..." style="width:100%;" />
      <div v-if="searchResult" class="result-box">{{ searchResult }}</div>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
</style>
