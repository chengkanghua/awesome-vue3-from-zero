<script setup lang="ts">
/**
 * ============================================
 *  模块2：声明式渲染 + 模块3：模板语法全集
 * ============================================
 * Vue 的核心：用声明式模板驱动视图，你只需管数据，DOM 自动更新
 *
 * 模块2： 插值/响应式认知/v-bind 单向绑定
 * 模块3： 条件渲染/列表渲染/事件绑定/双向绑定
 */

import { ref, reactive, nextTick } from 'vue'

// ==================== 模块2：声明式渲染 ====================

/** 2.1 插值表达式 {{ }} —— 支持表达式，不支持语句 */
const greeting = ref('Hello Vue3！')
const a = ref(10)
const b = ref(20)
const userBio = ref('一位热情的 Vue 开发者')

// 演示：哪些可行 vs 不可行（说明放在模板注释中）
const interpolationDemo = true

/** 2.2 v-cloak 解决插值闪烁 */
// 问题：Vue 未加载完成时，页面短暂显示原始 {{ }} 代码
// 方案：给挂载点加 v-cloak 属性 + CSS [v-cloak] { display: none }
// Vue 完成编译后自动移除 v-cloak 属性，元素显示
const showCloakDemo = ref(false)

/** 2.3 v-bind 单向绑定 —— 数据 → DOM */
// v-bind:属性名="表达式"  简写 :属性名="表达式"
const dynamicId = ref('dynamic-section')
const isDisabled = ref(false)
const customAttr = ref('my-custom-value')

// 动态绑定 class
const isActive = ref(true)
const hasError = ref(false)

// 动态绑定 style
const boxBgColor = ref('#10b981')
const boxFontSize = ref(18)
const boxWidth = ref(200)

// 布尔属性绑定
const isReadonly = ref(false)

// ==================== 模块3：模板语法全集 ====================

/** 3.1 条件渲染：v-if / v-else-if / v-else */
const score = ref(85)  // 分数演示多分支
const gradeText = ref('')

/** 3.2 v-if vs v-show 底层原理对比 */
const showIfContent = ref(true)
const showShowContent = ref(true)

function toggleIfVsShow() {
  showIfContent.value = !showIfContent.value
  showShowContent.value = !showShowContent.value
}

/** 3.3 v-for 列表渲染 */
const fruitList = ref([
  { id: 1, name: '苹果', emoji: '🍎', price: 5 },
  { id: 2, name: '香蕉', emoji: '🍌', price: 3 },
  { id: 3, name: '橙子', emoji: '🍊', price: 4 },
  { id: 4, name: '葡萄', emoji: '🍇', price: 8 },
])

function addFruit() {
  // push 是 Vue3 重写的数组方法，能触发响应式更新
  fruitList.value.push({
    id: Date.now(),
    name: `水果${fruitList.value.length + 1}`,
    emoji: '🍓',
    price: Math.floor(Math.random() * 10) + 1
  })
}

function removeFruit(id: number) {
  fruitList.value = fruitList.value.filter(f => f.id !== id)
}

// 遍历对象演示
const userInfo = reactive({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com',
  role: '管理员'
})

// 遍历数字范围演示
const rangeN = ref(5)

/** 3.4 事件绑定 v-on */
const clickCount = ref(0)

function handleClick(count: number = 1) {
  clickCount.value += count
}

function handleSubmit(event: Event) {
  event.preventDefault()  // 阻止默认提交行为（与 @submit.prevent 等效）
  alert('表单提交被拦截！（演示 .prevent 修饰符）')
}

// v-on 修饰符
const stopClickCount = ref(0)
const preventClickCount = ref(0)
const onceClickCount = ref(0)
// 事件冒泡演示：父元素的点击计数
const parentClickCount = ref(0)

/** 3.5 双向绑定 v-model */
const inputText = ref('')
const textareaText = ref('')
const isChecked = ref(false)
const checkedNames = ref<string[]>([]) // checkbox 数组
const pickedRadio = ref('')
const selectedOption = ref('vue')

// v-model 修饰符
const lazyText = ref('')
const numberInput = ref<number | string>(0)  // .number 自动转为数字
const trimText = ref('')
</script>

