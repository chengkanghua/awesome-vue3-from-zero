<script setup lang="ts">
/**
 * ============================================
 *  模块5：计算属性 & 侦听属性
 * ============================================
 * computed  —— 基于响应式数据计算派生值，自动缓存
 * watch     —— 监听特定数据变化，执行副作用
 * watchEffect —— 自动追踪依赖，不需指定监听源
 *
 * 核心区别：
 *   computed：纯计算，返回新值（用在模板中）
 *   watch：副效应（请求、DOM操作、localStorage 等）
 *   watchEffect：自动收集依赖的简化版 watch
 */

import { ref, reactive, computed, watch, watchEffect, onBeforeUnmount } from 'vue'

// ==================== 1. computed 基本用法 ====================
// computed 自动追踪内部使用的响应式数据，依赖不变时返回缓存值
const firstName = ref('张')
const lastName = ref('三')

// 计算属性 —— 依赖 firstName 和 lastName
// 注意：computed 的返回值类型需要显式声明;这里是string
const fullName = computed<string>(() => {
  return `${firstName.value}${lastName.value}`
})

// computed 的两种写法：只读 vs 可写
const fullNameReadOnly = computed(() => `${firstName.value}${lastName.value}`)

// 可写 computed（有 get 和 set）
const fullNameWritable = computed({
  get: () => `${firstName.value}${lastName.value}`,
  set: (val: string) => {
    // 反向解析：修改 computed 值 → 自动更新源数据
    if (val.length >= 2) {
      firstName.value = val[0]
      lastName.value = val.slice(1)
    }
  }
})

// ==================== 2. computed 购物车实时计算 ====================
const price = ref<number>(100)
const quantity = ref<number>(3)
const discount = ref<number>(0.8)

const totalPrice = computed<string>(() => {
  // 依赖 price / quantity / discount 三个 ref
  return (price.value * quantity.value * discount.value).toFixed(2)
})

// ==================== 3. computed 缓存 vs methods 对比 ====================
// computed 有缓存：依赖不变时不重新计算
// methods 无缓存：每次访问都重新执行
let computedCallCount = 0
const cachedComputed = computed(() => {
  computedCallCount++
  return `computed 第 ${computedCallCount} 次计算（缓存命中时不触发）`
})

// ==================== 4. watch 侦听器 ====================
const searchText = ref('')
const watchLog = ref<string[]>([])

// 监听单个 ref
watch(searchText, (newVal: string, oldVal: string) => {
  watchLog.value.unshift(
    `[${new Date().toLocaleTimeString()}] "${oldVal}" → "${newVal}"`
  )
  if (watchLog.value.length > 5) watchLog.value.pop()
})

// watch 监听对象属性
const formData = reactive({
  username: '',
  email: ''
})
const formWatchLog = ref<string[]>([])

// 监听 reactive 对象的单个属性（用 getter 函数）
watch(
  () => formData.username,
  (newVal, oldVal) => {
    formWatchLog.value.unshift(`username: "${oldVal}" → "${newVal}"`)
    if (formWatchLog.value.length > 3) formWatchLog.value.pop()
  }
)

// 监听多个数据源
watch(
  [() => formData.username, () => formData.email],
  ([newUser, newEmail], [oldUser, oldEmail]) => {
    console.log(`用户变化: ${oldUser}→${newUser}, 邮箱: ${oldEmail}→${newEmail}`)
  }
)

// watch 深度监听 + 立即执行
const deepObj = reactive({
  user: { profile: { name: '默认名', score: 0 } }
})
const deepLog = ref<string[]>([])

watch(
  () => deepObj.user,
  (newVal) => {
    deepLog.value.unshift(`score = ${newVal.profile.score}`)
    if (deepLog.value.length > 3) deepLog.value.pop()
  },
  { deep: true, immediate: true }  // deep: 深度监听  immediate: 立即执行一次
)

function updateDeepScore(): void {
  deepObj.user.profile.score++
}

// ==================== 5. watchEffect ====================
// watchEffect 自动追踪内部使用的所有响应式数据
const autoDepsLog = ref('')

const stopWatch = watchEffect(() => {
  // 自动追踪 firstName、lastName —— 任一变化都会重新执行
  autoDepsLog.value = `watchEffect 自动追踪: ${firstName.value} ${lastName.value}`
})

// watchEffect 副作用清除（onCleanup）
const fetchId = ref(1)
const fetchResult = ref('')

watchEffect((onCleanup) => {
  let cancelled = false

  // 模拟异步请求
  const id = fetchId.value
  const timer = setTimeout(() => {
    if (!cancelled) {
      fetchResult.value = `✅ 获取到 ID=${id} 的数据`
    }
  }, 800)

  // onCleanup：下一次 watchEffect 执行前 / 组件卸载前调用
  onCleanup(() => {
    cancelled = true
    clearTimeout(timer)
    console.log(`🧹 取消了 ID=${id} 的请求（清理副作用）`)
  })
})

