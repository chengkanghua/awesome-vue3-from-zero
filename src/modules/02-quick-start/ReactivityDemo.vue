<script setup lang="ts">
/**
 * ============================================
 *  模块4：响应式核心（Vue3 灵魂）
 * ============================================
 * Vue3 响应式基于 ES6 Proxy，比 Vue2 的 Object.defineProperty 强大得多
 *
 * 本模块内容：
 *   ref / reactive / .value 规则 / 深层响应原理
 *   shallowRef / shallowReactive / readonly
 *   响应式丢失场景 / Proxy vs defineProperty
 *   企业级选型规范
 */

import { ref, reactive, toRefs, computed, shallowRef, shallowReactive, readonly } from 'vue'

// ==================== 1. ref() —— 基础类型响应式 ====================
// ref 将值包装成 { value: T } 对象，JS 中 .value 访问/修改，模板中自动解包
const count = ref<number>(0)         // 数字
const username = ref<string>('Vue3') // 字符串
const isOnline = ref<boolean>(true)   // 布尔

function increment(): void {
  count.value++ // 👈 JS 中必须 .value（模板中自动省略）
}
function toggleOnline(): void {
  isOnline.value = !isOnline.value
}

// ref 也可以包装对象（内部会调用 reactive 转换）
const refObj = ref({ x: 1, y: 2 })  // ref 包装对象 → 底层自动 reactive
function updateRefObj(): void {
  refObj.value.x++  // 深层响应（Proxy 递归代理）
}

// ==================== 2. reactive() —— 对象/数组响应式 ====================
// reactive 直接代理对象，不需要 .value，但不可整体替换
const user = reactive({
  name: '张三',
  age: 25,
  skills: ['Vue', 'React', 'TypeScript']
})

function updateUser(): void {
  user.age++           // 👈 直接访问属性，不需要 .value
  user.name = '张三（已更新）'
}

function addSkill(): void {
  user.skills.push('Node.js')  // 数组方法被 Proxy 代理，能触发响应
}

// ⚠️ 注意：reactive 不可整体替换，会丢失响应性
function replaceUserWrong(): void {
  // ❌ 这样会丢失响应性！（user 变量指向了新对象，不再是 Proxy）
  // user = reactive({ name: '李四', age: 30, skills: [] })
}
function replaceUserRight(): void {
  // ✅ 用 Object.assign 修改属性（保持 Proxy 引用不变）
  Object.assign(user, { name: '李四', age: 30, skills: [] })
}

// ==================== 3. .value 使用规则 ====================
// 核心：JS 代码中 .value，模板中自动解包
// 演示：模板中 ref 自动解包 vs reactive 不需要 .value
const demoValueRule = ref('模板中自动解包的 ref')

// ==================== 4. 响应式丢失场景 ====================
// 场景1：解构丢失
const { name: destructuredName, age: destructuredAge } = user
// → destructuredName/destructuredAge 不再是响应式！
// → 打印出来：name = '张三'，但后续修改不会触发视图更新

// 场景2：使用 toRefs 保持响应性
const { name: userName, age: userAge } = toRefs(user)
// → userName 和 userAge 变成 ref，解构后依然响应式

// 场景3：直接赋值替换丢失
const list = reactive([1, 2, 3])
function replaceAllWrong(): void {
  // ❌ list = [4, 5, 6]  // 不能这样替换！
}
function replaceAllRight(): void {
  list.splice(0, list.length, 4, 5, 6)  // ✅ 用 splice 替换
  // 或 list.length = 0; [4,5,6].forEach(v => list.push(v))
}

// ==================== 5. 深层响应式（Proxy 递归代理）====================
const deepData = reactive({
  level1: {
    level2: {
      level3: { value: '深层数据' },
      count: 0
    }
  }
})

function updateDeep(): void {
  deepData.level1.level2.level3.value = `已修改 ${new Date().toLocaleTimeString()}`
  deepData.level1.level2.count++
}

