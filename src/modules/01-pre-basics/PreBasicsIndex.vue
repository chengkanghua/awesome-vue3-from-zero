<script setup lang="ts">
/**
 * ============================================
 *  模块一：前置基础（2~3天）
 * ============================================
 * 学习目标：
 * - ES2026+ JavaScript 从零到掌握
 * - TypeScript 7.0 零基础入门到实战（2026年7月发布）
 * - 为 Vue3 打下坚实的语言地基
 *
 * 适用人群：
 * - 零编程基础的小白
 * - 有后端经验但未系统学过 JS/TS 的开发者
 * - 想全面复习现代 JavaScript 的前端开发者
 */

import JavaScriptDemos from './JavaScriptDemos.vue'
import TypeScriptDemos from './TypeScriptDemos.vue'
</script>

<template>
  <div class="module-page">
    <h1>🧱 模块一：前置基础 —— ES2026+ JavaScript & TypeScript 7.0 零基础教学</h1>
    <p style="color: var(--color-text-dim); margin-bottom: 24px; line-height: 1.8;">
      本模块从<strong>零</strong>开始，系统地教你在 Vue3 开发中必须掌握的
      <strong>现代 JavaScript（ES2026+）</strong> 和
      <strong>TypeScript</strong>。不需要任何前端基础，每一步都有交互式代码演示。
    </p>

    <!-- ==================== ES2026+ JavaScript 部分 ==================== -->
    <section id="js-section">
      <div class="section-title">
        <h2>📗 第一部分：ES2026+ JavaScript 零基础教学</h2>
      </div>
      <div class="card">
        <h3>📖 从零到精通：13 阶段完整学习路线</h3>
        <div class="outline-grid">
          <div class="outline-col">
            <h4>🔰 基础筑基（阶段 1~3）</h4>
            <ul>
              <li><strong>阶段1</strong>：通用计算机知识（1天）</li>
              <li><strong>阶段2 ★</strong>：JS 基础语法（5~7天）</li>
              <li>　　变量声明、类型检测、运算符</li>
              <li>　　流程控制、数组对象、函数基础</li>
              <li><strong>阶段3</strong>：ES5 完整语法体系（3天）</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🔵 语言精通（阶段 4~6）</h4>
            <ul>
              <li><strong>阶段4 ★</strong>：ES2015~ES2026 逐年特性</li>
              <li>　　⭐ 高频：class/Promise/解构/展开</li>
              <li>　　🆕 最新：管道|&gt; / Temporal API</li>
              <li><strong>阶段5</strong>：内置对象深度拆解（4天）</li>
              <li><strong>阶段6 ★</strong>：异步体系完整闭环（5天）</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🟢 工程进阶（阶段 7~10）</h4>
            <ul>
              <li><strong>阶段7</strong>：BOM/DOM + Node.js（7天）</li>
              <li><strong>阶段8 ★</strong>：JS 底层核心原理（8~10天）</li>
              <li>　　this/闭包/原型链/EventLoop</li>
              <li><strong>阶段9</strong>：TypeScript 7.0 衔接（5天）</li>
              <li><strong>阶段10</strong>：手写 API & 设计模式（5天）</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🟣 实战上线（阶段 11~13）</h4>
            <ul>
              <li><strong>阶段11</strong>：JS 工程化体系（4天）</li>
              <li>　　模块化/Git/Vite/测试/兼容</li>
              <li><strong>阶段12</strong>：性能 & 安全（4天）</li>
              <li><strong>阶段13 ★</strong>：全栈综合实战（7~10天）</li>
              <li>　　TS7 + Vite 企业后台 + Node API</li>
            </ul>
          </div>
        </div>
      </div>
      <JavaScriptDemos />
    </section>

    <!-- ==================== TypeScript 部分 ==================== -->
    <section id="ts-section">
      <div class="section-title">
        <h2>📘 第二部分：TypeScript 7.0 零基础教学 🆕</h2>
      </div>
      <div class="card">
        <h3>📖 从零到实战：TypeScript 7.0 知识地图（2026-07-08 发布）</h3>
        <div class="outline-grid">
          <div class="outline-col">
            <h4>🔰 为什么需要 TypeScript 7.0？</h4>
            <ul>
              <li>JS 是<strong>动态类型</strong>语言，运行时才发现错误</li>
              <li>TS 在<strong>编译时</strong>就能发现类型错误</li>
              <li>🆕 <strong>Go 重写编译器</strong>：10 倍编译速度！</li>
              <li>Vue3 本身就是用 TS 写的，天生支持</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🔵 类型系统基础</h4>
            <ul>
              <li><strong>基本类型</strong>：string / number / boolean</li>
              <li><strong>复合类型</strong>：数组、元组、枚举</li>
              <li><strong>联合/交叉类型</strong>：A | B、A &amp; B</li>
              <li><strong>字面量类型</strong>：'success' | 'error'</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🟢 接口与类型</h4>
            <ul>
              <li><strong>Interface</strong>：定义对象的"形状"</li>
              <li><strong>Type 别名</strong>：更灵活的类型命名</li>
              <li><strong>泛型</strong>：类型参数化，灵活又安全</li>
              <li><strong>工具类型</strong>：Partial / Pick / Omit / Readonly</li>
            </ul>
          </div>
          <div class="outline-col">
            <h4>🟣 TS 7.0 新特性与进阶</h4>
            <ul>
              <li><strong>Go 编译器</strong>：多线程并行，--checkers</li>
              <li><strong>新默认值</strong>：strict=true、module=esnext</li>
              <li><strong>satisfies</strong>：检查类型而不扩大</li>
              <li><strong>const 断言</strong>：将值"锁死"为字面量</li>
              <li><strong>模板字面量</strong>：🆕 Unicode emoji 支持</li>
            </ul>
          </div>
        </div>
      </div>
      <TypeScriptDemos />
    </section>

    <!-- ==================== 学习建议 ==================== -->
    <section>
      <div class="section-title">
        <h2>💡 零基础学习建议</h2>
      </div>
      <div class="card">
        <div class="advice-grid">
          <div class="advice-item">
            <h4>📌 边学边练</h4>
            <p>每个知识点下面都有"运行演示"按钮，<strong>一定要亲手点一下</strong>看结果。编程不是看会的，是练会的。</p>
          </div>
          <div class="advice-item">
            <h4>📌 先理解再记忆</h4>
            <p>不要死记硬背语法。先理解"<strong>这能解决什么问题</strong>"，代码自然就记住了。</p>
          </div>
          <div class="advice-item">
            <h4>📌 逐步推进</h4>
            <p>按 13 阶段循序渐进，每天 3~4 小时。<strong>阶段2（基础语法）、阶段6（异步）、阶段8（底层原理）</strong>是重中之重！</p>
          </div>
          <div class="advice-item">
            <h4>📌 TS 先够用就行</h4>
            <p>先掌握基本类型、接口、泛型基础。剩下的在<strong>模块七</strong>中结合 Vue3 深入学习。</p>
          </div>
          <div class="advice-item">
            <h4>📌 不懂就问 AI</h4>
            <p>现代开发中，AI 是最耐心的老师。遇到看不懂的概念，<strong>直接问 ChatGPT/DeepSeek</strong>。</p>
          </div>
          <div class="advice-item">
            <h4>📌 重点攻克异步</h4>
            <p>Promise 和 async/await 是现代前端开发的<strong>灵魂</strong>，前后端通信全靠它，一定要搞懂！</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 导航 -->
    <div style="text-align: center; margin-top: 40px;">
      <router-link to="/" class="btn btn-secondary" style="margin-right: 12px;">← 返回首页</router-link>
      <router-link to="/02-quick-start" class="btn btn-primary">下一模块：Vue3 快速上手 →</router-link>
    </div>
  </div>
</template>

<style scoped>
/* ==================== 大纲网格布局 ==================== */
.outline-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-top: 16px;
}
.outline-col {
  background: var(--color-bg-dim, rgba(127, 127, 127, 0.08));
  border-radius: 10px;
  padding: 16px;
}
.outline-col h4 {
  color: var(--color-accent, #42b883);
  margin-bottom: 10px;
  font-size: 15px;
}
.outline-col ul {
  padding-left: 18px;
  color: var(--color-text-dim);
  font-size: 14px;
  line-height: 2;
}

/* ==================== 学习建议网格 ==================== */
.advice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 12px;
}
.advice-item {
  background: var(--color-bg-dim, rgba(127, 127, 127, 0.06));
  border-left: 4px solid var(--color-accent, #42b883);
  border-radius: 8px;
  padding: 14px 16px;
}
.advice-item h4 {
  color: var(--color-accent, #42b883);
  margin-bottom: 8px;
  font-size: 15px;
}
.advice-item p {
  color: var(--color-text-dim);
  font-size: 14px;
  line-height: 1.8;
  margin: 0;
}
</style>