// 停止 watchEffect
function stopWatchEffect(): void {
  stopWatch()  // 取消监听，防止内存泄漏
}

// ==================== 6. watch 防抖搜索实战 ====================
const debounceSearch = ref('')
const searchResult = ref('')
let debounceTimer: ReturnType<typeof setTimeout> | null = null

watch(debounceSearch, (newVal) => {
  if (debounceTimer) clearTimeout(debounceTimer)
  searchResult.value = '⏳ 搜索中...'
  debounceTimer = setTimeout(() => {
    searchResult.value = newVal
      ? `✅ 搜索结果: 找到了关于 "${newVal}" 的内容（${newVal.length} 字符）`
      : ''
  }, 500)  // 500ms 防抖
})

// 组件卸载时清除 timer
onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer)
  stopWatch()
})

// ==================== 7. watch vs watchEffect 对比 ====================
const comparisonText = computed(() => `
┌──────────────┬──────────────────┬───────────────────────┐
│ 特性          │ watch            │ watchEffect           │
├──────────────┼──────────────────┼───────────────────────┤
│ 监听目标      │ 显式指定数据源   │ 自动追踪内部依赖       │
│ 获取旧值      │ ✅ oldVal 参数   │ ❌ 无法获取旧值         │
│ 初始执行      │ 需 immediate:true│ ✅ 立即执行一次         │
│ 回调时机      │ 数据变化后       │ 数据变化后（默认 pre）  │
│ 停止监听      │ 返回值调用       │ 返回值调用             │
│ 适用场景      │ 特定数据变化处理 │ 多依赖自动追踪         │
│ 典型用例      │ 搜索、表单验证   │ DOM 联动、调试日志     │
└──────────────┴──────────────────┴───────────────────────┘
`)
</script>

