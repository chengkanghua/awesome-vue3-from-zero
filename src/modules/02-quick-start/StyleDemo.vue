<script setup lang="ts">
/**
 * ============================================
 *  模块6：动态样式绑定
 * ============================================
 * Vue 提供强大的动态 class 和 style 绑定能力
 *
 * 本模块内容：
 *   动态 class 对象语法 / 数组语法
 *   动态 style 对象 / 数组写法
 *   行内样式优先级
 *   结合 computed 管理复杂样式
 */

import { ref, reactive, computed } from 'vue'

// ==================== 1. 动态 class：对象语法 ====================
// :class="{ className: 条件 }" → 条件为 true 时添加类名
const isActive = ref(true)
const isHighlighted = ref(false)
const isDanger = ref(false)

// ==================== 2. 动态 class：数组语法 ====================
// :class="['base-class', conditionalClass]" → 数组元素可以是字符串或对象
const baseClass = 'card-base'
const sizeClass = ref<'small' | 'medium' | 'large'>('medium')

// ==================== 3. 动态 style：对象写法 ====================
// :style="{ cssProp: value }" → 驼峰命名（backgroundColor 而非 background-color）
const bgColor = ref('#10b981')
const textSize = ref(16)
const boxPadding = ref(12)

// ==================== 4. 动态 style：数组写法 ====================
// :style="[baseStyle, overrideStyle]" → 后写的会合并/覆盖先写的
const baseStyles = reactive({
  padding: '16px',
  borderRadius: '8px',
  border: '2px solid #e5e7eb',
  transition: 'all 0.3s ease'
})
const overrideStyles = reactive({
  backgroundColor: '#10b981',
  color: '#fff',
  fontWeight: 'bold'
})

// ==================== 5. computed 管理复杂动态样式 ====================
// 当样式逻辑复杂时，computed 统一管理，模板保持干净
const theme = ref<'light' | 'dark'>('light')   //('light')默认值
//             ↑ 泛型约束：theme.value 只能是 'light' 或 'dark'，赋其他值 TS 报错

const themeStyles = computed(() => {
  // 根据主题返回全套样式
  if (theme.value === 'dark') {
    return {
      backgroundColor: '#1f2937',
      color: '#f9fafb',
      border: '2px solid #374151',
      padding: '16px',
      borderRadius: '12px',
      transition: 'all 0.3s ease'
    }
  }
  return {
    backgroundColor: '#f9fafb',
    color: '#111827',
    border: '2px solid #e5e7eb',
    padding: '16px',
    borderRadius: '12px',
    transition: 'all 0.3s ease'
  }
})

// ==================== 6. 表单状态联动样式 ====================
const formName = ref('')
const formEmail = ref('')

// 根据表单状态动态计算 class
const nameFieldClass = computed(() => ({
  'input-base': true,
  'input-valid': formName.value.length >= 2,
  'input-invalid': formName.value.length > 0 && formName.value.length < 2,
  'input-empty': formName.value.length === 0
}))

const emailFieldClass = computed(() => ({
  'input-base': true,
  'input-valid': /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.value),
  'input-invalid': formEmail.value.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.value),
  'input-empty': formEmail.value.length === 0
}))

// ==================== 7. 动画表格行样式 ====================
const rows = ref([
  { id: 1, name: '任务A', status: 'done', priority: 'high' },
  { id: 2, name: '任务B', status: 'doing', priority: 'medium' },
  { id: 3, name: '任务C', status: 'todo', priority: 'low' },
])

const hoveredRowId = ref<number | null>(null)

// 根据状态和优先级计算行样式
// typeof rows.value[0]提取数据类型,拿到完整的对象类型
function rowClass(row: typeof rows.value[0]) {
  return {
    'table-row': true,
    'row-done': row.status === 'done',
    'row-doing': row.status === 'doing',
    'row-todo': row.status === 'todo',
    'row-high': row.priority === 'high',
    'row-hovered': hoveredRowId.value === row.id
  }
}
</script>