<template>
  <div class="card">
    <!-- ═══════════════ 2.1 插值表达式 ═══════════════ -->
    <div class="demo-area">
      <h4>2.1 插值表达式 `{{ }}` —— 声明式渲染核心</h4>

      <!-- 基本插值 -->
      <p class="demo-note">支持：变量 / 表达式 / 三元 / 运算 / 方法调用</p>
      <div class="result-box">
        <div>变量：{{ greeting }}</div>
        <div>表达式：a + b = {{ a + b }}</div>
        <div>三元：{{ score >= 60 ? '及格 ✅' : '不及格 ❌' }}</div>
        <div>方法调用：{{ userBio.toUpperCase() }}</div>
      </div>

      <!-- ⚠️ 不支持语句（说明） -->
      <p class="demo-warn">
        ❌ 不支持语句：
        <code v-pre>{{ if (true) { ... } }}</code> /
        <code v-pre>{{ let x = 1 }}</code> /
        <code v-pre>{{ for(...) }}</code>
        → 逻辑请写在 &lt;script setup&gt; 中
      </p>
    </div>

    <!-- ═══════════════ 2.2 v-cloak 插值闪烁 ═══════════════ -->
    <div class="demo-area">
      <h4>2.2 v-cloak —— 解决插值闪烁问题</h4>
      <p class="demo-note">
        问题：Vue 未初始化时，页面短暂显示原始 <code v-pre>{{ }}</code> 代码<br/>
        方案：加 <code>v-cloak</code> + CSS <code>[v-cloak] { display: none }</code>
      </p>
      <pre v-code v-pre><code>// CSS（放在全局或 App.vue）：
[v-cloak] { display: none; }

// HTML：
&lt;div id="app" v-cloak&gt;  ← Vue 编译完成后自动移除此属性
  \{{ message }}
&lt;/div&gt;</code></pre>
    </div>

    <!-- ═══════════════ 2.3 v-bind 单向绑定 ═══════════════ -->
    <div class="demo-area">
      <h4>2.3 v-bind (:属性名) —— 单向数据绑定</h4>
      <p class="demo-note">
        数据 → DOM 单向流动。改数据 → 视图自动更新；改 DOM → 数据不变
      </p>

      <!-- 动态属性 + 动态 class -->
      <p :id="dynamicId" :data-custom="customAttr" style="margin-bottom:8px;">
        → 这个 p 的 id="{{ dynamicId }}" 和 data-custom="{{ customAttr }}" 是动态的（F12 查看）
      </p>

      <!-- 动态 class 对象语法 -->
      <p class="demo-note" style="margin-top: 12px;">动态 class — 对象语法（条件控制显隐）：</p>
      <div
        :class="{
          'bg-green': isActive,
          'bg-red': hasError,
          'text-white': isActive || hasError
        }"
        class="class-demo-box"
      >
        :class 动态绑定
      </div>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button class="btn btn-secondary btn-sm" @click="isActive = !isActive">
          {{ isActive ? '✅ active' : '⬜ active' }}
        </button>
        <button class="btn btn-secondary btn-sm" @click="hasError = !hasError">
          {{ hasError ? '❌ error' : '⬜ error' }}
        </button>
      </div>

      <!-- 动态 style 对象语法 -->
      <p class="demo-note" style="margin-top: 12px;">动态 style — 对象语法：</p>
      <div
        :style="{
          backgroundColor: boxBgColor,
          fontSize: boxFontSize + 'px',
          width: boxWidth + 'px',
          height: '40px',
          lineHeight: '40px',
          textAlign: 'center',
          borderRadius: '8px',
          color: '#fff',
          transition: 'all 0.3s'
        }"
      >
        :style 动态
      </div>
      <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
        <input v-model="boxBgColor" placeholder="颜色" style="max-width: 100px;" />
        <input v-model.number="boxFontSize" type="number" placeholder="字号" style="max-width: 80px;" />
        <input v-model.number="boxWidth" type="number" placeholder="宽度" style="max-width: 80px;" />
      </div>

      <!-- 布尔属性绑定 -->
      <p class="demo-note" style="margin-top: 12px;">布尔属性绑定：</p>
      <input type="text" placeholder="试试输入..." :disabled="isDisabled" :readonly="isReadonly" />
      <button class="btn btn-secondary btn-sm" @click="isDisabled = !isDisabled" style="margin-left: 8px;">
        {{ isDisabled ? '✅ 已禁用' : '⬜ 可用' }}
      </button>
      <button class="btn btn-secondary btn-sm" @click="isReadonly = !isReadonly" style="margin-left: 8px;">
        {{ isReadonly ? '📖 只读' : '✏️ 可写' }}
      </button>
    </div>

    <!-- ═══════════════ 2.4 数据驱动视图 vs 命令式编程 ═══════════════ -->
    <div class="demo-area">
      <h4>2.4 理解：数据驱动视图（声明式）vs 命令式（原生 JS）</h4>
      <pre v-code v-pre><code>// ❌ 命令式（原生 JS）—— 手动操作 DOM