// ==================== 6. shallowRef / shallowReactive ====================
// 浅层响应式：只追踪 .value 本身，不追踪内部属性
const shallowUser = shallowRef({ name: '浅层用户', visits: 0 })
// 修改 shallowUser.value.name = 'xxx' → 不会触发更新（浅层）
// 修改 shallowUser.value = { name: 'xxx', visits: 1 } → 会触发更新（整体替换）

const shallowData = shallowReactive({ items: ['a', 'b'], count: 0 })
// 修改 shallowData.count = 1 → 触发更新（顶层属性）
// 修改 shallowData.items.push('c') → ❌ 不触发！（深层变化不被追踪）

function updateShallowRef(): void {
  // 浅层 ref 必须整体替换 .value 才能触发更新
  shallowUser.value = { ...shallowUser.value, visits: shallowUser.value.visits + 1 }
}

// ==================== 7. readonly() —— 只读响应式 ====================
// 防止组件内部意外修改 props 或共享状态
const editableData = reactive({ name: '原始数据', version: 1 })
const readOnlyData = readonly(editableData)  // 只读代理

// readOnlyData.name = 'xxx'  // ❌ 编译警告 + 运行时警告
// editableData.name = 'xxx'  // ✅ 原始对象可改，只读代理自动同步

function mutateOriginal(): void {
  editableData.version++  // 修改原始对象 → 只读代理也会更新
}

// ==================== 8. 响应式原理核心对比 ====================
const proxyVsDefProp = computed(() => `
┌─────────────────────┬──────────────────┬─────────────────────┐
│ 特性                 │ Vue2 (defineProp) │ Vue3 (Proxy)        │
├─────────────────────┼──────────────────┼─────────────────────┤
│ 底层 API             │ Object.define... │ new Proxy()         │
│ 对象新增属性          │ ❌ 无法检测       │ ✅ 自动检测          │
│ 数组下标修改          │ ❌ 无法检测       │ ✅ 自动检测          │
│ 数组 length 修改      │ ❌ 需要 splice   │ ✅ 自动检测          │
│ 深层嵌套监听           │ 递归遍历所有属性  │ 懒代理（访问时才代理）│
│ delete 删除属性       │ ❌ 需要 Vue.delete│ ✅ 自动检测          │
│ 初始化性能            │ 慢（递归遍历）    │ 快（按需代理）        │
│ Map/Set/WeakMap      │ ❌ 不支持         │ ✅ 支持              │
│ 内存占用              │ 高（闭包保存 get/set）│ 低（Proxy 引用）   │
└─────────────────────┴──────────────────┴─────────────────────┘
`)
</script>

