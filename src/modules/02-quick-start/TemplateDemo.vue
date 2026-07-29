<script setup lang="ts">
/**
 * ============================================
 *  模板语法 & 指令 演示
 * ============================================
 * Vue 的模板语法让你用声明式的方式描述 UI
 * 核心概念：数据驱动视图 —— 只管修改数据，DOM 自动更新
 */

import { ref } from 'vue'

// ==================== 1. 文本插值 {{ }} ====================
const message = ref('Hello Vue3！')
const htmlContent = ref('<span style="color:red">红色文字</span>')

// ==================== 2. v-bind 动态绑定属性 ====================
const dynamicId = ref('my-div')
const isDisabled = ref(false)
const imgUrl = ref('https://vite.dev/logo.svg')
const dynamicStyle = ref({
  color: '#10b981',
  fontSize: '18px',
  fontWeight: 'bold'
})

// ==================== 3. v-if / v-show 条件渲染 ====================
const showContent = ref(true)

function toggleShow() {
  showContent.value = !showContent.value
}

// ==================== 4. v-for 列表渲染 ====================
const fruits = ref([
  { id: 1, name: '苹果', emoji: '🍎' },
  { id: 2, name: '香蕉', emoji: '🍌' },
  { id: 3, name: '橙子', emoji: '🍊' },
  { id: 4, name: '葡萄', emoji: '🍇' }
])

function addFruit() {
  const newFruit = { id: Date.now(), name: `水果${fruits.value.length + 1}`, emoji: '🍓' }
  fruits.value.push(newFruit)
}

function removeFruit(id: number) {
  fruits.value = fruits.value.filter(f => f.id !== id)
}

// ==================== 5. v-on 事件处理 ====================
const clickCount = ref(0)

function handleClick() {
  clickCount.value++
}

function handleKeydown(e: KeyboardEvent) {
  console.log('你按下了：', e.key)
}

// ==================== 6. v-model 双向绑定 ====================
const inputText = ref('')
const checked = ref(false)
const selectedFruit = ref('苹果')
const textareaText = ref('')
</script>

<template>
  <div class="card">
    <!-- 1. 文本插值 -->
    <div class="demo-area">
      <h4>1. 文本插值 & v-html</h4>
      <p>{{ message }}</p>
      <p v-html="htmlContent"></p>
      <p style="font-size:12px; color:var(--color-text-dim);">
        注意：v-html 有 XSS 风险，仅在信任内容时使用
      </p>
    </div>

    <!-- 2. v-bind -->
    <div class="demo-area">
      <h4>2. v-bind 动态绑定</h4>
      <p :id="dynamicId" :style="dynamicStyle">
        → 这个段落的 id 和 style 都是动态绑定的
      </p>
      <button :disabled="isDisabled" class="btn btn-primary" style="margin-right:8px;">
        {{ isDisabled ? '已禁用' : '可点击' }}
      </button>
      <button class="btn btn-secondary" @click="isDisabled = !isDisabled">
        切换禁用
      </button>
    </div>

    <!-- 3. v-if / v-show -->
    <div class="demo-area">
      <h4>3. v-if vs v-show（条件渲染）</h4>
      <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:8px;">
        v-if：条件为假时移除 DOM（切换开销大）<br/>
        v-show：条件为假时 display:none（初始渲染开销大）
      </p>
      <button class="btn btn-primary" @click="toggleShow">切换显示</button>
      <div style="margin-top:12px;">
        <div v-if="showContent" class="result-box">✅ v-if 渲染 —— DOM 中移除</div>
        <div v-show="showContent" class="result-box">👁️ v-show 渲染 —— display:none</div>
      </div>
      <div v-if="!showContent" class="result-box">内容已隐藏，检查 DevTools 看区别！</div>
    </div>

    <!-- 4. v-for -->
    <div class="demo-area">
      <h4>4. v-for 列表渲染</h4>
      <button class="btn btn-primary" @click="addFruit" style="margin-bottom:12px;">
        添加水果
      </button>
      <ul style="list-style:none; padding:0;">
        <!-- :key 必须绑定唯一的 key，帮助 Vue 高效更新 DOM -->
        <li v-for="fruit in fruits" :key="fruit.id"
            style="padding:8px 12px; background:var(--color-bg); border-radius:8px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
          <span>{{ fruit.emoji }} {{ fruit.name }} (id: {{ fruit.id }})</span>
          <button class="btn btn-secondary" style="font-size:12px; padding:4px 8px;" @click="removeFruit(fruit.id)">
            删除
          </button>
        </li>
      </ul>
    </div>

    <!-- 5. v-on -->
    <div class="demo-area">
      <h4>5. v-on 事件处理</h4>
      <button class="btn btn-primary" @click="handleClick">
        点击计数：{{ clickCount }}
      </button>
      <input
        style="margin-left:12px;"
        placeholder="按任意键试试"
        @keydown="handleKeydown"
      />
      <p style="font-size:12px; color:var(--color-text-dim); margin-top:8px;">
        @click 是 v-on:click 的简写，支持事件修饰符如 @click.stop / @submit.prevent
      </p>
    </div>

    <!-- 6. v-model 双向绑定 -->
    <div class="demo-area">
      <h4>6. v-model 双向绑定（★核心★）</h4>
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <label>文本输入：</label>
          <input v-model="inputText" placeholder="输入点什么..." />
          <span style="margin-left:12px; color:var(--color-primary);">
            当前值：{{ inputText || '(空)' }}
          </span>
        </div>
        <div>
          <label>
            <input type="checkbox" v-model="checked" />
            复选框：{{ checked ? '✅ 已勾选' : '⬜ 未勾选' }}
          </label>
        </div>
        <div>
          <label>下拉选择：</label>
          <select v-model="selectedFruit">
            <option v-for="f in fruits" :key="f.id" :value="f.name">
              {{ f.emoji }} {{ f.name }}
            </option>
          </select>
          <span style="margin-left:12px; color:var(--color-primary);">
            已选：{{ selectedFruit }}
          </span>
        </div>
        <div>
          <label>多行文本：</label>
          <textarea v-model="textareaText" placeholder="多行输入..." rows="3" style="width:100%; margin-top:8px;"></textarea>
          <p style="font-size:12px; color:var(--color-text-dim);">
            字符数：{{ textareaText.length }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-area { margin-bottom: 16px; }
.demo-area h4 { color: var(--color-warning); margin-bottom: 8px; }
input[type="text"], select { min-width: 200px; }
</style>
