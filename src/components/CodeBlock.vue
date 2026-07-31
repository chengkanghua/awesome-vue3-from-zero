<script setup lang="ts">
/**
 * CodeBlock — 代码高亮展示组件
 * 使用 highlight.js 进行语法着色，左上角显示语言、右上角一键复制。
 * 复制的代码去掉首尾空行，可在编辑器中直接运行。
 */
import { computed, ref } from 'vue'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import css from 'highlight.js/lib/languages/css'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import nginx from 'highlight.js/lib/languages/nginx'
import yaml from 'highlight.js/lib/languages/yaml'
import 'highlight.js/styles/atom-one-dark.css'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('vue', xml) // .vue ≈ html 高亮
hljs.registerLanguage('css', css)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('shell', bash)
hljs.registerLanguage('json', json)
hljs.registerLanguage('nginx', nginx)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('yml', yaml)

// 语言显示名映射（左上角标签）
const LANG_LABEL: Record<string, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  html: 'HTML',
  xml: 'XML',
  vue: 'Vue',
  css: 'CSS',
  bash: 'Bash',
  shell: 'Shell',
  json: 'JSON',
  nginx: 'Nginx',
  yaml: 'YAML',
  yml: 'YAML',
}

const props = withDefaults(defineProps<{
  code: string
  language?: string
}>(), {
  language: 'javascript',
})

const highlighted = computed(() => {
  const trimmed = props.code.trim()
  try {
    const lang = hljs.getLanguage(props.language) ? props.language : 'javascript'
    return hljs.highlight(trimmed, { language: lang }).value
  } catch {
    return hljs.highlightAuto(trimmed).value
  }
})

const langLabel = computed(() => LANG_LABEL[props.language] ?? props.language.toUpperCase())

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
      <span class="code-lang">{{ langLabel }}</span>
      <button class="copy-btn" @click="copy" :title="copied ? '已复制到剪贴板' : '复制代码'">
        {{ copied ? '✓ 已复制' : '📋 复制' }}
      </button>
    </div>
    <pre class="code-block-body"><code :class="'language-' + language" v-html="highlighted"></code></pre>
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