const count = 0
document.getElementById('btn').addEventListener('click', () => {
  count++                                   // 改数据
  document.getElementById('display').textContent = count  // 手动改 DOM
})

// ✅ 声明式（Vue）—— 只管数据，DOM 自动更新
const count = ref(0)
// 模板: &lt;span&gt;\{{ count }}&lt;/span&gt;
//     &lt;button @click="count++"&gt;+1&lt;/button&gt;
// → 改 count，视图自动更新，不需要手动操作 DOM！
</code></pre>
    </div>

    <!-- ═══════════════ 🌟 分隔线 ═══════════════ -->
    <div class="module-divider">
      <span>⬇ 模块3：模板语法全集 ⬇</span>
    </div>

    <!-- ═══════════════ 3.1 条件渲染 ═══════════════ -->
    <div class="demo-area">
      <h4>3.1 条件渲染：v-if / v-else-if / v-else</h4>
      <p class="demo-note">
        根据条件决定是否渲染 DOM 元素（条件为假时 <strong>真实销毁/创建元素</strong>）
      </p>

      <!-- 分数等级演示 -->
      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <span>分数：</span>
        <input v-model.number="score" type="number" style="max-width: 100px;" min="0" max="100" />
        <span style="color:var(--color-primary); font-weight:bold;">
          →
          <span v-if="score >= 90">🏅 优秀</span>
          <span v-else-if="score >= 80">👍 良好</span>
          <span v-else-if="score >= 60">😊 及格</span>
          <span v-else>📚 继续加油</span>
        </span>
      </div>
    </div>

    <!-- ═══════════════ 3.2 v-if vs v-show ═══════════════ -->
    <div class="demo-area">
      <h4>3.2 v-if vs v-show —— 底层原理对比 + 性能选型 ★</h4>

      <table class="mini-table">
        <thead>
          <tr><th></th><th>v-if</th><th>v-show</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>原理</strong></td><td>真实销毁/创建 DOM</td><td>CSS display:none 切换</td></tr>
          <tr><td><strong>初始渲染</strong></td><td class="text-red">条件为假时不渲染（省）</td><td class="text-red">始终渲染（耗）</td></tr>
          <tr><td><strong>切换开销</strong></td><td class="text-red">高（销毁+重建）</td><td class="text-green">低（仅改 CSS）</td></tr>
          <tr><td><strong>适用场景</strong></td><td>切换频率低</td><td>切换频率高</td></tr>
          <tr><td><strong>典型用例</strong></td><td>登录/未登录页面切换</td><td>弹窗显隐、Tab 切换</td></tr>
        </tbody>
      </table>

      <button class="btn btn-primary" @click="toggleIfVsShow" style="margin-top: 12px;">
        切换显示状态
      </button>
      <div style="margin-top: 12px; display:flex; gap: 16px;">
        <div class="result-box" style="flex:1;">
          <strong>v-if</strong>
          <div v-if="showIfContent" style="padding:12px; background:#ecfdf5; border-radius:6px; margin-top:8px;">
            ✅ v-if 可见 —— 实际上它在 DOM 中
          </div>
          <div v-if="!showIfContent" style="color:var(--color-text-dim); margin-top:8px;">
            ❌ v-if 隐藏 —— 从 DOM 中完全移除！（F12 验证）
          </div>
        </div>
        <div class="result-box" style="flex:1;">
          <strong>v-show</strong>
          <div v-show="showShowContent" style="padding:12px; background:#eff6ff; border-radius:6px; margin-top:8px;">
            ✅ v-show 可见
          </div>
          <div v-show="!showShowContent" style="color:var(--color-text-dim); margin-top:8px;">
            👁️ v-show 隐藏 —— DOM 还在，只是 display:none（F12 验证）
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════ 3.3 v-for 列表渲染 ═══════════════ -->
    <div class="demo-area">
      <h4>3.3 v-for 列表渲染 + key 的最佳实践 ★</h4>

      <!-- v-for 遍历数组 -->
      <p class="demo-note">遍历数组（of 和 in 均可，推荐 of）：</p>
      <ul class="fruit-list">
        <li v-for="(fruit, index) in fruitList" :key="fruit.id">
          <span class="fruit-info">{{index}}  {{ fruit.emoji }} {{ fruit.name }} </span>
          <span class="fruit-index">¥{{ fruit.price }}</span>
          <button class="btn btn-danger btn-xs" @click="removeFruit(fruit.id)">删除</button>
        </li>
      </ul>
      <button class="btn btn-primary" @click="addFruit" style="margin-top: 8px;">添加水果</button>

      <!-- key 的作用说明 -->
      <div class="callout" style="margin-top: 16px;">
        <strong>🔑 key 的作用（必知必会）</strong>
        <ul style="margin-top:4px; font-size:13px; color:var(--color-text-dim);">
          <li>Vue 用 key 追踪每个节点的身份，<strong>高效 diff 复用 DOM</strong></li>
          <li>❌ 不要用 index 做 key：数据顺序改变时，key 错位导致渲染错误</li>
          <li>✅ 用唯一标识（id）：数据增删改时 DOM 正确复用</li>
          <li>组件上必须加 key：强制 Vue 重新创建组件实例</li>
        </ul>
      </div>

      <!-- v-for 遍历对象 -->
      <p class="demo-note" style="margin-top: 12px;">遍历对象（value, key, index）：</p>
      <div class="result-box">
        <div v-for="(value, key, index) in userInfo" :key="key">
          {{ index }}. <strong>{{ key }}</strong>: {{ value }}
        </div>
      </div>

      <!-- v-for 遍历数字 -->
      <p class="demo-note" style="margin-top: 12px;">遍历数字范围（1~n）：</p>
      <input v-model.number="rangeN" type="number" min="1" max="10" style="max-width:80px;" />
      <span class="demo-tag" v-for="n in rangeN" :key="n" style="margin-left:4px;">{{ n }}</span>
    </div>

    <!-- ═══════════════ 3.3.1 v-if 与 v-for 优先级 ═══════════════ -->
    <div class="demo-area">
      <h4>3.3 补充：v-if 与 v-for 混用优先级坑点</h4>
      <div class="callout callout-warn">
        <strong>⚠️ Vue3 中 v-for 优先级高于 v-if</strong>（与 Vue2 相反！）
        <br/>→ v-for 先执行 → v-if 判断 → 如果 v-if 依赖 v-for 的变量才 OK
        <br/>→ 但官方 <strong>不推荐同一元素同时使用 v-if 和 v-for</strong>
        <br/>→ 最佳实践：用 computed 先过滤数据，再 v-for 渲染
      </div>
      <pre v-code v-pre><code>// ❌ 不推荐（同一元素）
