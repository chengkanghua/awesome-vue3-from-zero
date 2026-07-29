<script setup lang="ts">
/**
 * ============================================
 *  模块七：TypeScript 与 Vue3 融合（2~3天）
 * ============================================
 * 学习目标：
 * - .vue 文件中的类型标注
 * - Props / Emits 类型约束
 * - ref 泛型与类型推导
 * - 获取组件实例类型
 * - Store / Route 的类型扩展
 * - declare module 声明合并
 */

import { ref, reactive, computed, watch, h } from 'vue'
import type { Ref, ComputedRef } from 'vue'

// ==================== 1. ref 泛型标注 ====================
// 显式标注类型
const strRef = ref<string>('hello')
const numRef = ref<number>(0)
const boolRef = ref<boolean>(true)

// 自动推导（推荐，TS 足够聪明）
const autoStr = ref('world')     // Ref<string>
const autoNum = ref(42)          // Ref<number>
const autoArr = ref([1, 2, 3])   // Ref<number[]>

// 复杂类型需要显式标注
interface Todo {
  id: number
  text: string
  completed: boolean
}
const todo = ref<Todo>({ id: 1, text: '学 TypeScript', completed: false })

// ==================== 2. reactive 类型推导 ====================
const user = reactive({
  name: '张三',
  age: 30,
  // 复杂嵌套也会自动推导
  address: {
    city: '北京',
    zip: '100000'
  }
})
// user.name 自动推导为 string
// user.address.city 自动推导为 string

// ==================== 3. computed 类型推导 ====================
const doubleNum = computed(() => numRef.value * 2) // ComputedRef<number>

// 显式标注返回类型（当推导不确定时）
const displayText = computed<string>(() => {
  return `${strRef.value} - ${numRef.value}`
})

// ==================== 4. Props 类型约束 ====================
// 在 TypeScript 中，defineProps 支持泛型语法
interface ButtonProps {
  label: string
  type?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
}

// ==================== 5. 函数参数/返回值类型 ====================
interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

// 泛型函数 —— 保持类型流经整个调用链
function fetchApi<T>(url: string): Promise<ApiResponse<T>> {
  return fetch(url).then(res => res.json())
}

// ==================== 6. 事件处理类型 ====================
function handleInput(event: Event) {
  // 类型断言 —— 告诉 TS 这是 input 元素
  const target = event.target as HTMLInputElement
  console.log(target.value)
}

// ==================== 7. declare module 类型扩展 ====================
// 扩展 Vue Router 的 RouteMeta
// 这些声明会合并到全局类型中
declare module 'vue-router' {
  interface RouteMeta {
    title?: string           // 页面标题
    requiresAuth?: boolean   // 是否需要登录
    permission?: string      // 权限标识
  }
}
</script>

<template>
  <div class="module-page">
    <h1>🔷 模块七：TypeScript 与 Vue3 融合</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px;">
      深入理解 TypeScript 在 Vue3 项目中的用法，让代码更健壮、更可维护。
    </p>

    <!-- 1. ref / reactive 类型 -->
    <section>
      <div class="section-title"><h2>1. ref / reactive 的类型标注</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>ref 类型推导 vs 显式标注</h4>
          <pre><code>// 显式标注（适合"空值"或复杂类型）
const strRef = ref&lt;string&gt;('hello')    // 类型: Ref&lt;string&gt;
const numRef = ref&lt;number&gt;(0)          // 类型: Ref&lt;number&gt;

// 自动推导（推荐，简洁且安全）
const autoStr = ref('world')           // TS 推导: Ref&lt;string&gt;
const autoArr = ref([1, 2, 3])         // TS 推导: Ref&lt;number[]&gt;

// 复杂类型需要显式标注
interface Todo { id: number; text: string }
const todo = ref&lt;Todo&gt;({ id: 1, text: '学 TypeScript' })

// reactive 自动深层推导
const user = reactive({
  name: '张三',      // name: string
  address: {         // address: { city: string; zip: string }
    city: '北京'
  }
})</code></pre>
        </div>
      </div>
    </section>

    <!-- 2. Props / Emits 类型 -->
    <section>
      <div class="section-title"><h2>2. Props & Emits 的类型约束</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>defineProps 泛型语法（★推荐★）</h4>
          <pre><code>// Props 类型定义
