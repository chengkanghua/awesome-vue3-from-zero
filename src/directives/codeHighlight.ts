/**
 * v-code —— 全局代码高亮指令
 * 用法：<pre v-code><code>...</code></pre>
 * 作用：
 *  1. 使用 highlight.js 对 <code> 内代码做语法高亮（统一按 Vue 高亮）
 *  2. 在代码块右上角注入"复制代码"按钮，一键复制源码
 * 优势：无需改动现有教学页面的 <pre><code> 内容结构，
 *       自动处理 highlight，避免手动转义与大量改动。
 */
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import 'highlight.js/styles/atom-one-dark.css'

let registered = false
function ensureRegistered() {
  if (registered) return
  // Vue 文件 ≈ HTML/XML 语法，统一用 xml 做高亮着色
  hljs.registerLanguage('xml', xml)
  hljs.registerLanguage('html', xml)
  hljs.registerLanguage('vue', xml)
  registered = true
}

interface CodeEl extends HTMLElement {
  __codeHighlighted?: boolean
}

export const codeHighlight = {
  mounted(el: HTMLElement) {
    ensureRegistered()

    const codeEl = el.querySelector('code') as CodeEl | null
    if (!codeEl) return

    // 避免重复处理
    if (el.dataset.codeEnhanced) return

    // 记录原始文本用于复制
    const rawText = el.getAttribute('data-raw') ?? codeEl.textContent ?? ''
    el.setAttribute('data-raw', rawText)

    // 1. 统一按 Vue（xml）语法高亮
    codeEl.classList.add('hljs')
    try {
      codeEl.innerHTML = hljs.highlight(rawText, { language: 'vue' }).value
    } catch {
      codeEl.innerHTML = hljs.highlightAuto(rawText).value
    }
    codeEl.classList.add('language-vue')

    // 2. 注入语言标签（左上角）+ 复制按钮（右上角）
    el.classList.add('v-code-block')
    el.style.position = 'relative'

    // 语言标签（左上角）
    const langTag = document.createElement('span')
    langTag.className = 'v-code-lang'
    langTag.textContent = 'Vue'

    // 复制按钮（右上角）
    const btn = document.createElement('button')
    btn.className = 'v-code-copy'
    btn.type = 'button'
    btn.textContent = '📋 复制'

    const header = document.createElement('div')
    header.className = 'v-code-header'
    header.appendChild(langTag)
    header.appendChild(btn)
    el.insertBefore(header, el.firstChild)

    let timer: ReturnType<typeof setTimeout> | null = null
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(rawText)
      } catch {
        const ta = document.createElement('textarea')
        ta.value = rawText
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      btn.textContent = '✓ 已复制'
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => { btn.textContent = '📋 复制' }, 2000)
    })

    el.dataset.codeEnhanced = 'true'
  },
  unmounted(el: HTMLElement) {
    delete el.dataset.codeEnhanced
  },
}