<template>
  <div class="card">
    <!-- ═══════════════ 1. ref() ═══════════════ -->
    <div class="demo-area">
      <h4>1. ref() —— 基本类型响应式</h4>
      <p class="demo-note">ref 设计初衷：解决 string/number/boolean 等基本类型无法被 Proxy 代理的问题</p>

      <div class="result-box">
        count = <strong>{{ count }}</strong> |
        username = <strong>{{ username }}</strong> |
        online = <strong>{{ isOnline }}</strong>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" @click="increment">count++</button>
        <input v-model="username" placeholder="修改 username" style="max-width:150px;" />
        <button class="btn btn-secondary" @click="toggleOnline">
          {{ isOnline ? '🟢 在线' : '🔴 离线' }}
        </button>
      </div>
      <p class="demo-tip">💡 模板中使用 ref 不需要 .value，Vue 自动解包。JS 代码中必须用 .value</p>


      <!-- ref 包装对象 -->
      <p class="demo-note" style="margin-top: 16px;">ref 也可以包装对象（底层自动转换为 reactive）：</p>
      <div class="result-box">
        refObj = {{ refObj }}
      </div>
      <button class="btn btn-primary" @click="updateRefObj">修改 refObj.x</button>
      <p class="demo-tip">
        ref({...}) 内部调用 reactive() 转换 → 深层属性也能被监测（双向都是 Proxy）
      </p>
    </div>

    <!-- ═══════════════ 2. reactive() ═══════════════ -->
    <div class="demo-area">
      <h4>2. reactive() —— 对象/数组响应式</h4>
      <p class="demo-note">reactive 设计初衷：复杂引用类型（对象、数组）无需 .value，属性直接访问</p>

      <div class="result-box">
        用户信息：{{ JSON.stringify(user) }}
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" @click="updateUser">修改用户</button>
        <button class="btn btn-primary" @click="addSkill">添加技能</button>
        <button class="btn btn-danger" @click="replaceUserRight">重置用户</button>
      </div>

      <div class="callout" style="margin-top: 12px;">
        <strong>⚠️ reactive 的关键限制</strong>
        <ul style="margin-top:4px; font-size:13px;">
          <li>❌ 不能整体替换：<code>user = reactive({...})</code> → 丢失响应性</li>
          <li>✅ 修改方法：<code>Object.assign(user, {...})</code> 或直接修改属性</li>
          <li>❌ 解构丢失响应性：<code>const { name } = user</code> → name 不再响应</li>
          <li>✅ 解构保持：<code>const { name } = toRefs(user)</code></li>
        </ul>
      </div>
    </div>

    <!-- ═══════════════ 3. ref vs reactive 选型规范 ═══════════════ -->
    <div class="demo-area">
      <h4>3. ref() vs reactive() —— 企业级选型规范 ★</h4>
      <table class="mini-table">
        <thead>
          <tr><th>维度</th><th>ref()</th><th>reactive()</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>支持类型</strong></td><td class="text-green">基本类型 + 对象</td><td>仅对象/数组</td></tr>
          <tr><td><strong>.value 访问</strong></td><td>JS 中必须 .value</td><td class="text-green">不需要 .value</td></tr>
          <tr><td><strong>整体替换</strong></td><td class="text-green">✅ .value = newVal</td><td>❌ 会丢失响应性</td></tr>
          <tr><td><strong>解构后响应</strong></td><td class="text-green">✅ 保持响应</td><td>❌ 丢失（需 toRefs）</td></tr>
          <tr><td><strong>模板中自动解包</strong></td><td class="text-green">✅ 自动</td><td>✅ 直接访问</td></tr>
          <tr><td><strong>Vue3 官方推荐</strong></td><td class="text-green">🌟 主推</td><td>特定场景</td></tr>
        </tbody>
      </table>

      <div class="callout callout-green" style="margin-top: 12px;">
        <strong>🎯 企业级推荐规范</strong><br/>
        <span style="font-size:13px; color:var(--color-text-dim);">
          ① <strong>优先使用 ref()</strong> —— 统一 .value 访问，可整体替换，解构安全<br/>
          ② 表单对象（多字段聚合）用 <strong>reactive()</strong> —— 避免大量 .value<br/>
          ③ API 返回的列表用 <strong>ref([])</strong> —— 整体替换分页数据更方便
        </span>
      </div>
    </div>

    <!-- ═══════════════ 4. 响应式丢失 + toRefs ═══════════════ -->
    <div class="demo-area">
      <h4>4. 响应式丢失场景 + toRefs 解构保持</h4>

      <p class="demo-note">① 直接解构 → 丢失响应：</p>
      <div class="result-box">
        解构后（非响应式）：name = {{ destructuredName }}, age = {{ destructuredAge }}
        <br/><span style="font-size:12px;color:var(--color-text-dim);">→ 修改 user.name 后这里不会更新</span>
      </div>

      <p class="demo-note" style="margin-top: 12px;">② toRefs 解构 → 保持响应：</p>
      <div class="result-box">
        toRefs 后（响应式）：name = {{ userName }}, age = {{ userAge }}
        <br/><span style="font-size:12px;color:var(--color-primary);">→ 修改 user.name 后这里实时更新 ✅</span>
      </div>

      <p class="demo-note" style="margin-top: 12px;">③ 数组整体替换错误 vs 正确：</p>
      <div class="result-box">
        当前列表：{{ list }}
      </div>
      <button class="btn btn-primary" @click="replaceAllRight">
        正确替换（splice）
      </button>
    </div>

    <!-- ═══════════════ 5. 深层响应演示 ═══════════════ -->
    <div class="demo-area">
      <h4>5. Vue3 深层响应式 —— Proxy 递归懒代理</h4>
      <p class="demo-note">
        Vue3 采用 <strong>懒代理</strong>：访问到深层对象时才创建 Proxy，比 Vue2 递归 defineProperty 更高效
      </p>
      <div class="result-box">
        {{ deepData.level1.level2.level3.value }}
        <br/>第 2 层修改次数：{{ deepData.level1.level2.count }}
      </div>
      <button class="btn btn-primary" @click="updateDeep">修改深层数据</button>
      <p class="demo-tip">
        ⚡ Vue2 Object.defineProperty 需要递归遍历所有嵌套属性 → 初始化慢<br/>
        ⚡ Vue3 Proxy 懒代理 → 只代理访问到的属性 → 初始化快
      </p>
    </div>

    <!-- ═══════════════ 6. shallowRef / shallowReactive ═══════════════ -->
    <div class="demo-area">
      <h4>6. shallowRef / shallowReactive —— 浅层响应式</h4>
      <p class="demo-note">
        仅追踪顶层变化，深层不追踪。适用于大型数据列表或只读数据，减少响应式开销
      </p>

      <div class="result-box">
        shallowUser.visits = {{ shallowUser.visits }}
        (name 修改不触发更新)
      </div>
      <button class="btn btn-primary" @click="updateShallowRef">
        visits++（整体替换触发）
      </button>
      <p class="demo-tip">
        ⚠️ shallowRef：修改内部属性不触发更新，必须整体替换 .value<br/>
        🎯 适用场景：列表引用不变但内容频繁变化时（如表单字段、图表数据）
      </p>
    </div>

    <!-- ═══════════════ 7. readonly ═══════════════ -->
    <div class="demo-area">
      <h4>7. readonly() —— 只读响应式，防止数据误修改</h4>
      <p class="demo-note">
        创建只读代理，修改会触发警告。适合：组件 props 传递、全局常量、共享状态保护
      </p>

      <div class="result-box">
        原始数据：{{ JSON.stringify(editableData) }}
        <br/>只读代理：{{ JSON.stringify(readOnlyData) }}
      </div>
      <button class="btn btn-primary" @click="mutateOriginal">
        修改原始数据 → 只读代理同步更新
      </button>
      <p class="demo-tip">
        💡 修改原始对象 → 只读代理自动更新（引用的是同一个对象）<br/>
        💡 修改只读代理 → ❌ 编译/运行时双重警告
      </p>
    </div>

    <!-- ═══════════════ 8. Proxy vs defineProperty ═══════════════ -->
    <div class="demo-area" style="border-bottom:none;">
      <h4>8. Proxy vs Object.defineProperty 全面对比</h4>
      <pre style="font-size:13px; line-height:1.8;">{{ proxyVsDefProp }}</pre>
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
.btn-row {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  flex-wrap: wrap;
  align-items: center;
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

.mini-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin: 8px 0;
}
.mini-table th {
  background: var(--color-bg, #f3f4f6);
  padding: 6px 10px;
  text-align: left;
  border-bottom: 2px solid var(--color-border, #e5e7eb);
}
.mini-table td {
  padding: 6px 10px;
  border-bottom: 1px solid var(--color-border, #e5e7eb);
  color: var(--color-text-dim, #666);
}
.text-green { color: var(--color-primary, #10b981); font-weight: 600; }
</style>