&lt;li v-for="item in items" :key="item.id" v-if="item.active"&gt;
  \{{ item.name }}
&lt;/li&gt;

// ✅ 推荐（computed 过滤）
// computed 预先过滤出需要的项，v-for 只遍历结果数组，避免同时使用 v-if 和 v-for
// 过滤条件 i => i.active   // 自动从中筛选出 active === true
const activeItems = computed(() => items.value.filter(i => i.active))
// 模板：&lt;li v-for="item in activeItems" :key="item.id"&gt;</code></pre>
    </div>

    <!-- ═══════════════ 3.4 v-on 事件绑定 ═══════════════ -->
    <div class="demo-area">
      <h4>3.4 v-on (@事件名) —— 事件绑定 + 修饰符</h4>

      <!-- 基本事件绑定 -->
      <p class="demo-note">基本事件 + 传参 + $event：</p>
      <div class="result-box">
        点击次数：<strong>{{ clickCount }}</strong>
      </div>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <!-- @click 简写，不传参 -->
        <button class="btn btn-primary" @click="handleClick()">+1</button>
        <!-- 传参 -->
        <button class="btn btn-primary" @click="handleClick(5)">+5</button>
        <!-- $event 访问原生事件对象 -->
        <button class="btn btn-secondary" @click="clickCount = 0">清零</button>
      </div>

      <!-- 事件修饰符 -->
      <p class="demo-note" style="margin-top: 16px;">事件修饰符：</p>
      <table class="mini-table">
        <thead>
          <tr><th>修饰符</th><th>作用</th><th>等价原生 JS</th></tr>
        </thead>
        <tbody>
          <tr><td><code>.stop</code></td><td>阻止事件冒泡</td><td>event.stopPropagation()</td></tr>
          <tr><td><code>.prevent</code></td><td>阻止默认行为</td><td>event.preventDefault()</td></tr>
          <tr><td><code>.self</code></td><td>仅自身触发（不含子元素冒泡）</td><td>event.target === event.currentTarget</td></tr>
          <tr><td><code>.once</code></td><td>只触发一次后自动解绑</td><td>手动 removeEventListener</td></tr>
          <tr><td><code>.passive</code></td><td>不阻止默认行为（提升滚动性能）</td><td>{ passive: true }</td></tr>
        </tbody>
      </table>

      <!-- 事件冒泡演示 -->
      <div class="stop-bubble-demo" style="display:flex; gap:16px; margin-top:12px; flex-wrap:wrap;">
        <!-- 左侧：无 .stop（会冒泡到父 div） -->
        <div
          class="bubble-parent"
          @click="parentClickCount++"
        >
          外层 div（点我会冒泡）
          <br/><span style="font-size:11px; opacity:0.7;">父被点：{{ parentClickCount }} 次</span>
          <button
            class="bubble-btn"
            @click="stopClickCount++"
          >
            无 .stop：{{ stopClickCount }}
          </button>
          <span style="font-size:11px; color:#ef4444;">⚠ 点按钮 → 父级也触发</span>
        </div>

        <!-- 右侧：有 .stop（阻止冒泡） -->
        <div
          class="bubble-parent"
          @click="parentClickCount++"
        >
          外层 div（点我会冒泡）
          <br/><span style="font-size:11px; opacity:0.7;">父被点：{{ parentClickCount }} 次</span>
          <button
            class="bubble-btn"
            @click.stop="stopClickCount++"
          >
            .stop 阻止：{{ stopClickCount }}
          </button>
          <span style="font-size:11px; color:#10b981;">✅ 点按钮 → 父级不触发</span>
        </div>
      </div>

      <p class="demo-tip">
        💡 事件冒泡：点击子元素 → 事件从子→父→祖先逐层向上传播<br/>
        💡 <code>.stop</code> 等价于 <code>event.stopPropagation()</code>：阻断冒泡，父级不再收到事件
      </p>

      <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" @click.once="onceClickCount++">
          .once 只一次: {{ onceClickCount }}
        </button>
        <form @submit.prevent="handleSubmit" style="display:inline;">
          <button class="btn btn-secondary btn-sm" type="submit">
            .prevent 阻止提交
          </button>
        </form>
      </div>

      <!-- 键盘修饰符 -->
      <p class="demo-note" style="margin-top: 16px;">键盘修饰符：</p>
      <input
        placeholder="按 Enter 触发 / 按 Esc 清除"
        v-model="inputText"
        @keyup.enter="clickCount++"
        @keyup.esc="inputText = ''"
        style="width: 100%; max-width: 350px;"
      />
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:4px;">
        常用：.enter / .esc / .space / .delete / .tab / .up / .down / .left / .right<br/>
        系统修饰符：.ctrl / .alt / .shift / .meta（Mac 的 Cmd）→ 如 @keyup.ctrl.enter
      </p>
    </div>

    <!-- ═══════════════ 3.5 v-model 双向绑定 ═══════════════ -->
    <div class="demo-area">
      <h4>3.5 v-model —— 双向数据绑定（★ 最重要 ★）</h4>
      <p class="demo-note">
        v-model = :value + @input 的语法糖。数据变化 → 视图更新，用户输入 → 数据更新
      </p>

      <!-- input text -->
      <div class="form-row">
        <label>文本输入：</label>
        <input v-model="inputText" placeholder="输入点什么..." />
        <span class="label-result">→ 实时值："{{ inputText }}"</span>
      </div>

      <!-- textarea -->
      <div class="form-row">
        <label>多行文本：</label>
        <textarea v-model="textareaText" rows="3" placeholder="多行..." style="width:100%; max-width:350px;"></textarea>
        <span class="label-result">→ 字符数：{{ textareaText.length }}</span>
      </div>

      <!-- checkbox 单个 -->
      <div class="form-row">
        <label><input type="checkbox" v-model="isChecked" /> 复选框</label>
        <span class="label-result">→ {{ isChecked ? '✅ 已勾选' : '⬜ 未勾选' }}</span>
      </div>

      <!-- checkbox 多选数组 -->
      <div class="form-row">
        <label>多选框（数组绑定）：</label>
        <div style="display:flex; gap:16px; flex-wrap:wrap;">
          <label><input type="checkbox" v-model="checkedNames" value="Vue" /> Vue</label>
          <label><input type="checkbox" v-model="checkedNames" value="React" /> React</label>
          <label><input type="checkbox" v-model="checkedNames" value="Angular" /> Angular</label>
        </div>
        <span class="label-result">→ 已选：{{ checkedNames.length ? checkedNames.join(', ') : '(无)' }}</span>
      </div>

      <!-- radio -->
      <div class="form-row">
        <label>单选框：</label>
        <div style="display:flex; gap:16px; flex-wrap:wrap;">
          <label><input type="radio" v-model="pickedRadio" value="vue" /> Vue</label>
          <label><input type="radio" v-model="pickedRadio" value="react" /> React</label>
          <label><input type="radio" v-model="pickedRadio" value="svelte" /> Svelte</label>
        </div>
        <span class="label-result">→ 已选：{{ pickedRadio || '(未选择)' }}</span>
      </div>

      <!-- select -->
      <div class="form-row">
        <label>下拉选择：</label>
        <select v-model="selectedOption">
          <option disabled value="">请选择</option>
          <option value="vue">⚡ Vue 3</option>
          <option value="react">⚛️ React 18</option>
          <option value="angular">🅰️ Angular 17</option>
          <option value="svelte">🔥 Svelte 5</option>
        </select>
        <span class="label-result">→ 已选：{{ selectedOption }}</span>
      </div>

      <!-- v-model 修饰符 -->
      <p class="demo-note" style="margin-top: 20px;">v-model 修饰符：</p>
      <table class="mini-table">
        <thead>
          <tr><th>修饰符</th><th>作用</th><th>示例</th></tr>
        </thead>
        <tbody>
          <tr><td><code>.lazy</code></td><td>从 input 事件改为 change 事件（失焦后才更新）</td><td>搜索框（减少请求）</td></tr>
          <tr><td><code>.number</code></td><td>自动将输入转为 number 类型</td><td>年龄、价格输入</td></tr>
          <tr><td><code>.trim</code></td><td>自动去除首尾空格</td><td>用户名、邮箱</td></tr>
        </tbody>
      </table>

      <div class="form-row">
        <label>.lazy：</label>
        <input v-model.lazy="lazyText" placeholder="输入后失焦才更新..." />
        <span class="label-result">→ "{{ lazyText }}"</span>
      </div>
      <div class="form-row">
        <label>.number：</label>
        <input v-model.number="numberInput" type="number" placeholder="自动转数字" />
        <span class="label-result">→ {{ numberInput }} (typeof: {{ typeof numberInput }})</span>
      </div>
      <div class="form-row">
        <label>.trim：</label>
        <input v-model.trim="trimText" placeholder="前后空格自动去除..." />
        <span class="label-result">→ "{{ trimText }}"</span>
      </div>
    </div>

    <!-- ═══════════════ 数组更新监测 ═══════════════ -->
    <div class="demo-area">
      <h4>📌 数组更新监测 —— Vue3 重写的数组方法</h4>
      <table class="mini-table">
        <thead>
          <tr><th>✅ 能触发响应式更新</th><th>❗ 需整体替换数组</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>push() pop() shift() unshift()</code><br/>
              <code>splice() sort() reverse()</code>
            </td>
            <td>
              <code>arr[index] = newVal</code>（直接下标赋值）<br/>
              <code>arr.length = 0</code>（修改 length）
            </td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        💡 补丁：<code>arr.value[index] = newVal</code> 在 Vue3 ref 中其实也能触发（Proxy 代理了整个数组）
        <br/>但仍推荐用 <code>splice()</code> 修改，或用 <code>arr.value = arr.value.map(...)</code> 整体替换
      </p>
    </div>
  </div>