interface Props {
  label: string                         // 必填
  type?: 'primary' | 'secondary'        // 可选 + 联合类型
  items?: { id: number; text: string }[]  // 可选数组
}

// 搭配 withDefaults 设默认值
const props = withDefaults(defineProps&lt;Props&gt;(), {
  type: 'primary',
  items: () => []
})</code></pre>
        </div>
        <div class="demo-area">
          <h4>defineEmits 类型约束</h4>
          <pre><code>// Emits 类型定义 —— 确保事件名和参数正确
const emit = defineEmits&lt;{
  // 事件名: [参数类型]
  change: [value: string]
  submit: [data: { name: string; age: number }]
  close: []  // 无参数
}&gt;()

// 使用时 TS 会做类型检查
emit('change', 'hello')       // ✅
emit('change', 123)           // ❌ 类型错误！
emit('unknown')               // ❌ 未定义的事件！</code></pre>
        </div>
      </div>
    </section>

    <!-- 3. 获取组件实例类型 -->
    <section>
      <div class="section-title"><h2>3. 获取组件实例类型</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>InstanceType —— 获取组件暴露的类型</h4>
          <pre><code>// 方式一：导入组件后使用 InstanceType
import MyModal from './MyModal.vue'
const modalRef = ref&lt;InstanceType&lt;typeof MyModal&gt; | null&gt;(null)

// 方式二：组件通过 defineExpose 暴露方法
// MyModal.vue 中：
defineExpose({ open, close })

// 父组件中使用：
modalRef.value?.open()  // ✅ 有类型提示和检查</code></pre>
        </div>
      </div>
    </section>

    <!-- 4. Store 类型 -->
    <section>
      <div class="section-title"><h2>4. Pinia Store 的类型系统</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>Pinia 自动类型推导</h4>
          <pre><code>// Setup Store 自动推导所有类型 —— 零额外标注！
const counterStore = useCounterStore()

counterStore.count        // 推导为 number
counterStore.doubleCount  // 推导为 number
counterStore.increment()  // 推导为 () => void

// storeToRefs 也能保持类型
const { count, doubleCount } = storeToRefs(counterStore)</code></pre>
        </div>
      </div>
    </section>

    <!-- 5. declare module 类型扩展 -->
    <section>
      <div class="section-title"><h2>5. declare module —— 扩展第三方类型</h2></div>
      <div class="card">
        <div class="demo-area">
          <h4>扩展 RouteMeta（全局生效）</h4>
          <pre><code>// env.d.ts 或任意 .d.ts 文件中声明
declare module 'vue-router' {
  interface RouteMeta {
    title?: string          // 页面标题
    requiresAuth?: boolean  // 是否需要登录
    permission?: string     // 权限标识
  }
}

// 然后路由配置中就有类型提示了：
{
  path: '/admin',
  meta: {
    title: '管理后台',       // ✅ 有提示
    requiresAuth: true,     // ✅ 有提示
    permission: 'admin'     // ✅ 有提示
  }
}</code></pre>
        </div>
      </div>
    </section>

    <section>
      <div class="section-title"><h2>💡 学习建议</h2></div>
      <div class="card">
        <ol style="padding-left:20px; color:var(--color-text-dim); line-height:2.2;">
          <li><strong>不要过度标注</strong>，利用 TS 的类型推导能力</li>
          <li>defineProps 使用泛型语法，比运行时声明更简洁</li>
          <li>复杂类型定义放在 <code>types/</code> 目录统一管理</li>
          <li><strong>any 是"逃生舱"</strong>，只在不得已时使用</li>
        </ol>
      </div>
    </section>

    <div style="text-align:center; margin-top:40px;">
      <router-link to="/06-pinia" class="btn btn-secondary" style="margin-right:12px;">← Pinia</router-link>
      <router-link to="/" class="btn btn-secondary" style="margin-right:12px;">🏠 首页</router-link>
      <router-link to="/08-advanced" class="btn btn-primary">下一模块：进阶生态 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
pre { font-size: 13px; line-height: 1.7; }
</style>