<template>
  <div class="card">
    <!-- ═══════════════ 1. 动态 class 对象语法 ═══════════════ -->
    <div class="demo-area">
      <h4>1. :class="{}" 对象语法 —— 条件控制类名显隐</h4>
      <p class="demo-note">
        语法：<code>:class="{ className: 布尔表达式 }"</code> → true 时添加类，false 时移除
      </p>
      <div
        class="demo-box"
        :class="{
          active: isActive,
          highlighted: isHighlighted,
          danger: isDanger
        }"
      >
        动态 class 目标元素
      </div>
      <div class="switch-row">
        <label><input type="checkbox" v-model="isActive" /> active（绿底白字）</label>
        <label><input type="checkbox" v-model="isHighlighted" /> highlighted（黄底）</label>
        <label><input type="checkbox" v-model="isDanger" /> danger（红底白字）</label>
      </div>
      <p class="demo-tip">
        💡 最常用模式：用 <code>:class="{ active: isActive }"</code> 高亮当前导航/标签
      </p>
    </div>

    <!-- ═══════════════ 2. 动态 class 数组语法 ═══════════════ -->
    <div class="demo-area">
      <h4>2. :class="[]" 数组语法 —— 批量绑定 + 嵌套对象</h4>
      <p class="demo-note">
        <code>:class="['class-a', cond ? 'class-b' : '', { 'class-c': flag }]"</code>
      </p>

      <!-- 结合 v-model 控制 size -->
      <div class="switch-row">
        <label><input type="radio" v-model="sizeClass" value="small" /> small</label>
        <label><input type="radio" v-model="sizeClass" value="medium" /> medium</label>
        <label><input type="radio" v-model="sizeClass" value="large" /> large</label>
      </div>
      <div
        :class="[
          baseClass,
          `size-${sizeClass}`,           // 字符串拼接动态类名
          { 'bordered': isActive }        // 数组中嵌套对象
        ]"
        style="margin-top:12px;"
      >
        当前 size: {{ sizeClass }}
        <br/><span style="font-size:12px; opacity:0.7;">(类名: card-base size-medium bordered)</span>
      </div>
    </div>

    <!-- ═══════════════ 3. 动态 style 对象 ═══════════════ -->
    <div class="demo-area">
      <h4>3. :style="{}" 对象写法 —— 驼峰命名规则</h4>
      <p class="demo-note">
        CSS 属性用 <strong>驼峰命名</strong>：<code>font-size</code> → <code>fontSize</code>
      </p>
      <div
        :style="{
          backgroundColor: bgColor,
          fontSize: textSize + 'px',
          padding: boxPadding + 'px',
          color: '#fff',
          borderRadius: '8px',
          textAlign: 'center',
          transition: 'all 0.3s'
        }"
        style="margin-bottom:12px;"
      >
        动态 style 元素
      </div>
      <div class="control-row">
        <label>背景色: <input v-model="bgColor" placeholder="#10b981" style="max-width:100px;" /></label>
        <label>字号: <input v-model.number="textSize" type="range" min="12" max="32" /> {{ textSize }}px</label>
        <label>间距: <input v-model.number="boxPadding" type="range" min="4" max="32" /> {{ boxPadding }}px</label>
      </div>
    </div>

    <!-- ═══════════════ 4. 动态 style 数组 ═══════════════ -->
    <div class="demo-area">
      <h4>4. :style="[]" 数组写法 —— 多样式合并覆盖</h4>
      <p class="demo-note">
        <code>:style="[baseStyle, overrideStyle]"</code> → 后者覆盖前者同名属性
      </p>
      <div :style="[baseStyles, overrideStyles]" style="margin-bottom:12px; text-align:center;">
        基础样式 + 覆盖样式合并效果
      </div>
      <p class="demo-tip">
        💡 <code>baseStyles</code> 定义通用样式，<code>overrideStyles</code> 覆盖特定属性<br/>
        💡 底层：<code>Object.assign({}, base, override)</code> 合并
      </p>
    </div>

    <!-- ═══════════════ 5. computed 管理复杂样式 ═══════════════ -->
    <div class="demo-area">
      <h4>5. computed 统一管理复杂动态样式 ★</h4>
      <p class="demo-note">
        多个样式属性随数据联动变化 → computed 集中管理，模板只写一个 <code>:style</code>
      </p>
      <div class="switch-row">
        <button class="btn btn-primary" @click="theme = theme === 'light' ? 'dark' : 'light'">
          切换主题：{{ theme === 'light' ? '☀️ 亮色' : '🌙 暗色' }}
        </button>
      </div>
      <div :style="themeStyles" style="margin-top:12px;">
        <strong>当前主题：{{ theme }}</strong>
        <p style="margin:4px 0; font-size:13px;">文字颜色、背景色、边框通过 computed 统一管理</p>
      </div>
      <pre style="margin-top:12px; font-size:12px;"><code>// 模板中只需一行 :style