</template>

<style scoped>
/* ===== 通用 ===== */
.demo-area {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px dashed var(--color-border, #e5e7eb);
}
.demo-area h4 {
  color: var(--color-warning, #161615);
  margin-bottom: 8px;
  font-size: 16px;
}
.demo-note {
  font-size: 13px;
  color: var(--color-text-dim, #666);
  margin-bottom: 8px;
  line-height: 1.8;
}
.demo-warn {
  font-size: 12px;
  color: #dc2626;
  background: #fef2f2;
  padding: 8px 12px;
  border-radius: 6px;
  margin-top: 8px;
}

/* ===== 模块分隔线 ===== */
.module-divider {
  text-align: center;
  margin: 32px 0;
  color: var(--color-primary, #10b981);
  font-weight: 700;
  font-size: 14px;
  border-top: 2px solid var(--color-primary, #10b981);
  padding-top: 8px;
}

/* ===== 卡片 callout ===== */
.callout {
  background: #eff6ff;
  border-left: 4px solid var(--color-primary, #10b981);
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.9;
}
.callout-warn {
  background: #545041;
  border-left-color: var(--color-warning, #f59e0b);
}

/* ===== 小型表格 ===== */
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
.mini-table code {
  background: var(--color-bg);
  padding: 1px 4px;
  border-radius: 3px;
  font-size: 12px;
}
.text-green { color: var(--color-primary, #10b981); font-weight: 600; }
.text-red { color: #dc2626; font-weight: 600; }

/* ===== 类演示盒子 ===== */
.class-demo-box {
  padding: 12px;
  border-radius: 8px;
  margin-top: 8px;
  text-align: center;
  font-weight: 600;
  transition: all 0.3s;
}
.bg-green { background-color: #10b981; }
.bg-red { background-color: #ef4444; }
.text-white { color: #fff; }

/* ===== 水果列表 ===== */
.fruit-list {
  list-style: none;
  padding: 0;
}
.fruit-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--color-bg, #f9fafb);
  border-radius: 8px;
  margin-bottom: 6px;
  font-size: 14px;
}
.fruit-index {
  color: var(--color-text-dim);
  font-size: 12px;
  margin: 0 12px;
}

/* ===== 表单行 ===== */
.form-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.form-row label {
  min-width: 90px;
  font-size: 14px;
  font-weight: 500;
}
.label-result {
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 500;
}

/* ===== 演示标签 ===== */
.demo-tag {
  display: inline-block;
  background: var(--color-primary);
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

/* ===== 按钮尺寸 ===== */
.btn-sm {
  font-size: 12px !important;
  padding: 4px 10px !important;
}
.btn-xs {
  font-size: 11px !important;
  padding: 2px 8px !important;
}

/* ===== 事件冒泡演示 ===== */
.stop-bubble-demo {
  gap: 16px;
}
.bubble-parent {
  flex: 1;
  min-width: 200px;
  padding: 12px;
  background: var(--color-bg, #f3f4f6);
  border: 2px dashed var(--color-border, #e5e7eb);
  border-radius: 10px;
  cursor: pointer;
  text-align: center;
  font-size: 14px;
  line-height: 1.8;
  transition: all 0.2s;
}
.bubble-parent:hover {
  border-color: var(--color-primary, #10b981);
}
.bubble-btn {
  display: block;
  margin: 8px auto;
  padding: 6px 16px;
  background: var(--color-primary, #10b981);
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
}
</style>
