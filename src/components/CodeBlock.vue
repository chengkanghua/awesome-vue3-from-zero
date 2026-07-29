<script setup lang="ts">
/**
 * CodeBlock — 代码高亮展示组件
 * 使用 highlight.js 进行语法着色，右上角一键复制。
 * 复制的代码去掉首尾空行，可在编辑器中直接运行。
 */
import { computed, ref } from 'vue'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import 'highlight.js/styles/atom-one-dark.css'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)

const props = withDefaults(defineProps<{
  code: string
  lang?: string
}>(), {
  lang: 'javascript',
})

const highlighted = computed(() => {
  const trimmed = props.code.trim()
  try {
    const lang = hljs.getLanguage(props.lang) ? props.lang : 'javascript'
    const result = hljs.highlight(trimmed, { language: lang })
    return result.value
  } catch {
    // Fallback: 语言不支持时用 auto-detect
    const result = hljs.highlightAuto(trimmed)
    return result.value
  }
})

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

async function copy() {
  const text = props.code.trim()
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2000)
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>

<template>
  <div class="code-block-wrapper">
    <div class="code-block-header">
      <span class="code-lang">JavaScript</span>
      <button class="copy-btn" @click="copy">
        {{ copied ? '✓ 已复制' : '📋 复制' }}
      </button>
    </div>
    <pre class="code-block-body"><code class="language-javascript" v-html="highlighted"></code></pre>
  </div>
</template>

<style scoped>
.code-block-wrapper {
  position: relative;
  margin: 12px 0 16px;
  border-radius: 8px;
  overflow: hidden;
  background: #1e1e2e;
  border: 1px solid #313244;
}

.code-block-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 12px;
  background: #181825;
  border-bottom: 1px solid #313244;
}

.code-lang {
  font-size: 11px;
  color: #89b4fa;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.copy-btn {
  background: #313244;
  border: none;
  color: #cdd6f4;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
}
.copy-btn:hover {
  background: #45475a;
  color: #a6e3a1;
}

.code-block-body {
  margin: 0;
  padding: 14px 16px;
  background: #1e1e2e;
  color: #cdd6f4;
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.75;
  overflow-x: auto;
  white-space: pre;
}
.code-block-body code {
  font-family: inherit;
  font-size: inherit;
}

/* 提亮注释颜色：从暗灰色 #5c6370 提到更易读的 #8b9bb4 */
:deep(.hljs-comment) {
  color: #8b9bb4;
  font-style: italic;
}
</style>