<template>
  <div class="card">
    <!-- ═══════════════ 1. computed ═══════════════ -->
    <div class="demo-area">
      <h4>1. computed() —— 计算属性（自动缓存）</h4>
      <p class="demo-note">
        computed 自动追踪依赖，<strong>依赖不变时返回缓存值</strong>（不会重复计算）
      </p>

      <div style="display:flex; gap:8px; align-items:center;">
        <span>姓：</span><input v-model="firstName" placeholder="姓" style="max-width:120px;" />
        <span>名：</span><input v-model="lastName" placeholder="名" style="max-width:120px;" />
      </div>
      <div class="result-box" style="margin-top:8px;">
        全名（computed）：<strong>{{ fullName }}</strong>
      </div>

      <!-- 可写 computed -->
      <p class="demo-note" style="margin-top: 12px;">可写 computed（get + set）：</p>
      <div class="result-box">
        全名（可写）：<strong>{{ fullNameWritable }}</strong>
      </div>
      <input
        v-model="fullNameWritable"
        placeholder="直接修改 computed（反向更新源数据）"
        style="width:100%; max-width:300px; margin-top:4px;"
      />
      <p class="demo-tip">💡 修改可写 computed → 自动反向更新 firstName、lastName（set 逻辑）</p>
    </div>

    <!-- ═══════════════ 2. computed 实战 ═══════════════ -->
    <div class="demo-area">
      <h4>2. computed 实战：购物车总价实时计算</h4>
      <div class="shop-row">
        <label>单价：<input v-model.number="price" type="number" style="max-width:100px;" /></label>
        <label>数量：<input v-model.number="quantity" type="number" style="max-width:100px;" /></label>
        <label>折扣：<input v-model.number="discount" type="number" step="0.1" style="max-width:80px;" /></label>
      </div>
      <div class="result-box">
        总价：<strong>¥{{ totalPrice }}</strong>
        &nbsp;<span style="font-size:12px; color:var(--color-text-dim);">
          （¥{{ price }} × {{ quantity }} × {{ discount }}）
        </span>
      </div>
    </div>

    <!-- ═══════════════ 3. computed 缓存 vs methods ═══════════════ -->
    <div class="demo-area">
      <h4>3. computed 缓存 vs methods 方法 —— 性能对比</h4>
      <p class="demo-note">
        computed 有缓存依赖不变不重算，methods 每次访问都执行
      </p>
      <div class="result-box">
        {{ cachedComputed }}
      </div>
      <p class="demo-tip">
        💡 修改 firstName/lastName → computed 重算并更新计数<br/>
        💡 修改其他数据 → computed 命中缓存，跳过重算<br/>
        💡 方法每次渲染都执行，无缓存
      </p>
    </div>

    <!-- ═══════════════ 4. watch ═══════════════ -->
    <div class="demo-area">
      <h4>4. watch() —— 侦听器（副作用处理）</h4>

      <!-- 监听单个 ref -->
      <p class="demo-note">监听单个 ref：</p>
      <input v-model="searchText" placeholder="输入文字观察 watch 变化..." style="width:100%; max-width:350px;" />
      <div class="result-box" style="max-height:150px; overflow-y:auto;">
        <div v-for="(line, i) in watchLog" :key="i" style="font-size:12px; line-height:1.8;">
          {{ line }}
        </div>
        <div v-if="watchLog.length === 0" style="color:var(--color-text-dim); font-size:12px;">等待输入...</div>
      </div>

      <!-- 监听对象属性 -->
      <p class="demo-note" style="margin-top: 16px;">监听 reactive 对象属性（用 getter）：</p>
      <div class="form-group">
        <input v-model="formData.username" placeholder="用户名" style="max-width:200px;" />
        <input v-model="formData.email" placeholder="邮箱" style="max-width:250px; margin-left:8px;" />
      </div>
      <div class="result-box" style="max-height:80px; overflow-y:auto;">
        <div v-for="(line, i) in formWatchLog" :key="i" style="font-size:12px;">{{ line }}</div>
      </div>

      <!-- 深度监听 + immediate -->
      <p class="demo-note" style="margin-top: 16px;">deep: true + immediate: true（深度+立即）：</p>
      <div class="result-box">
        score = {{ deepObj.user.profile.score }}
        （deepLog: {{ deepLog.join(' | ') }}）
      </div>
      <button class="btn btn-primary" @click="updateDeepScore">深入修改 score++</button>
      <p class="demo-tip">
        💡 deep: true → 递归监听所有嵌套属性（开销大，慎用）<br/>
        💡 immediate: true → 创建时立即执行一次（不需要等数据变化）
      </p>
    </div>

    <!-- ═══════════════ 5. watchEffect ═══════════════ -->
    <div class="demo-area">
      <h4>5. watchEffect() —— 自动依赖收集</h4>
      <p class="demo-note">
        不需显式指定监听源，自动追踪内部用到的所有响应式数据
      </p>
      <div class="result-box">
        {{ autoDepsLog }}
      </div>

      <p class="demo-note" style="margin-top: 12px;">副作用清除（onCleanup）—— 模拟连续请求：</p>
      <div>
        <button class="btn btn-primary" @click="fetchId++">请求 ID++（当前 {{ fetchId }}）</button>
      </div>
      <div class="result-box" style="margin-top:8px;">
        {{ fetchResult || '等待请求...' }}
      </div>

      <div style="margin-top: 16px;">
        <button class="btn btn-danger" @click="stopWatchEffect">停止 watchEffect 监听</button>
      </div>
      <p class="demo-tip">
        💡 连续点击"请求 ID++" → 前一个请求被 cancel（onCleanup）<br/>
        💡 停止监听后 → 修改 firstName 不再触发 watchEffect
      </p>
    </div>

    <!-- ═══════════════ 6. 防抖搜索 ═══════════════ -->
    <div class="demo-area">
      <h4>6. watch 实战：防抖搜索（500ms）</h4>
      <p class="demo-note">
        用户输入时延迟 500ms 才触发搜索，减少无效请求
      </p>
      <input v-model="debounceSearch" placeholder="输入搜索关键词（观察 500ms 防抖效果）..." style="width:100%; max-width:400px;" />
      <div v-if="searchResult" class="result-box" style="margin-top:8px;">{{ searchResult }}</div>
    </div>

    <!-- ═══════════════ 7. watch vs watchEffect ═══════════════ -->
    <div class="demo-area" style="border-bottom:none;">
      <h4>7. watch vs watchEffect —— 精准选型场景</h4>
      <pre style="font-size:13px; line-height:1.8;">{{ comparisonText }}</pre>
      <div class="callout callout-green" style="margin-top: 8px;">
        <strong>🎯 选型口诀</strong><br/>
        <span style="font-size:13px; color:var(--color-text-dim);">
          • 需要旧值 / 不立即执行 / 只监听特定数据 → <strong>watch</strong><br/>
          • 自动追踪依赖 / 立即执行 / 多依赖联动 → <strong>watchEffect</strong><br/>
          • 需要派生新值用在模板中 → <strong>computed</strong>（不是 watch）
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-area {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px dashed var(--color-border, #e5e7eb);
}
.demo-area h4 {
  color: var(--color-warning, #f59e0b);
  margin-bottom: 8px;
  font-size: 16px;
}
.demo-note {
  font-size: 13px;
  color: var(--color-text-dim, #666);
  margin-bottom: 8px;
  line-height: 1.8;
}
.demo-tip {
  font-size: 12px;
  color: var(--color-primary, #10b981);
  margin-top: 8px;
  line-height: 1.8;
}
.shop-row {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}
.form-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.callout {
  background: #eff6ff;
  border-left: 4px solid var(--color-primary, #10b981);
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.9;
  color: var(--color-text-dim);
}
.callout-green {
  background: #ecfdf5;
}
</style>