const themeStyles = computed(() => ({
  backgroundColor: theme.value === 'dark' ? '#1f2937' : '#f9fafb',
  color: theme.value === 'dark' ? '#f9fafb' : '#111827',
  // ...
}))</code></pre>
    </div>

    <!-- ═══════════════ 6. 表单验证联动样式 ═══════════════ -->
    <div class="demo-area">
      <h4>6. 实战：表单验证联动样式（computed + 动态 class）</h4>
      <p class="demo-note">
        输入框根据状态自动切换样式（空 / 有效 / 无效），computed 计算 class 对象
      </p>

      <div class="form-item">
        <label>姓名（≥2 字符）：</label>
        <input
          v-model="formName"
          placeholder="请输入姓名"
          :class="nameFieldClass"
        />
        <span class="field-status">
          {{ formName.length === 0 ? '⬜' : formName.length >= 2 ? '✅' : '❌ 至少 2 个字符' }}
        </span>
      </div>

      <div class="form-item">
        <label>邮箱（需含 @）：</label>
        <input
          v-model="formEmail"
          placeholder="请输入邮箱"
          :class="emailFieldClass"
        />
        <span class="field-status">
          {{ formEmail.length === 0 ? '⬜' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail) ? '✅ 有效' : '❌ 格式错误' }}
        </span>
      </div>
    </div>

    <!-- ═══════════════ 7. 数据表格行样式 ═══════════════ -->
    <div class="demo-area" style="border-bottom:none;">
      <h4>7. 实战：数据表格行样式（状态 + 优先级 联动）</h4>
      <p class="demo-note">
        根据行状态和级别动态绑定不同背景色、左边框颜色
      </p>

      <!-- 使用动态 class 对象语法 -->
      <div
        v-for="row in rows"
        :key="row.id"
        :class="rowClass(row)"
        @mouseenter="hoveredRowId = row.id"
        @mouseleave="hoveredRowId = null"
      >
        <span class="cell-name">{{ row.name }}</span>
        <span class="cell-status">{{ row.status }}</span>
        <span class="cell-priority">{{ row.priority }}</span>
      </div>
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

/* ===== class 演示盒子 ===== */
.demo-box {
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  margin-bottom: 12px;
  transition: all 0.3s;
  background: var(--color-bg, #f3f4f6);
  color: var(--color-text-dim);
}
/* 对象语法动态添加的类 */
.active {
  background: #10b981 !important;
  color: #fff !important;
}
.highlighted {
  background: #fef3c7 !important;
  border: 2px solid #f59e0b;
}
.danger {
  background: #ef4444 !important;
  color: #fff !important;
}

/* ===== 数组语法 class 预设 ===== */
.card-base {
  padding: 16px;
  border-radius: 8px;
  background: var(--color-bg, #f9fafb);
  transition: all 0.3s;
}
.size-small { padding: 8px; font-size: 12px; }
.size-medium { padding: 16px; font-size: 14px; }
.size-large { padding: 24px; font-size: 18px; }
.bordered { border: 2px solid var(--color-primary, #10b981); }

/* ===== 表单验证样式 ===== */
.input-base {
  padding: 8px 12px;
  border-radius: 6px;
  border: 2px solid var(--color-border, #e5e7eb);
  outline: none;
  transition: all 0.2s;
  min-width: 220px;
}
.input-empty {
  border-color: var(--color-border, #e5e7eb);
}
.input-valid {
  border-color: #10b981 !important;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.15);
}
.input-invalid {
  border-color: #ef4444 !important;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.15);
}

/* ===== 表格行样式 ===== */
.table-row {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  margin-bottom: 4px;
  border-radius: 6px;
  border-left: 4px solid transparent;
  background: var(--color-bg, #f9fafb);
  transition: all 0.2s;
  font-size: 14px;
}
.table-row > span {
  flex: 1;
}
.row-done { background: #519877; border-left-color: #10b981; }
.row-doing { background: #5a78a0; border-left-color: #3b82f6; }
.row-todo { background: #8c8d8e; border-left-color: #9ca3af; }
.row-high { font-weight: 600; }
.row-hovered {
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* ===== 辅助 ===== */
.switch-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 13px;
}
.control-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
  font-size: 13px;
}
.form-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.form-item label {
  min-width: 110px;
  font-size: 14px;
}
.field-status {
  font-size: 13px;
  font-weight: 600;
  min-width: 120px;
}
</style>
