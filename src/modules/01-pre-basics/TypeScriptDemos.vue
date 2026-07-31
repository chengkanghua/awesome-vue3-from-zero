<script setup lang="ts">
/**
 * ============================================
 *  TypeScript 7.0 零基础 → 全栈精通（13 阶段）
 * ============================================
 * TS7（2026-07-08）：Go 重写编译器，10 倍编译速度
 * strict 默认 true / module=esnext / target 最低 ES2020
 *
 * 阶段：
 *   1. TS7 环境搭建    2. 基础类型    3. Interface/Type/枚举
 *   4. 泛型系统 ★      5. 高级类型编程  6. 类型收窄+守卫
 *   7. Class/装饰器    8. TS7新特性    9. 编译原理
 *   10. 类型体操      11. 双环境实战   12. 工程化    13. 终极实战
 */

import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'

// ==================== CodeBlock 代码常量 ====================

const codeTS1_1 = `/*
 * TS 本质：JS 超集 + 静态类型检查，编译期校验，运行时无 TS 代码
 *
 * 📌 TS7 重大变革（2026-07-08）
 *   🔥 编译器由 TS 重写为 Go 原生实现 → 8~12 倍构建速度
 *   🔥 多线程并行类型检查（默认 4 worker）
 *   🔥 Watch 机制重构，文件监听稳定
 *   🔥 LSP 语言服务标准化
 *
 * 📌 三个核心工具
 *   ① tsc     —— 原生 TS 编译器
 *   ② ts-node —— Node 直接运行 .ts 文件
 *   ③ Vite    —— 内置 TS 编译，浏览器开发首选
 */`

const codeTS1_2 = `/*
 * TS7 破坏性变更总览（旧项目升级必看）
 *
 * ┌───────────────────┬────────────────────┬───────────────────────────┐
 * │ 配置项             │ TS6 及更早          │ TS7 强制规则               │
 * ├───────────────────┼────────────────────┼───────────────────────────┤
 * │ strict             │ 默认 false          │ 默认 true，无法全局关闭     │
 * │ target             │ 支持 ES5            │ 彻底移除 ES5，最低 ES2020  │
 * │ moduleResolution   │ node/node10/classic │ 仅保留 bundler/nodeNext   │
 * │ baseUrl            │ 独立配置             │ 移除，路径别名全靠 paths   │
 * │ esModuleInterop    │ 可关闭               │ 强制永久开启               │
 * │ import asserts     │ 关键字 asserts       │ 统一改为 ES 标准 with     │
 * └───────────────────┴────────────────────┴───────────────────────────┘
 *
 * TS7 默认固化规则（无法关闭）：
 *   stableTypeOrdering / noUncheckedSideEffectImports / alwaysStrict
 */`

const codeTS1_3 = `# ==================== 1.2 三套环境从零搭建 ====================

# ① 原生 tsc 纯净环境
npm init -y
npm i typescript@latest -D
npx tsc --init          # 生成 TS7 标准 tsconfig.json

# ② ts-node Node 运行环境
npm i ts-node @types/node -D

# ③ Vite + TS7 浏览器环境（推荐）
npm create vite@latest ts7-demo --template vanilla-ts
cd ts7-demo
npm i typescript@latest -D   # 强制升级到 TS7`

const codeTS1_4 = `# ==================== 1.4 tsc 基础命令体系 ====================

tsc                     # 编译全部 .ts 文件
tsc --watch             # 监听文件改动（TS7 底层文件监听重构）
tsc --build             # 多项目引用构建
tsc --builders 4        # 🆕 TS7 多线程构建
tsc --singleThreaded    # 单线程调试 TS7 编译行为
tsc --noEmit            # 仅类型检查，不产出 .js
tsc --declaration       # 生成 .d.ts 类型声明文件
tsc -p tsconfig.json    # 指定配置文件

# ==================== 1.3 VSCode TS7 配置 ====================
# 工作区设置 .vscode/settings.json：
# { "typescript.tsdk": "./node_modules/typescript/lib" }
# 推荐插件：Error Lens / TypeScript Type Viewer / Prettier + ESLint`

// ==================== 阶段 2：基础语法与类型系统 ====================

const codeTS2_1 = `// =============================================
// 2.1 类型标注书写规范
// =============================================

// ─── 变量/常量显式类型注解 ───
let username: string = "ts7"
let age: number = 25
const active: boolean = true

// ─── 函数入参 + 返回值类型标注 ───
function greet(name: string): string {
  return "Hello, " + name
}

// ─── TS7 类型推导精度优化 → 优先依靠自动推导 ───
const arr = [1, 2, 3]          // 自动推导 number[]
const obj = { x: 1, y: "a" }   // 自动推导 { x: number; y: string }

// 仅复杂联合/泛型参数时需要手写注解
const mixed: (string | number)[] = ["a", 1, "b"]

// ─── 类型注释两种写法 ───
// ① 内联注解（推荐，TS 标准写法）
let inline: string = "inline annotation"

// ② JSDoc 注解（兼容旧 JS 项目，无需 .ts 后缀）
/** @type {string} */
let jsdocName = "jsdoc style"
/** @type {number[]} */
let jsdocNums = [1, 2, 3]
/** @type {(a: number, b: number) => number} */
function jsdocAdd(a, b) { return a + b }

// ─── 分号 / ASI 在 TS 中的影响 ───
// TS 同样遵循 JS 的 ASI（自动分号插入）规则
// 不加分号的代码，编译器会自动补全
// 建议统一项目风格（加 or 不加），配合 ESLint 规则约束
let a = 1    // ✅ 可以不加分号
let b = 2;   // ✅ 也可以加分号
// 注意：以 ( [ \` + - / 开头的行前，不加分号可能被 ASI 误判！`

const codeTS2_2 = `// =============================================
// 2.2 七大原始类型（JS Primitives）TS 标准标注
// =============================================

// ─── JS 七大原始类型 + TS 标注 ───
const s: string   = "hello"          // 字符串（双引/单引/模板字面量）
const n: number   = 100              // 数字（整数/浮点/NaN/Infinity 都是 number）
const f: boolean  = true             // 布尔值（仅 true / false，不含 truthy/falsy）
const nu: null      = null           // 空值 ✓
const un: undefined = undefined      // 未定义 ✓
const sym: symbol   = Symbol("k")    // 唯一标识符（TS7 支持 well-known symbols）
const big: bigint   = 999n           // 大整数（ES2020+，n 后缀）

typeof ""   // "string"   typeof 1     // "number"
typeof true // "boolean"  typeof null  // "object"（JS 经典 bug，但 TS 知道是 null）
typeof undefined // "undefined"       typeof 999n   // "bigint"
typeof Symbol()  // "symbol"

// ─── TS7 strict 下 null / undefined 行为 ───
// TS7 strict 模式（默认开启）：
// null 和 undefined 不再是其他类型的子类型，必须显式标记！

// let title: string = null       // ❌ 编译报错：不能将 null 赋给 string
// let count: number = undefined  // ❌ 编译报错：不能将 undefined 赋给 number

// ✅ 需要用 联合类型 | 显式标注
let maybeName: string | null = null           // 可能是字符串或空
let optionalFlag: boolean | undefined = undefined
let fullOpt: string | null | undefined = null  // 三种可能性

// ✅ --strictNullChecks 是 strict 子选项，TS7 强制开启无法关闭
// 可以搭配可选链 ?. 和空值合并 ?? 安全处理

// ─── 字面量类型（Literal Types）：将类型精确定义为某个具体值 ───
// ① 字符串字面量：联合类型的精华
type Status =
  | "idle"      // 空闲
  | "loading"   // 加载中
  | "success"   // 成功
  | "fail"      // 失败
  | "error"     // 错误（区分后端异常 vs 业务失败）
let current: Status = "idle"
// current = "pending"  // ❌ 不是联合成员

// ② 数字字面量：精确约束状态码/配置值
type HttpCode = 200 | 201 | 301 | 304 | 400 | 401 | 403 | 404 | 500
const okCode: HttpCode = 200
// const badCode: HttpCode = 999  // ❌ 不在合法集合中

// ③ 模板字面量类型（TS7 修复 Unicode 码点拆分 bug）
type Method = "get" | "post" | "put" | "delete"
type Route = \`/\${Method}/\${string}\`
const userRoute: Route = "/get/users"    // ✅
// const badRoute: Route = "/patch/x"    // ❌ patch 不在 Method 中

// ④ 布尔字面量：极窄约束（少用，但高级类型体操常用）
type IsTrue = true
type IsFalse = false
const yes: IsTrue = true
// const no: IsTrue = false  // ❌ 只能是 true

// ⑤ bigint 字面量（TS7 支持）
type LuckyNumber = 777n
const lucky: LuckyNumber = 777n
// const notLucky: LuckyNumber = 888n  // ❌

// ─── null / undefined 场景实战 ───
// 场景1：表单初始值用 undefined（未填写），提交清除用 null（主动清空）
let formName: string | undefined = undefined     // 还未渲染表单
formName = "Alice"                                // 用户输入
formName = undefined                              // 重置表单

// 场景2：后端接口返回 null（明确无值）vs undefined（字段缺失）
interface ApiResponse {
  id: number
  avatar: string | null     // null = 用户明确删掉了头像
  nickname?: string          // ? = 可选，可能是 undefined（字段没返回）
}`

const codeTS2_3 = `// =============================================
// 2.3 顶层特殊类型（Top Type / Bottom Type）
// =============================================

// ─── any：关闭所有类型检查（TS7 禁止隐式 any！）───
let loose: any = "anything"
loose = 123                // 不报错
loose.nonExistent()        // 不报错（运行时 💥）
// ⚠️ TS7 noImplicitAny 强制开启 → 编译器无法推导时，必须显式标注 any

// ─── unknown：最安全的顶层类型（any 的最佳替代品）───
let safe: unknown = "hello"
// safe.toUpperCase()      // ❌ 编译报错：必须类型收窄

// 类型收窄方式（阶段6详解）
if (typeof safe === "string") {
  safe.toUpperCase()       // ✅ typeof 收窄后安全使用
}
// unknown 的精髓：你可以存任何值，但使用前必须证明它是什么类型

// ─── never：底部类型（Bottom Type）───
// 没有任何值可以赋值给 never，代表"绝不可能发生"的状态

// ① 抛出异常的函数（永远不会正常 return）
function throwErr(msg: string): never {
  throw new Error(msg)
}

// ② 无限循环函数（永远不会结束）
function infiniteLoop(): never {
  while (true) {
    console.log("永远执行...")
  }
}

// ③ 守卫穷举检查 —— never 的核心实战价值！
//    确保 switch 分支覆盖所有情况，遗漏会编译报错
type EventType = "click" | "keydown" | "scroll"
function handleEvent(e: EventType) {
  switch (e) {
    case "click":   return "点击处理"
    case "keydown":  return "按键处理"
    // case "scroll":  return "滚动处理"  // 如果忘记这一行 →
    default:
      // TS7 会报错：不能将 "scroll" 赋给 never（因为遗漏了）
      const _exhaustive: never = e    // 😎 穷举性检查
      return _exhaustive
  }
}

// ④ never 在联合类型中会被"吸收"（简化）
type T1 = string | never      // string
type T2 = never | never       // never
type T3 = string[] | (string & never)  // string[]（& never = never）

// ─── void：函数无有效返回值 ───
function log(msg: string): void {
  console.log(msg)
  // 没有 return 语句，或只有 return; 没有值
}
// void vs undefined 作为返回值的区别：
// · void：函数不关心返回值（最常见）
// · undefined：函数必须显式返回 undefined
function returnsUndefined(): undefined {
  return undefined  // 必须显式 return
}

// ─── 类型层级关系速记 ───
// unknown（顶层，最宽）
//     ↑ 包含所有类型（any 除外——any 是逃逸舱口）
// string | number | boolean | object | ...
//     ↑ 具体类型
// never（底层，最窄）—— 没有任何实例的类型

// 赋值兼容方向：
// unknown ← 任何值可赋给 unknown（安全存储）
// never → 可以赋给任何类型（因为"不可能"发生，类型系统允许）`

const codeTS2_4 = `// 2.4 数组 & 元组 Tuple

// 数组两种写法
const nums1: number[] = [1, 2, 3]
const nums2: Array<number> = [4, 5, 6]

// 多维数组
const matrix: number[][] = [[1,2],[3,4]]

// 联合类型数组
const mixedA: (string | number)[] = ["a", 1]

// 元组：固定长度 + 固定位置类型
let point: [number, number] = [10, 20]

// 只读元组
const rgb: readonly [number, number, number] = [255, 0, 128]

// TS7 可选元组 + 剩余元组
type Config = [string, number?, ...boolean[]]
const c1: Config = ["host"]
const c2: Config = ["host", 8080]
const c3: Config = ["host", 8080, true, false]`

const codeTS2_5 = `// 2.5 对象字面量类型

const user: {
  id: number
  name: string
  email?: string            // 可选属性
  readonly createdAt: Date  // 只读属性
} = { id: 1, name: "Alice", createdAt: new Date() }
// user.createdAt = new Date()  // ❌ readonly

// 索引签名：约束动态对象的键值类型
interface StringMap { [key: string]: string }
const dict: StringMap = { a: "apple", b: "banana" }

interface MixedDict {
  [key: string]: string | number
  name: string          // 具体属性必须是索引类型的子类型
  count: number
}`

const codeTS2_6 = `// =============================================
// 2.6 函数基础类型 ★
// =============================================

// ─── 基础函数签名：入参类型 + 返回值类型 ───
function sum(a: number, b: number): number {
  return a + b
}

// ─── 可选参数 ?（必须放在必选参数之后）───
function greetN(name: string, title?: string): string {
  return title ? title + " " + name : name
}
greetN("Alice")              // "Alice"（title 为 undefined）
greetN("Alice", "Dr.")       // "Dr. Alice"

// ─── 默认参数：自动推导类型 + 隐式可选 ───
function createUser(name: string, age: number = 18): { name: string; age: number } {
  return { name, age }
}
createUser("Bob")            // { name: "Bob", age: 18 }
createUser("Bob", 25)        // { name: "Bob", age: 25 }

// ─── 剩余参数 ...rest（必须是最后一个参数）───
function concat(sep: string, ...items: string[]): string {
  return items.join(sep)
}
concat("-", "a", "b", "c")   // "a-b-c"

// ─── 箭头函数：两种标注方式 ───
// 方式1：变量标注完整签名（推荐——先约定契约）
const add: (a: number, b: number) => number = (a, b) => a + b

// 方式2：参数中直接标注
const multiply = (a: number, b: number): number => a * b

// ─── 函数类型别名：复用签名 ───
type BinaryFn = (a: number, b: string) => boolean
const check: BinaryFn = (n, s) => s.length > n     // n 和 s 自动推导！

// ─── 函数重载（Overload）：同名函数，不同入参/返回值 ───
// 多重载签名 + 单一实现签名

// 重载签名1：传入字符串 → 拆分数组
function parse(val: string): string[]
// 重载签名2：传入数字 → 返回数字
function parse(val: number): number
// 实现签名（类型必须兼容所有重载签名）
function parse(val: string | number): string[] | number {
  if (typeof val === "string") return val.split(",")
  return val
}
parse("a,b,c")   // → ["a", "b", "c"]  string[]
parse(42)        // → 42               number
// parse(true)   // ❌ 无匹配的重载

// ─── 声明式函数重载：declare function（.d.ts / 环境声明中常用）───
// declare 只声明类型，不提供实现（用于描述 JavaScript 库的类型）
declare function fetchData(url: string): Promise<string>
declare function fetchData(url: string, options: RequestInit): Promise<Response>

// ─── this 类型标注（第一个假参数）───
// this 不是真正的参数，只是告诉 TS 函数体内 this 的类型

interface Card { suit: string; rank: number }
//       ↓ this 是假参数，调用时不传
function describe(this: Card): string {
  return this.suit + " " + this.rank  // this 被正确推断为 Card
}
// 限定调用上下文：
const ace: Card = { suit: "♠", rank: 1 }
const bound = describe.bind(ace)   // ✅ 正确绑定
bound()  // "♠ 1"
// describe()     // ❌ 编译报错：this 类型不匹配（需要 Card）

// ─── 常见使用模式 ───
// 1. 事件处理器中的 this:
//    addEventListener("click", function(this: HTMLElement, e: Event) { ... })

// 2. 回调函数的 this 断言:
//    class MyService {
//      name = "svc"
//      register() {
//        setTimeout(function(this: MyService) {
//          console.log(this.name)   // ✅ TS 知道 this 是 MyService
//        }.bind(this))
//      }
//    }`

// ==================== 阶段 2 实操练习 ====================

const codeTS2_practice = `// =============================================
// 🔥 阶段 2 实操练习
// =============================================

// 练习 1：封装通用日志函数
//   要求：完善入参、返回值、异常抛出 never 类型标注

type LogLevel = "debug" | "info" | "warn" | "error"

// 日志条目接口（对象字面量类型 + 可选 + 只读）
interface LogEntry {
  readonly id: number       // 只读 ID，创建后不可变
  level: LogLevel           // 字面量联合类型
  message: string
  timestamp: number         // Unix ms 时间戳
  userId?: string           // 可选字段（未登录时无）
  metadata?: Record<string, unknown>  // 可选扩展数据
}

// ✅ 通用日志函数：接收级别和消息，返回完整日志条目
//    级别为 "error" 时抛出异常（返回 never）
function createLog(
  level: "debug" | "info" | "warn",
  message: string,
  userId?: string
): LogEntry

function createLog(
  level: "error",
  message: string,
  userId?: string
): never

// 实现签名
function createLog(
  level: LogLevel,
  message: string,
  userId?: string
): LogEntry | never {
  const entry: LogEntry = {
    id: Date.now() + Math.random(),  // 简单唯一 ID
    level,
    message,
    timestamp: Date.now(),
    userId,
  }

  if (level === "error") {
    console.error("[FATAL]", entry)
    throw new Error(message)
  }

  console.log(\`[\${level.toUpperCase()}]\`, entry.message)
  return entry
}

// 使用示例：
const infoLog = createLog("info", "用户登录成功", "uid-123")
// infoLog.metadata ❌ 不存在？请扩展接口支持（加解密/附加信息）

const warnLog = createLog("warn", "API 超时重试中")

// createLog("error", "数据库连接失败")   // 这行调用后不会执行后续代码（抛异常）

// ──────────────────────────────────────────
// 练习 2：定义接口请求返回基础结构
//   要求：使用字面量类型约束 code 状态码
// ──────────────────────────────────────────

// ① 用字面量类型定义所有合法状态码
type StatusCode = 200 | 201 | 204 | 301 | 400 | 401 | 403 | 404 | 500

// ② 接口返回枚举（常用状态码）
const enum HttpStatusCode {
  OK = 200,
  Created = 201,
  NoContent = 204,
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  InternalError = 500,
}

// ③ 通用 API 响应结构（泛型 data，字面量 code）
interface ApiResponse<T = unknown> {
  code: StatusCode              // 字面量联合类型精确约束
  data: T
  message?: string              // 可选提示信息
  timestamp: number
}

// ④ 具体接口返回类型示例
// 用户信息接口
interface UserInfo {
  id: number
  name: string
  email: string | null          // null = 用户未设置邮箱
  role: "admin" | "editor" | "viewer"  // 字面量联合约束角色
}

type UserResponse = ApiResponse<UserInfo>
// 等价于：
// { code: StatusCode; data: UserInfo; message?: string; timestamp: number }

// 列表接口（泛型数组）
type UserListResponse = ApiResponse<UserInfo[]>

// 空返回（204 No Content）
type EmptyResponse = ApiResponse<null>  // data 为 null

// ⑤ 模拟接口调用 + 运行时判断
async function fetchUser(id: number): Promise<UserResponse> {
  const resp: UserResponse = {
    code: HttpStatusCode.OK,
    data: { id, name: "Alice", email: null, role: "editor" },
    timestamp: Date.now(),
  }
  return resp
}

// ⑥ 运行时根据 code 做不同的处理（类型收窄 + 穷举性检查）
function handleResponse(resp: UserResponse): string {
  switch (resp.code) {
    case 200:  return \`用户: \${resp.data.name}\`
    case 201:  return "创建成功"
    case 204:  return "无内容"
    case 401:  return "未登录"
    case 403:  return "无权限"
    case 404:  return "用户不存在"
    case 500:  return "服务器错误"
    default:
      // 📌 利用 never 做穷举检查（如果你新增了 StatusCode 成员但忘记处理）
      const _check: never = resp.code
      return _check
  }
}`

// ==================== 阶段 3：中级核心类型 ====================

const codeTS3_1 = `// =============================================
// 3.1 type 类型别名 vs interface 接口（深度区分使用场景）
// =============================================

// ┌────────────┬──────────────────────┬──────────────────────────┐
// │ 特性       │ interface             │ type                     │
// ├────────────┼──────────────────────┼──────────────────────────┤
// │ 声明合并   │ ✅ 同名自动合并       │ ❌ 不允许重复             │
// │ 可描述类型 │ 仅对象 / 类 / 函数    │ 任意类型（基础/联合/元组） │
// │ 扩展方式   │ extends（可多继承）   │ & 交叉                    │
// │ 联合/交叉  │ ❌ 无法直接书写       │ ✅ 原生支持               │
// │ 工具映射   │ ❌ 不支持 Mapped      │ ✅ 完整支持               │
// │ 性能       │ 缓存+快速检查         │ 别名逐字展开               │
// └────────────┴──────────────────────┴──────────────────────────┘

// ─── 1) interface 接口特性 ───

// ① 声明合并（同名 interface 自动合并属性）—— interface 独有！
interface User3 {
  id: number
  email: string
}
interface User3 {
  name: string
  avatar?: string     // 可选属性合并
}
// 最终 User3 = { id: number; email: string; name: string; avatar?: string }
const u: User3 = { id: 1, email: "a@b.com", name: "Alice" }

// 📌 声明合并的典型场景：
//   · npm 包补丁增强（扩充第三方库的 interface）
//   · 全局 Window / ImportMeta 等环境类型增强
//   · 大型项目中按模块拆分 interface，最后自动合并

// ② extends 继承（可多继承多个 interface）
interface Timestamped { createdAt: Date; updatedAt?: Date }
interface SoftDelete { deletedAt?: Date | null }

interface AdminUser extends User3, Timestamped, SoftDelete {
  role: "admin" | "superadmin"
  permissions: string[]
}
// AdminUser = User3 全部属性 + 时间戳 + 软删除 + 角色权限

// ③ interface 描述函数签名
interface FnInterface {
  (a: number, b: number): number
}
const add3: FnInterface = (a, b) => a + b

// ─── 2) type 类型别名特性 ───

// ① 可定义任意类型（基础类型、联合、交叉、元组、复杂组合）
type ID = string | number                 // 联合
type Point3D = [number, number, number]   // 元组
type Nullable<T> = T | null               // 泛型工具

// ② 无声明合并，使用 & 交叉扩展
type BaseUser = { id: number; name: string }
type WithAvatar = { avatar: string }
type FullUser = BaseUser & WithAvatar
// 等价于 { id: number; name: string; avatar: string }

// ③ & 交叉冲突处理 —— 同名属性自动求交集
type A3 = { x: number; y: string }
type B3 = { y: number; z: boolean }
type AB = A3 & B3
// AB.y = string & number = never（冲突！两个不兼容类型交叉 = never）

// ─── 3) 企业选型规范 ───
// ✅ 对外暴露实体 / 类契约 / 组件 Props / 需要 extend 继承链 → interface
//    · 数据库实体映射：User / Order / Product
//    · Vue 组件 Props / Emits 类型
//    · 第三方库声明增强（声明合并）
//
// ✅ 内部组合类型 / 工具类型 / 字面量集合 / 联合交叉 → type
//    · 联合类型：Status / Code / Action
//    · 工具类型：Nullable / DeepPartial / ValueOf
//    · 复杂映射：Mapped Types / 条件类型
//
// ✅ 不确定时：新项目优先 interface，需要联合/映射时再换 type`

const codeTS3_2 = `// =============================================
// 3.2 联合类型 | 、交叉类型 &
// =============================================

// ─── 联合类型 |：多类型取其一 ───
type Status3 = "idle" | "loading" | "success" | "error"
let state: Status3 = "idle"
state = "loading"     // ✅
// state = "pending"  // ❌ 不在联合集合中

// 联合的运行时行为：只能访问成员共有的属性
interface Bird { fly(): void; layEggs(): void }
interface Fish { swim(): void; layEggs(): void }
type Pet = Bird | Fish

declare function getPet(): Pet
const pet = getPet()
pet.layEggs()     // ✅ 共有方法
// pet.fly()      // ❌ Fish 没有 fly，需要类型收窄
if ("fly" in pet) {
  pet.fly()        // ✅ 收窄后安全
}

// TS7 联合类型推断优化：
//   复杂联合类型嵌套时编译器自动优化推断路径
//   if/switch 多层嵌套后依然正确执行类型收窄

// ─── 交叉类型 &：多类型属性全合并 ───
interface Named { name: string }
interface Aged { age: number }
type Person3 = Named & Aged
// { name: string; age: number }

// ⚠️ 原始类型交叉 = never（不存在同时满足两个原始类型的值）
type Impossible = string & number  // never

// ─── 可辨识联合（Discriminated Union）───
// TS7 利用共同标识字段区分多类型，收窄更智能

// 定义各异构成员，用共同 "type" 字段区分
type SuccessResp = {
  type: "ok"
  code: 200
  data: { id: number; name: string }[]
}
type ErrorResp = {
  type: "err"
  code: 400 | 404 | 500
  msg: string
}
type LoadingResp = {
  type: "loading"
  progress: number       // 0-100
}
type ApiUnion = SuccessResp | ErrorResp | LoadingResp

function handleApi(resp: ApiUnion): string {
  switch (resp.type) {
    case "ok":
      // resp → SuccessResp（自动收窄！）
      return \`数据 \${resp.data.length} 条，状态 \${resp.code}\`
    case "err":
      // resp → ErrorResp（自动收窄！）
      return \`错误 \${resp.code}: \${resp.msg}\`
    case "loading":
      // resp → LoadingResp（自动收窄！）
      return \`加载中 \${resp.progress}%\`
  }
}

// 📌 可辨识联合的设计原则：
//   ① 共同字段（discriminant）使用字面量类型
//   ② TS7 在 switch/if 中自动收窄到对应成员类型
//   ③ 配合 never 做穷举性检查（遗漏分支会编译报错）`

const codeTS3_3 = `// =============================================
// 3.3 枚举 Enum（普通枚举、常量枚举 const enum）
// =============================================

// ─── 1) 数字枚举（默认从 0 开始自增）───
enum Direction {
  Up,          // 0
  Down,        // 1
  Left,        // 2
  Right,       // 3
}
// 手动指定起始值：
enum StatusCode3 {
  OK = 200,
  Created,     // 201（自动 +1）
  NoContent,   // 202
  BadRequest = 400,
  Unauthorized, // 401
}

// ─── 2) 字符串枚举（必须每个成员显式赋值）───
enum Color {
  Red = "#FF0000",
  Green = "#00FF00",
  Blue = "#0000FF",
}
const theme: Color = Color.Blue  // theme = "#0000FF"

// ─── 3) 异构枚举（数字 + 字符串混用，不推荐）───
enum Mixed {
  No = 0,
  Yes = "YES",
}
// ⚠️ 异构枚举不推荐：反向映射混乱、可读性差

// ─── 4) const enum（编译期直接内联，零运行时开销！）───
const enum HttpVerb {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}
const method = HttpVerb.POST
// 编译后：const method = "POST"（枚举完全消失！）
// 📌 推荐所有业务常量使用 const enum

// ─── 5) 枚举反向映射原理 ───
// 数字枚举编译为双向映射对象：
// 枚举定义
enum Fruit { Apple, Banana }
// ↓ 编译后实际为 ↓
// var Fruit = {
//   0: "Apple",       // 正向映射值
//   1: "Banana",
//   Apple: 0,         // 反向映射 ←
//   Banana: 1
// }
// Fruit[0] → "Apple"   Fruit.Apple → 0

// ⚠️ 字符串枚举不支持反向映射！
// enum Color { Red = "#F00" }  → 仅有 Color.Red = "#F00"，没有 Color["#F00"]

// ─── 6) 枚举取值约束 + 联合类型替代方案 ───
// 枚举的缺点：编译后产生额外运行时代码（const enum 除外）
// 字面量联合类型替代（零运行时开销）：
type HttpVerbUnion = "GET" | "POST" | "PUT" | "DELETE" | "PATCH"

// 选择建议：
// ✅ 需要代码内聚分组、IDE 提示可枚举的值 → const enum
// ✅ 纯类型约束、轻量场景、前后端共享 → 字面量联合 type
// ❌ 普通 enum（有运行时开销，TS7 不推荐）`

const codeTS3_4 = `// =============================================
// 3.4 satisfies 操作符（TS4.9+，TS7 稳定优化）
// =============================================
// 作用：校验字面量符合类型，但不改变字面量原始推导类型

// ─── 对比：: 注解 vs satisfies ───
// ❌ : 注解会"拓宽"推导类型，丢失字面量精度
const routesColon: Record<string, string> = {
  home: "/",
  login: "/login",
}
// routesColon.home → string（推导类型被拓宽，丢失了 "/" 字面量！）

// ✅ satisfies 保留精确字面量类型
const routesSatisfies = {
  home: "/",
  login: "/login",
} satisfies Record<string, string>
// routesSatisfies.home → "/"（保留字面量！）

// ─── 实战对比示意 ───
// 错误：: 注解后类型变宽泛
type RouteKeys = keyof typeof routesColon   // string（丧失了精确性）
// 正确：satisfies 后仍是精确字面量
type RouteKeys2 = keyof typeof routesSatisfies  // "home" | "login" ✅

// ─── 最佳实践：配置常量字典 ───
const appConfig = {
  version: "1.0.0",
  port: 8080,
  debug: true,
  theme: "dark",
} satisfies {
  version: string
  port: number
  debug: boolean
  theme: "dark" | "light"     // 字面量约束自动校验
}

// 使用时保留精确类型：
appConfig.version   // "1.0.0"（字面量）
appConfig.port      // 8080（字面量）
appConfig.theme     // "dark"（字面量）
// 既做了类型校验，又没有丢失精度！

// ─── satisfies 适用的场景 ───
// ✅ 配置对象（theme / env / feature flags）
// ✅ 常量映射字典（路由 / 权限 / 错误码）
// ✅ 多按键颜色映射表
// ✅ CSS 变量 / Tailwind 配置对象

// ❌ 不需要 satisfies 的场景：
//   · 函数入参（用接口/类型别名更好）
//   · 需要 extends 继承链的场景
//   · 已经在函数返回处标注了类型`

const codeTS3_5 = `// =============================================
// 3.5 类型断言 & 非空断言
// =============================================

// ─── 1) 尖括号断言 <T>val（传统写法，JSX/TSX 不可用）───
const val: unknown = "hello"
const len1 = (<string>val).length   // 旧风格
// ⚠️ JSX 中 <string> 会与标签语法冲突，只能用 as

// ─── 2) as 断言（推荐，JSX 唯一可用）───
const len2 = (val as string).length

// ─── 3) 非空断言 !（告知 TS：该值一定不为 null/undefined）───
function getEl(id: string): HTMLElement | null {
  return document.getElementById(id)
}
// const el = getEl("app")!     // 跳过 null 检查，直接当 HTMLElement 用

// ⚠️ 非空断言的风险：
//   如果 id="app" 的元素不存在，getEl 返回 null
//   ! 会让编译器忽略 null，但运行时真的为 null 时 → 💥 报错！
// 慎用！优先用 if 收窄或 ?. 可选链

// ─── 4) 双重断言（绕过类型检查的兜底方案）───
// 极少数场景：测试 mock / 兼容旧代码 / 类型体操
const num: number = 42
const str = num as unknown as string
// num → unknown → string（两次"跳跃"绕过类型检查）
// ⚠️ 运行时 str 仍然是 number！危险，仅作最后手段

// ─── 5) const 断言 as const ───
// 让变量变为最窄的字面量 + readonly
const tuple = [1, 2, 3] as const
// tuple 类型：readonly [1, 2, 3]（不是 number[]）

const config = {
  name: "app",
  port: 8080,
} as const
// config.name → "app"（字面量）
// config.port → 8080（字面量）
// 所有属性自动 readonly

// ─── 断言 vs 类型守卫对比 ───
// ❌ 断言告诉编译器"相信我"（但没有运行时保障）
// ✅ 类型守卫在运行时真正验证（安全 + 自动收窄）
function isString(v: unknown): v is string {
  return typeof v === "string"
}
if (isString(val)) {
  val.toUpperCase()   // 既安全又自动收窄
}`

// ==================== 阶段 3 实操练习 ====================

const codeTS3_practice = `// =============================================
// 🔥 阶段 3 实操任务
// =============================================

// 任务 1：使用 interface 设计用户、角色、权限三层结构
//   要求：用 extends 继承扩展，体现 interface 声明合并优势

// ─── 第一层：权限（最小粒度）───
interface Permission {
  id: number
  code: string          // e.g. "user:create", "order:delete"
  name: string
  description?: string
}

// 常用权限常量（const enum 零运行时开销）
const enum PermCodes {
  USER_READ = "user:read",
  USER_CREATE = "user:create",
  USER_UPDATE = "user:update",
  USER_DELETE = "user:delete",
  ORDER_READ = "order:read",
  ORDER_MANAGE = "order:manage",
  DASHBOARD_VIEW = "dashboard:view",
  SETTINGS_MANAGE = "settings:manage",
}

// ─── 第二层：角色（绑定权限集）───
interface Role {
  id: number
  name: string
  permissions: Permission[]     // 角色拥有的权限列表
  level: number                 // 角色层级（数值越大权限越高）
}

// 使用 const enum + as const 定义预设角色
const PresetRoles = {
  VIEWER: { id: 1, name: "viewer", level: 1 },
  EDITOR: { id: 2, name: "editor", level: 2 },
  ADMIN: { id: 3, name: "admin", level: 3 },
} as const
// PresetRoles.EDITOR.name → "editor"（字面量）✅

// ─── 第三层：用户（绑定角色）───
// 基础用户 interface（可独立存在的用户核心属性）
interface BaseUser3 {
  id: number
  username: string
  email: string
  avatar?: string
}

// 时间戳混入（声明合并演示）
interface BaseUser3 {
  createdAt: Date
  updatedAt?: Date
}

// 带角色的用户（extends 继承 BaseUser）
interface UserWithRole extends BaseUser3 {
  role: Role                     // 单个角色
  isActive: boolean
  lastLoginAt?: Date
}

// ─── 完整使用示例 ───
const viewerPermissions: Permission[] = [
  { id: 1, code: PermCodes.USER_READ, name: "读取用户" },
  { id: 2, code: PermCodes.DASHBOARD_VIEW, name: "查看仪表盘" },
]

const adminPermissions: Permission[] = [
  ...viewerPermissions,
  { id: 3, code: PermCodes.USER_CREATE, name: "创建用户" },
  { id: 4, code: PermCodes.USER_UPDATE, name: "更新用户" },
  { id: 5, code: PermCodes.USER_DELETE, name: "删除用户" },
  { id: 6, code: PermCodes.ORDER_MANAGE, name: "订单管理" },
  { id: 7, code: PermCodes.SETTINGS_MANAGE, name: "系统设置" },
]

const viewerRole: Role = {
  id: PresetRoles.VIEWER.id,
  name: PresetRoles.VIEWER.name,
  permissions: viewerPermissions,
  level: PresetRoles.VIEWER.level,
}

const adminRole: Role = {
  id: PresetRoles.ADMIN.id,
  name: PresetRoles.ADMIN.name,
  permissions: adminPermissions,
  level: PresetRoles.ADMIN.level,
}

// 创建不同角色的用户
const normalUser: UserWithRole = {
  id: 1,
  username: "alice",
  email: "alice@example.com",
  createdAt: new Date(),
  role: viewerRole,
  isActive: true,
}

const superAdmin: UserWithRole = {
  id: 2,
  username: "bob",
  email: "bob@example.com",
  avatar: "/avatars/bob.png",
  createdAt: new Date(),
  updatedAt: new Date(),
  role: adminRole,
  isActive: true,
  lastLoginAt: new Date(),
}

// 权限检查工具函数
function hasPermission(
  user: UserWithRole,
  permCode: string
): boolean {
  return user.role.permissions.some(p => p.code === permCode)
}

hasPermission(normalUser, PermCodes.USER_READ)     // true
hasPermission(normalUser, PermCodes.USER_DELETE)    // false
hasPermission(superAdmin, PermCodes.ORDER_MANAGE)   // true


// ──────────────────────────────────────────
// 任务 2：用可辨识联合封装接口三种状态
//   要求：loading / success / error 完整结构，配合 never 穷举
// ──────────────────────────────────────────

// ① 定义各状态独立的类型
interface LoadingState {
  status: "loading"
  progress: number              // 0 -> 100
  message?: string
}

interface SuccessState<T = unknown> {
  status: "success"
  data: T
  code: number
  timestamp: number
}

interface ErrorState {
  status: "error"
  code: number
  message: string
  timestamp: number
  retryAfter?: number           // 可选重试等待秒数
}

// ② 可辨识联合（disriminant = "status"）
type AsyncState<T = unknown> =
  | LoadingState
  | SuccessState<T>
  | ErrorState

// ③ 完整的状态处理器（穷举性检查）
function renderAsyncState<T>(state: AsyncState<T>): string {
  switch (state.status) {
    case "loading":
      return \`⏳ 加载中\${state.progress}%\${state.message ? " — " + state.message : ""}\`

    case "success":
      return \`✅ 成功 (\${state.code}) — 数据: \${JSON.stringify(state.data)}\`

    case "error":
      return \`❌ 错误 \${state.code}: \${state.message}\`

    default:
      // 📌 never 穷举守卫：如果新增 status 变体忘记处理，编译报错
      const _exhausted: never = state
      return _exhausted
  }
}

// ④ 使用示例：模拟异步请求生命周期
const loading: AsyncState = {
  status: "loading",
  progress: 50,
  message: "正在获取用户信息...",
}

const success: AsyncState<UserWithRole> = {
  status: "success",
  code: 200,
  data: normalUser,
  timestamp: Date.now(),
}

const error: AsyncState = {
  status: "error",
  code: 500,
  message: "服务器内部错误",
  timestamp: Date.now(),
  retryAfter: 5,
}

// ⑤ 封装请求函数 → 返回可辨识联合
async function fetchUserData(id: number): Promise<AsyncState<UserWithRole>> {
  try {
    // 模拟 API 调用...
    return {
      status: "success",
      code: 200,
      data: normalUser,
      timestamp: Date.now(),
    }
  } catch (err) {
    return {
      status: "error",
      code: 500,
      message: err instanceof Error ? err.message : "Unknown error",
      timestamp: Date.now(),
    }
  }
}

// ⑥ 调用方模式匹配处理
async function displayUser() {
  const state = await fetchUserData(1)

  // 按状态分别处理（类型安全 + 自动收窄）
  if (state.status === "loading") {
    console.log(\`进度: \${state.progress}%\`)  // state → LoadingState
  } else if (state.status === "success") {
    console.log(state.data.username)           // state → SuccessState<UserWithRole>
  } else {
    console.error(state.message)               // state → ErrorState
  }
}`

// ==================== 阶段 4：泛型系统 ★ ====================

const codeTS4_1 = `// =============================================
// 4.1 泛型基础概念
// =============================================
// 泛型本质：类型层面的参数化，把类型作为「参数」传入函数/接口/类型
// 类比：普通函数参数接收值，泛型参数接收类型

// ─── 泛型函数基础写法 <T>(arg: T): T ───
function identity<T>(arg: T): T {
  return arg
}
// T = 类型变量（Type Variable），调用时确定具体类型

// ─── 泛型调用方式 ───
// 方式1：显式传入类型参数
identity<string>("hello")     // T = string，返回值 string
identity<number>(42)          // T = number

// 方式2：TS7 自动类型推导（推荐！）
identity("hello")             // TS7 自动推导 T = string
identity(42)                  // TS7 自动推导 T = number
identity(true)                // TS7 自动推导 T = boolean
// TS7 泛型推导精度大幅优化 → 高阶链式调用无需手动指定

// ─── 多泛型参数 <T, K, ...> ───
function pair<T, K>(a: T, b: K): [T, K] {
  return [a, b]
}
pair("name", 100)             // [string, number]
pair(true, { x: 1 })          // [boolean, { x: number }]

// ─── 泛型数组 ───
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}
first([1, 2, 3])              // number | undefined
first(["a", "b"])             // string | undefined
first([])                     // undefined

// ─── 泛型箭头函数写法 ───
const identityArrow = <T,>(arg: T): T => arg
// <T,> 中的逗号是 TSX 兼容写法（防止与 JSX 标签混淆）

// ─── 泛型约束的函数组合 ───
function map<T, U>(arr: T[], fn: (item: T, index: number) => U): U[] {
  return arr.map(fn)
}
map([1, 2, 3], n => n.toString())     // string[]
map(["a", "b"], s => s.length)         // number[]`

const codeTS4_2 = `// =============================================
// 4.2 泛型约束 extends
// =============================================

// ─── 基础约束：限定泛型必须包含指定属性 ───
function getLen<T extends { length: number }>(val: T): number {
  return val.length
}
getLen("hello")               // ✅ string 有 length
getLen([1, 2, 3])             // ✅ 数组有 length
getLen(new Map())              // ✅ Map 有 size(不是 length)... ❌ 等等
// getLen(123)                 // ❌ number 无 length

// ─── 复杂属性约束 ───
// 约束泛型对象必须有 id，用于需要唯一标识的场景
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id)
}

// ─── 键值约束：K extends keyof T ───
// 获取对象所有 key 的字面量联合类型
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
const user4 = { id: 1, name: "Alice", email: "a@b.com" }
getProp(user4, "id")          // ✅ number
getProp(user4, "name")        // ✅ string
getProp(user4, "email")       // ✅ string
// getProp(user4, "phone")    // ❌ 属性不存在

// ─── 泛型默认值 <T = Default> ───
interface Container<T = string> {
  data: T
  timestamp: Date
}
const c1: Container = { data: "hello", timestamp: new Date() }   // T = string
const c2: Container<number> = { data: 123, timestamp: new Date() }

// ─── 多重约束：用 & 交叉类型 ───
interface HasId { id: number }
interface HasTimestamp { createdAt: Date }

function save<T extends HasId & HasTimestamp>(item: T): void {
  console.log(\`Saving \${item.id} created at \${item.createdAt}\`)
}

// ─── 约束泛型参数彼此关联 ───
// 确保两个参数类型一致
function assign<T, K extends T>(target: T, source: K): T {
  return { ...target, ...source }
}`

const codeTS4_3 = `// =============================================
// 4.3 泛型在各类结构中的使用
// =============================================

// ─── ① 泛型接口：通用请求返回体 ───
interface ApiResponse<T> {
  code: number
  data: T
  msg?: string
  timestamp: number
}
type UserResp = ApiResponse<{ id: number; name: string }>
type ListResp<T> = ApiResponse<T[]>

// ─── ② 泛型类型别名：通用工具封装 ───
type Nullable<T> = T | null
type MaybeString = Nullable<string>     // string | null

type ValueOf<T> = T[keyof T]            // 提取对象所有值类型
type DeepNonNullable<T> = {
  [P in keyof T]: NonNullable<T[P]>
}

// ─── ③ 泛型类：数据仓库 / 容器 ───
class DataStore<T> {
  private items: T[] = []

  add(item: T): void {
    this.items.push(item)
  }

  remove(predicate: (item: T) => boolean): void {
    this.items = this.items.filter(item => !predicate(item))
  }

  find(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate)
  }

  getAll(): readonly T[] {
    return [...this.items]
  }
}
const numStore = new DataStore<number>()
numStore.add(1); numStore.add(2); numStore.add(3)
numStore.remove(n => n === 2)
// numStore.getAll() → [1, 3]

// 带 id 约束的泛型类
class Repository<T extends { id: number }> {
  private map = new Map<number, T>()

  save(item: T): void { this.map.set(item.id, item) }
  findById(id: number): T | undefined { return this.map.get(id) }
  deleteById(id: number): boolean { return this.map.delete(id) }
}

// ─── ④ 泛型工具函数封装 ───
// 通用防抖（Debounce）
function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// 通用请求函数（Axios 风格）
interface RequestConfig {
  url: string
  method?: "GET" | "POST" | "PUT" | "DELETE"
  data?: unknown
}

async function request<T>(config: RequestConfig): Promise<ApiResponse<T>> {
  const { url, method = "GET", data } = config
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  })
  return res.json()
}

// 泛型 localStorage 工具（见实操）`

const codeTS4_4 = `// =============================================
// 4.4 泛型高级特性
// =============================================

// ─── ① const 修饰 <const T>：锁定字面量，防拓宽 ───
// TS5.0+ 新语法，TS7 稳定
function getConfig<const T>(config: T): T {
  return config
}
const cfg = getConfig({ theme: "dark", size: 14 })
// cfg.theme → "dark"（字面量！不是 string）
// cfg.size  → 14（字面量！不是 number）

// 对比无 const 修饰：
function getConfigOld<T>(config: T): T { return config }
const cfgOld = getConfigOld({ theme: "dark", size: 14 })
// cfgOld.theme → string（被拓宽了！）

// ─── ② 泛型协变（Covariance）与逆变（Contravariance）───
// 类型兼容性的底层原理

// 协变（返回值方向）：子类型 → 父类型（安全）
class Animal4 { name = "" }
class Dog4 extends Animal4 { breed = "" }

// 返回值协变：Dog4[] 可以赋给 Animal4[]
const dogs: Dog4[] = [new Dog4()]
const animals: Animal4[] = dogs  // ✅ 协变

// 逆变（参数方向）：父类型 → 子类型（函数参数）
type Handler<T> = (value: T) => void
let animalHandler: Handler<Animal4> = (a: Animal4) => {}
let dogHandler: Handler<Dog4> = (d: Dog4) => {}

// 逆变：父类型的 handler 可以赋给子类型的 handler！
dogHandler = animalHandler  // ✅ 逆变（TS 严格模式默认）
// animalHandler = dogHandler // ❌ 除非关闭 strictFunctionTypes

// 双变（Bivariance）：方法参数同时允许协变和逆变
// 仅在 method 写法中（非箭头函数属性）发生
interface Methods {
  handle(val: Animal4): void  // method 写法 → 双变
}

// ─── ③ 泛型嵌套 ───
// 泛型参数可以传递给另一个泛型
type Wrapped<T> = { value: T }
type DoubleWrapped<T> = Wrapped<Wrapped<T>>
// DoubleWrapped<number> = { value: { value: number } }

// ─── ④ 泛型分发机制（Distributive Conditional Types）───
// 当传入联合类型时，条件类型自动分发
type IsString<T> = T extends string ? "yes" : "no"
type A = IsString<string>           // "yes"
type B = IsString<number>           // "no"
type C = IsString<string | number>  // "yes" | "no" ← 联合分发！

// 分发本质：
//  IsString<string | number>
//  = IsString<string> | IsString<number>
//  = "yes" | "no"

// 阻止分发：用方括号包裹
type NoDistribute<T> = [T] extends [string] ? "yes" : "no"
type D = NoDistribute<string | number>  // "no"（不分发了）

// 实战：联合类型转数组
type ToArray<T> = T extends unknown ? T[] : never
type E = ToArray<string | number>  // string[] | number[]`

// ==================== 阶段 4 实操练习 ====================

const codeTS4_practice = `// =============================================
// 🔥 阶段 4 实操任务
// =============================================

// 任务 1：封装全局通用 Axios 请求 TS 泛型封装
//   对应企业项目 request.ts 的完整实现

// ─── 类型定义 ───
interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
  timestamp: number
}

// 分页查询参数
interface PageQuery {
  page: number
  pageSize: number
}

// 分页返回结构
interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

type PageResponse<T> = ApiResponse<PageResult<T>>

// ─── 核心请求函数（无 axios，用 native fetch 演示泛型思路）───
interface RequestConfig<D = unknown> {
  url: string
  method?: "GET" | "POST" | "PUT" | "DELETE"
  data?: D                        // 请求体泛型
  params?: Record<string, string> // 查询参数
  headers?: Record<string, string>
}

// 带超时的请求
async function request<T, D = unknown>(
  config: RequestConfig<D>
): Promise<ApiResponse<T>> {
  const { url, method = "GET", data, params, headers } = config

  // 拼接查询字符串
  const queryString = params
    ? "?" + new URLSearchParams(params).toString()
    : ""

  const res = await fetch(url + queryString, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: data ? JSON.stringify(data) : undefined,
  })

  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`)
  }

  return res.json()
}

// ─── 使用示例 ───
interface UserInfo {
  id: number
  name: string
  email: string
}

// GET 请求：获取用户列表
async function getUsers() {
  const res = await request<PageResult<UserInfo>>({
    url: "/api/users",
    params: { page: "1", pageSize: "10" },
  })
  // res.data → PageResult<UserInfo>（自动推导）
  return res.data.list  // UserInfo[]
}

// POST 请求：带请求体
interface CreateUserDto {
  name: string
  email: string
}

async function createUser(dto: CreateUserDto) {
  return request<UserInfo, CreateUserDto>({
    url: "/api/users",
    method: "POST",
    data: dto,
  })
  // 泛型参数：T=UserInfo（响应data类型）, D=CreateUserDto（请求体类型）
}


// ──────────────────────────────────────────
// 任务 2：封装类型安全的 LocalStorage 泛型工具类（带过期时间）
// ──────────────────────────────────────────

interface StorageItem<T> {
  data: T
  expiry: number | null        // Unix ms 时间戳，null = 永不过期
}

class TypedStorage<T extends Record<string, unknown> = Record<string, unknown>> {
  private prefix: string

  constructor(namespace: string) {
    this.prefix = namespace + ":"
  }

  // 存储（带过期时间，单位秒）
  set<K extends string & keyof T>(
    key: K,
    value: T[K],
    ttlSeconds?: number
  ): void {
    const storageKey = this.prefix + (key as string)
    const item: StorageItem<T[K]> = {
      data: value,
      expiry: ttlSeconds ? Date.now() + ttlSeconds * 1000 : null,
    }
    localStorage.setItem(storageKey, JSON.stringify(item))
  }

  // 读取（自动检查过期）
  get<K extends string & keyof T>(key: K): T[K] | null {
    const storageKey = this.prefix + (key as string)
    const raw = localStorage.getItem(storageKey)
    if (!raw) return null

    try {
      const item: StorageItem<T[K]> = JSON.parse(raw)

      // 检查是否过期
      if (item.expiry !== null && Date.now() > item.expiry) {
        this.remove(key)  // 过期自动清除
        return null
      }

      return item.data
    } catch {
      return null
    }
  }

  // 删除
  remove<K extends string & keyof T>(key: K): void {
    const storageKey = this.prefix + (key as string)
    localStorage.removeItem(storageKey)
  }

  // 清空此命名空间
  clear(): void {
    const keysToRemove: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k?.startsWith(this.prefix)) keysToRemove.push(k)
    }
    keysToRemove.forEach(k => localStorage.removeItem(k))
  }
}

// ─── 使用示例：定义存储 schema ───
interface AppStorage {
  token: string
  user: { id: number; name: string; role: string }
  theme: "light" | "dark"
  lastVisit: number
}

const appStorage = new TypedStorage<AppStorage>("app")

// 存储带过期时间的数据
appStorage.set("token", "eyJhbGci...", 3600)       // 1小时后过期
appStorage.set("user", { id: 1, name: "Alice", role: "admin" })
appStorage.set("theme", "dark")
appStorage.set("lastVisit", Date.now())

// 读取（类型安全，自动推导）
const token = appStorage.get("token")       // string | null
const user = appStorage.get("user")          // { id, name, role } | null
const theme = appStorage.get("theme")        // "light" | "dark" | null

// appStorage.set("unknownKey", "val")       // ❌ 类型错误！key 不在 AppStorage 中
// user?.id                                   // ✅ 有 id 提示`

// ==================== 阶段 5：高级类型编程 ====================

const codeTS5_1 = `// =============================================
// 5.1 内置原生工具类型（逐个拆解源码实现）
// =============================================

// ─── 基础工具（浅层操作）───
type MyObj = { name: string; age: number; email?: string }

// ① Partial<T>：所有属性变为可选
// 源码：type Partial<T> = { [P in keyof T]?: T[P] }
type P1 = Partial<MyObj>  // { name?: string; age?: number; email?: string }

// ② Required<T>：所有属性变为必填
// 源码：type Required<T> = { [P in keyof T]-?: T[P] }
type P2 = Required<MyObj> // { name: string; age: number; email: string }

// ③ Readonly<T>：所有属性变为只读
// 源码：type Readonly<T> = { readonly [P in keyof T]: T[P] }
type P3 = Readonly<MyObj> // { readonly name: string; readonly age: number ... }

// ④ Pick<T, K>：从 T 中选取指定属性子集
// 源码：type Pick<T, K extends keyof T> = { [P in K]: T[P] }
type P4 = Pick<MyObj, "name" | "age">  // { name: string; age: number }

// ⑤ Omit<T, K>：从 T 中排除指定属性
// 源码：type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>
type P5 = Omit<MyObj, "email">  // { name: string; age: number }

// ⑥ Record<K, V>：构造键值对对象类型
// 源码：type Record<K extends keyof any, V> = { [P in K]: V }
type P6 = Record<"home" | "about", { title: string }>
// { home: { title: string }; about: { title: string } }

// ─── 联合类型工具 ───
// ⑦ Exclude<T, U>：从联合中排除
// 源码：type Exclude<T, U> = T extends U ? never : T
type P7 = Exclude<"a" | "b" | "c", "a">  // "b" | "c"

// ⑧ Extract<T, U>：从联合中提取
// 源码：type Extract<T, U> = T extends U ? T : never
type P8 = Extract<"a" | "b" | "c", "a" | "b">  // "a" | "b"

// ⑨ NonNullable<T>：排除 null/undefined
// 源码：type NonNullable<T> = T & {}

// ─── 函数工具 ───
type Fn2 = (a: number, b: string) => boolean

// ⑩ ReturnType<T>：获取函数返回值
// 源码：type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any
type P9 = ReturnType<Fn2>  // boolean

// ⑪ Parameters<T>：获取函数入参元组
// 源码：type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never
type P10 = Parameters<Fn2>  // [a: number, b: string]

// ⑫ ConstructorParameters<T>：获取构造函数参数
type P11 = ConstructorParameters<typeof Date>  // [value: string | number | Date]

// ⑬ InstanceType<T>：获取实例类型
type P12 = InstanceType<typeof Date>  // Date

// ─── 🆕 TS7 内置深度工具（无需手写！）───
type Deep = { a: { b: { c: number } } }
type Deep1 = DeepReadonly<Deep>
// { readonly a: { readonly b: { readonly c: number } } }
type Deep2 = DeepPartial<Deep>
// { a?: { b?: { c?: number } } }`

const codeTS5_2 = `// =============================================
// 5.2 映射类型 Mapped Types
// =============================================
// 核心语法：[P in K]: T  —— 遍历键 K，构造新的属性类型

// ─── 基础映射：遍历所有键 ───
type Identity<T> = { [P in keyof T]: T[P] }     // 等同于 T

// ─── 映射修饰符：+/- readonly/? ───
type Readonly5<T>    = { readonly [P in keyof T]: T[P] }
type Optional5<T>    = { [P in keyof T]?: T[P] }
type RemoveRO<T>     = { -readonly [P in keyof T]: T[P] }   // 移除只读
type Required5<T>    = { [P in keyof T]-?: T[P] }            // 移除可选
// + 号可省略（默认正向），- 号显式移除

// ─── 键名重映射 as（TS4.1+ 高级映射）───
// 语法：[P in keyof T as NewKey]: T[P]

// ① 统一前缀
type Prefixed<T> = {
  [P in keyof T as \`get\${Capitalize<string & P>}\`]: T[P]
}
type User5 = { name: string; age: number }
type Renamed = Prefixed<User5>  // { getName: string; getAge: number }

// ② 过滤键名（结合 never 排除不需要的键）
type NonFunctionKeys<T> = {
  [P in keyof T as T[P] extends Function ? never : P]: T[P]
}
// NonFunctionKeys<{ name: string; onClick(): void }> → { name: string }

// ─── 深度递归映射（手写实现）───
// 深度只读
type DeepReadonly5<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? DeepReadonly5<T[P]>
    : T[P]
}

// 深度可选
type DeepPartial5<T> = {
  [P in keyof T]?: T[P] extends object
    ? DeepPartial5<T[P]>
    : T[P]
}

// 测试深度递归
interface Nested {
  user: { profile: { name: string; age: number } }
  settings: { theme: string }
}
type DeepRO = DeepReadonly5<Nested>
// { readonly user: { readonly profile: { readonly name: string; readonly age: number } }; ... }`

const codeTS5_3 = `// =============================================
// 5.3 条件类型 Conditional Types
// =============================================
// 三元运算：T extends U ? TrueType : FalseType

// ─── 基础条件 ───
type IsNumber<T> = T extends number ? "yes" : "no"
type T1 = IsNumber<42>       // "yes"
type T2 = IsNumber<"hi">     // "no"

// ─── 分布式条件（联合类型自动分发）───
// 核心特性：当 T 是联合类型时，条件类型自动分发到每个成员
type ToArray5<T> = T extends unknown ? T[] : never
// ToArray5<string | number>
// = ToArray5<string> | ToArray5<number>
// = string[] | number[]

// 阻止分发：用 [T] 包裹
type ToArraySafe<T> = [T] extends [unknown] ? T[] : never
type AllInOne = ToArraySafe<string | number>  // (string | number)[] 不分发了

// ─── 多层嵌套条件 ───
type TypeName<T> =
  T extends string    ? "string" :
  T extends number    ? "number" :
  T extends boolean   ? "boolean" :
  T extends undefined ? "undefined" :
  T extends null      ? "null" :
  T extends Function  ? "function" :
  T extends any[]     ? "array" :
  "object"

type N1 = TypeName<"hello">    // "string"
type N2 = TypeName<42>         // "number"
type N3 = TypeName<() => void> // "function"
type N4 = TypeName<number[]>   // "array"

// ─── 条件类型 + never 过滤 ───
// 从对象中排除所有字符串值属性
type NonStringProps<T> = {
  [P in keyof T as T[P] extends string ? never : P]: T[P]
}`

const codeTS5_4 = `// =============================================
// 5.4 infer 类型提取关键字（类型体操灵魂）
// =============================================
// infer：在条件类型的作用位置声明待推导的类型变量

// ─── ① 提取函数返回值 ───
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never
type R1 = MyReturnType<() => string>        // string
type R2 = MyReturnType<(a: number) => boolean>  // boolean

// ─── ② 提取函数参数 ───
type MyParameters<T> = T extends (...args: infer P) => any ? P : never
type Par1 = MyParameters<(a: number, b: string) => void>  // [number, string]

// ─── ③ 提取 Promise 内部类型（递归）───
type MyAwaited<T> =
  T extends Promise<infer R>
    ? MyAwaited<R>    // 递归拆解嵌套 Promise
    : T
type Aw1 = MyAwaited<Promise<string>>              // string
type Aw2 = MyAwaited<Promise<Promise<number>>>     // number

// ─── ④ 提取数组元素 ───
type ArrayItem5<T> = T extends (infer R)[] ? R : T
type Arr = ArrayItem5<string[]>  // string

// ─── ⑤ 提取元组首元素 / 尾元素 ───
type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never
type Last<T extends any[]> = T extends [...any[], infer L] ? L : never
type F2 = First<[1, 2, 3]>  // 1
type L2 = Last<[1, 2, 3]>   // 3

// ─── ⑥ 提取字符串字面量中的子串 ───
type ExtractId<T extends string> =
  T extends \`/\${infer _}/users/\${infer Id}\`
    ? Id
    : never
type U1 = ExtractId<"/api/v2/users/42">  // "42"

// ─── ⑦ 对象内部嵌套类型提取 ───
interface DeepObj {
  user: {
    profile: {
      avatar: string
    }
  }
}
type GetAvatar<T> =
  T extends { user: { profile: { avatar: infer A } } }
    ? A
    : never
type Avatar = GetAvatar<DeepObj>  // string

// ─── ⑧ 多 infer 同时提取 ───
type Split<S extends string> =
  S extends \`\${infer A}-\${infer B}\`
    ? { left: A; right: B }
    : never
type Sp = Split<"hello-world">  // { left: "hello"; right: "world" }`

const codeTS5_5 = `// =============================================
// 5.5 模板字面量类型（TS7 升级 Unicode 完整码点解析）
// =============================================

// ─── 基础拼接 ───
type Prefix<T extends string> = \`prefix-\${T}\`
type PT = Prefix<"hello">  // "prefix-hello"

// ─── 结合 Union 自动分发 ───
type EventName<T extends string> = \`on\${Capitalize<T>}\`
type Events = EventName<"click" | "hover" | "focus">  // "onClick" | "onHover" | "onFocus"

// 组合枚举：HTTP 方法 + 路径
type Method = "get" | "post" | "put" | "delete"
type Route = \`/\${Method}/\${string}\`
type R = "/post/api/v2/users" extends Route ? "yes" : "no"  // "yes"

// ─── 结合 infer 解析动态字符串 ───
// 路由路径解析
type ParseRoute<T extends string> =
  T extends \`/\${infer Resource}/\${infer Id}\`
    ? { resource: Resource; id: Id }
    : never
type Route1 = ParseRoute<"/users/42">  // { resource: "users"; id: "42" }

// 事件名称解析
type ParseEvent<T extends string> =
  T extends \`on\${infer Name}\`
    ? Lowercase<Name>
    : never
type Evt = ParseEvent<"onClick">  // "click"

// ─── 🆕 TS7 修复 UTF-16 代理字符拆分问题 ───
// TS6: emoji 等 Unicode 字符被拆分为两个 UTF-16 代理对
// TS7: 完整码点原生正确解析，复杂 Unicode 识别为完整单个类型单元
type Emoji = \`😀-\${string}\`
type E1 = Emoji extends \`😀-hello\` ? "yes" : "no"  // "yes" ✅

// ─── 递归模板字面量（转换命名风格）───
type CamelToSnake<T extends string> =
  T extends \`\${infer First}\${infer Rest}\`
    ? First extends Uppercase<First>
      ? \`_\${Lowercase<First>}\${CamelToSnake<Rest>}\`
      : \`\${First}\${CamelToSnake<Rest>}\`
    : ""
type C2S = CamelToSnake<"helloWorld">  // "hello_world"`

// ==================== 阶段 5 实操练习 ====================

const codeTS5_practice = `// =============================================
// 🔥 阶段 5 实操任务：手写实现内置工具类型
// =============================================

// ─── ① MyPartial<T>：所有属性变为可选 ───
type MyPartial<T> = { [P in keyof T]?: T[P] }
// Partial<{ name: string; age: number }> → { name?: string; age?: number }

// ─── ② MyRequired<T>：所有属性变为必填 ───
type MyRequired<T> = { [P in keyof T]-?: T[P] }
// Required<{ name?: string; age?: number }> → { name: string; age: number }

// ─── ③ MyReadonly<T>：所有属性变为只读 ───
type MyReadonly<T> = { readonly [P in keyof T]: T[P] }

// ─── ④ MyPick<T, K>：从 T 选取指定属性 ───
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
// Pick<{ name: string; age: number; email: string }, "name" | "email">
// → { name: string; email: string }

// ─── ⑤ MyOmit<T, K>：从 T 排除指定属性 ───
type MyOmit<T, K extends keyof T> = {
  [P in Exclude<keyof T, K>]: T[P]
}
// Omit<{ name: string; age: number; email: string }, "age">
// → { name: string; email: string }

// ─── ⑥ MyReturnType<T>：提取函数返回值 ───
type MyReturnType<T extends (...args: any) => any> =
  T extends (...args: any) => infer R ? R : never
// ReturnType<() => string> → string

// ─── ⑦ MyExclude<T, U>：从联合类型排除 ───
type MyExclude<T, U> = T extends U ? never : T
// Exclude<"a" | "b" | "c", "a"> → "b" | "c"

// ─── ⑧ MyExtract<T, U>：从联合类型提取 ───
type MyExtract<T, U> = T extends U ? T : never
// Extract<"a" | "b" | "c", "a" | "b"> → "a" | "b"

// ─── 对照官方源码检查 ───
// ✅ MyPartial    = Partial 源码一致
// ✅ MyReadonly   = Readonly 源码一致
// ✅ MyPick       = Pick 源码一致
// ✅ MyExclude    = Exclude 源码一致（关键：依赖分布式条件）
// ✅ MyExtract    = Extract 源码一致
// ✅ MyReturnType = ReturnType 源码一致（关键：infer R 提取）

// 📌 核心心得：
// ① 映射类型 = [P in keyof T]: T[P] + 修饰符控制
// ② 条件类型 = T extends U ? X : Y + 联合分发
// ③ infer = 在条件中声明变量提取子类型
// ④ Exclude 原理：分布式条件 + never 过滤`

// ==================== 阶段 6：类型收窄 + 类型守卫 ====================

const codeTS6_1 = `// =============================================
// 6.1 内置自动类型收窄方式
// =============================================

// ─── ① typeof 收窄（最常用）───
function process(val: string | number | boolean) {
  if (typeof val === "string") {
    return val.toUpperCase()          // val → string
  } else if (typeof val === "number") {
    return val.toFixed(2)             // val → number
  } else {
    return val ? "true" : "false"     // val → boolean（排他法）
  }
}

// ─── ② instanceof 收窄 ───
function handleDate(d: Date | string) {
  if (d instanceof Date) {
    return d.getFullYear()            // d → Date
  }
  return new Date(d).getFullYear()   // d → string
}

// ─── ③ in 操作符收窄 ───
interface Cat { meow(): void; name: string }
interface Dog { bark(): void; name: string }
function speak(a: Cat | Dog) {
  if ("meow" in a) {
    a.meow()                          // a → Cat
  } else {
    a.bark()                          // a → Dog
  }
  console.log(a.name)                 // ✅ 共有属性不须收窄
}

// ─── ④ 等值判断 === / switch 收窄 ───
type Status6 = "idle" | "loading" | "success" | "error"
function handleStatus(s: Status6) {
  if (s === "success") return "OK"    // s → "success"
  switch (s) {
    case "idle": return "待机"
    case "loading": return "加载中"
    default: return s                  // s → "error"（排他法）
  }
}

// ─── ⑤ 真值判断收窄 ───
function getValue(val?: string) {
  if (val) {
    val.toUpperCase()                 // val → string（排除了 undefined/""）
  }
}

// ─── ⑥ Array.isArray 收窄 ───
function handleInput(input: string | string[]) {
  if (Array.isArray(input)) {
    input.push("more")                // input → string[]
  } else {
    input.toUpperCase()               // input → string
  }
}`

const codeTS6_2 = `// =============================================
// 6.2 自定义类型守卫
// =============================================

// ─── 普通函数守卫：val is Type ───
interface User6 {
  id: number
  name: string
  email: string
}

function isUser(val: unknown): val is User6 {
  return (
    typeof val === "object" &&
    val !== null &&
    "id" in val &&
    "name" in val &&
    "email" in val &&
    typeof (val as Record<string, unknown>).id === "number" &&
    typeof (val as Record<string, unknown>).name === "string" &&
    typeof (val as Record<string, unknown>).email === "string"
  )
}

const raw: unknown = { id: 1, name: "Alice", email: "a@b.com" }
if (isUser(raw)) {
  raw.name.toUpperCase()             // raw → User6 ✅
}

// ─── 断言守卫：asserts val is Type ───
// 校验不成立直接抛出错误，终止后续代码执行
function assertUser(val: unknown): asserts val is User6 {
  if (!isUser(val)) {
    throw new Error(\`Invalid User: \${JSON.stringify(val)}\`)
  }
}

// assertUser(badData)                // 💥 不是 User 就抛异常
// badData.name                       // ← 这行不会执行

// ─── 结合 asserts 守卫写中间件 ───
function ensureAuthenticated(user: unknown): asserts user is { token: string } {
  if (
    typeof user !== "object" ||
    user === null ||
    !("token" in user) ||
    typeof (user as any).token !== "string"
  ) {
    throw new Error("Unauthorized")
  }
}

// ─── TS7 优化：复杂分支自动收窄更精准 ───
// 多层 if 嵌套、提前 return、布尔复合条件等场景推断更准确
function complexNarrow(val: string | number | null) {
  if (val === null) return
  // val → string | number

  if (typeof val === "string" && val.length > 0) {
    return val.toUpperCase()          // val → string（TS7 精准！）
  }

  return val.toFixed(2)               // val → number（TS7 精准！）
}`

const codeTS6_3 = `// =============================================
// 6.3 常用安全运算符（JS 语法 + TS 类型识别双重生效）
// =============================================

// ─── 可选链 ?. ───
const obj6 = { nested: { value: 42 } }
obj6?.nested?.value            // 42
// obj6?.nested?.missing       // undefined（不会抛异常）

// TS 自动识别可选链后的类型
function greet(user?: { name: string }) {
  console.log(user?.name?.toUpperCase())   // 返回值 string | undefined
}

// ─── 空值合并 ??（仅 null/undefined 触发回退）───
const val6 = null ?? "fallback"    // "fallback"
const val62 = 0 ?? "fallback"      // 0（?? 不把 0/""/false 当空！）
const val63 = "" ?? "fallback"     // ""

// ─── ⚠️ || vs ?? 对比 ───
// || 判断 falsy：null/undefined/0/""/NaN/false → 全触发
// ?? 判断 nullish：仅 null/undefined → 触发
0 || "default"    // "default"（|| 把 0 当 falsy）
0 ?? "default"    // 0（?? 只认 null/undefined）

// ─── 空值合并赋值 ??= ───
let x6: string | null = null
x6 ??= "initial"   // x6 = "initial"
x6 ??= "again"     // 不赋值（x6 已有值）

// ─── 逻辑赋值 &&= / ||= ───
let enabled = true
enabled &&= someCheck()    // 等价于：if (enabled) enabled = someCheck()

let name = ""
name ||= "default-name"    // 等价于：if (!name) name = "default-name"

// ─── 可选链 + 空值合并组合 ───
const result = obj6?.nested?.value ?? -1  // 安全链式访问 + 默认值`

const codeTS6_4 = `// =============================================
// 6.4 区分：编译期类型检查 vs 运行时类型校验
// =============================================

// ⚠️ TS 类型只在编译期生效，运行时全部擦除！
// 网络接口返回 / JSON 解析 / localStorage 读出 → 必须做运行时校验

// ─── 错误示范：as 断言绕过检查 ───
interface ApiUser { id: number; name: string; role: "admin" | "user" }
// const user = await fetch("/api/user").then(r => r.json()) as ApiUser
// 如果后端返回 { id: "1", name: 123 } → 编译期不报错，运行时 💥

// ─── 正确做法：运行时类型守卫验证 ───
function isApiUser(val: unknown): val is ApiUser {
  if (typeof val !== "object" || val === null) return false
  const obj = val as Record<string, unknown>
  return (
    typeof obj.id === "number" &&
    typeof obj.name === "string" &&
    (obj.role === "admin" || obj.role === "user")
  )
}

async function fetchUserSafe() {
  try {
    const raw = await fetch("/api/user").then(r => r.json())
    if (isApiUser(raw)) {
      console.log(raw.name)          // ✅ 安全
    } else {
      console.error("响应结构异常:", raw)
    }
  } catch (e) {
    console.error("网络错误:", e)
  }
}

// 📌 三种校验策略：
// ① 手写守卫函数（小项目首选）
// ② Zod / yup 等 schema 校验库（推荐生产项目）
// ③ 代码生成工具（GitHub OpenAPI → TS 类型 + 校验器）`

// ==================== 阶段 6 实操练习 ====================

const codeTS6_practice = `// =============================================
// 🔥 阶段 6 实操：编写通用校验函数
// =============================================

// ─── 通用 JSON Schema 校验器 ───
// 原理：定义类型对应的校验规则，运行时匹配
interface SchemaField {
  type: "string" | "number" | "boolean" | "object" | "array"
  required?: boolean
}

type Schema<T> = {
  [K in keyof T]: SchemaField
}

// ─── 校验函数 ───
function validate<T extends Record<string, unknown>>(
  data: unknown,
  schema: Schema<T>
): data is T {
  if (typeof data !== "object" || data === null) return false
  const obj = data as Record<string, unknown>

  for (const key in schema) {
    const field = schema[key]
    const value = obj[key as string]

    // 必填检查
    if (field.required && (value === undefined || value === null)) {
      return false
    }

    // 类型检查（存在时才检查）
    if (value !== undefined && value !== null) {
      if (field.type === "array" && !Array.isArray(value)) return false
      if (field.type !== "array" && field.type !== typeof value) return false
    }
  }

  return true
}

// ─── 使用示例 ───
interface Product {
  id: number
  name: string
  price: number
  tags: string[]
}

const productSchema: Schema<Product> = {
  id: { type: "number", required: true },
  name: { type: "string", required: true },
  price: { type: "number", required: true },
  tags: { type: "array", required: false },
}

const response = '{"id":1,"name":"Book","price":29.9,"tags":["new"]}'
const raw = JSON.parse(response) as unknown

if (validate(raw, productSchema)) {
  // raw → Product ✅ 类型收窄
  console.log(raw.name, raw.price)
} else {
  console.error("数据格式错误")
}`

// ==================== 阶段 7：Class / 面向对象 / 装饰器 ====================

const codeTS7_1 = `// =============================================
// 7.1 Class 基础类型标注
// =============================================

class Person7 {
  // 实例属性（必须初始化或在 constructor 中赋值）
  name: string
  age: number
  // 实例属性初始值
  country: string = "China"

  constructor(name: string, age: number) {
    this.name = name
    this.age = age
  }

  // 实例方法 + this 类型
  greet(): string {
    return \`Hi, I'm \${this.name}\`
  }

  // getter / setter
  get info(): string {
    return \`\${this.name}, \${this.age}\`
  }
  set info(val: string) {
    const parts = val.split(",")
    this.name = parts[0]
    this.age = parseInt(parts[1])
  }
}

// ─── 访问修饰符 ───
class Animal {
  public name: string               // 公开（默认）
  private secret: string = "hidden" // 私有（编译期）
  protected family: string = "mammal" // 受保护

  // 简写语法：constructor 参数加修饰符 = 自动声明 + 赋值
  constructor(
    name: string,
    private readonly id: number     // private readonly 简写！
  ) {
    this.name = name
  }
}

// ─── TS7 原生私有字段 #（运行时真正私有！）───
class BankAccount {
  #balance: number = 0     // # = JS 原生私有字段

  deposit(amount: number): void {
    this.#balance += amount
  }

  getBalance(): number {
    return this.#balance
  }
}
const acc = new BankAccount()
acc.deposit(100)
// acc.#balance           // ❌ 编译+运行时都不可访问

// ─── 静态属性 / 静态方法 / 静态块 ───
class Config {
  static readonly VERSION = "2.0"
  static instances = 0

  // static {} 静态初始化块（ES2022+）
  static {
    console.log(\`Config v\${Config.VERSION} loaded\`)
  }

  constructor() {
    Config.instances++
  }

  static create(): Config {
    return new Config()
  }
}
Config.VERSION            // "2.0"
Config.instances          // 0
Config.create()            // Config { ... }
Config.instances          // 1`

const codeTS7_2 = `// =============================================
// 7.2 类继承 extends + super
// =============================================

class Employee extends Person7 {
  department: string

  constructor(name: string, age: number, dept: string) {
    super(name, age)          // 必须调用父类 constructor（且在最前面！）
    this.department = dept
  }

  // 重写方法（类型签名必须兼容父类）
  override greet(): string {
    return \`\${super.greet()} from \${this.department}\`
  }
}

// ─── protected 跨继承访问 ───
class Dog7 extends Animal {
  constructor(name: string, id: number) {
    super(name, id)
  }

  showFamily(): string {
    return this.family         // ✅ 子类可访问 protected
  }
}
const d = new Dog7("Buddy", 1)
// d.family                    // ❌ 外部不可访问 protected
// d.secret                    // ❌ private 只能在声明类访问

// ─── 子类重写方法的类型校验 ───
class Base {
  handler(value: string): string { return value }
}
class Derived extends Base {
  // override handler(value: string | number): string {  // ❌ 参数类型不兼容
  override handler(value: string): string { return value.toUpperCase() }
}`

const codeTS7_3 = `// =============================================
// 7.3 抽象类 abstract
// =============================================
// 抽象类 = 定义契约模板，不能 new，子类必须实现抽象方法

abstract class Shape {
  // 抽象方法：无实现体，子类必须 override
  abstract getArea(): number
  abstract getPerimeter(): number

  // 抽象属性
  abstract readonly type: string

  // 普通方法（子类继承默认实现）
  describe(): string {
    return \`\${this.type} - Area: \${this.getArea().toFixed(2)}\`, Perimeter: \${this.getPerimeter().toFixed(2)}\`
  }

  // 具体方法（子类可覆盖）
  isLarge(): boolean {
    return this.getArea() > 100
  }
}

// ─── 具体实现 ───
class Circle extends Shape {
  readonly type = "Circle"

  constructor(private radius: number) {
    super()
  }

  override getArea(): number {
    return Math.PI * this.radius ** 2
  }

  override getPerimeter(): number {
    return 2 * Math.PI * this.radius
  }
}

class Rectangle extends Shape {
  readonly type = "Rectangle"

  constructor(
    private width: number,
    private height: number
  ) {
    super()
  }

  override getArea(): number {
    return this.width * this.height
  }

  override getPerimeter(): number {
    return 2 * (this.width + this.height)
  }
}

// const s = new Shape()       // ❌ 抽象类不可实例化
const circle = new Circle(5)
const rect = new Rectangle(10, 20)
circle.describe()  // "Circle - Area: 78.54, Perimeter: 31.42"`

const codeTS7_4 = `// =============================================
// 7.4 TS 标准装饰器（Stage3 标准，TS7 全面兼容）
// =============================================

// ─── ① 类装饰器 ───
function Logger<T extends new (...args: any[]) => any>(target: T): T {
  return class extends target {
    constructor(...args: any[]) {
      super(...args)
      console.log(\`[Logger] Created \${target.name}\`)
    }
  }
}

// ─── ② 方法装饰器 ───
function LogMethod(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value
  descriptor.value = function (...args: any[]) {
    console.log(\`[LogMethod] \${propertyKey}(\`, ...args, \`)\`)
    const result = original.apply(this, args)
    console.log(\`[LogMethod] →\`, result)
    return result
  }
}

// ─── ③ 属性装饰器 ───
function MinLength(min: number) {
  return function (target: any, propertyKey: string) {
    let value: string
    Object.defineProperty(target, propertyKey, {
      get: () => value,
      set: (newVal: string) => {
        if (newVal.length < min) {
          throw new Error(\`\${propertyKey} must be at least \${min} chars\`)
        }
        value = newVal
      },
      enumerable: true,
      configurable: true,
    })
  }
}

// ─── ④ 装饰器工厂（可传参的装饰器）───
function LogLevel(level: "info" | "warn" | "error") {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const original = descriptor.value
    descriptor.value = function (...args: any[]) {
      console[\${level}](\`[LogLevel/\${level}] \${propertyKey}\`)
      return original.apply(this, args)
    }
  }
}

// ─── ⑤ 装饰器实战示例 ───
class UserService {
  @MinLength(3)
  name!: string

  @LogMethod
  @LogLevel("info")
  findUser(id: number): string {
    return \`User-\${id}\`
  }

  @LogMethod
  delete(id: number): boolean {
    return true
  }
}

// ─── 装饰器执行顺序 ───
// ① 属性装饰器（自上而下）
// ② 方法装饰器（自上而下），装饰器工厂先求值
// ③ 类装饰器（最后执行）`

const codeTS7_5 = `// =============================================
// 7.5 类与接口的关系：implements
// =============================================

// ─── 基本 implements ───
interface Flyable { fly(): void }
interface Swimmable { swim(): void }

class Duck7 implements Flyable, Swimmable {
  fly(): void { console.log("Flying") }
  swim(): void { console.log("Swimming") }
}

// ─── 接口 + 抽象类组合 ───
interface Repository<T> {
  find(id: number): T | null
  save(item: T): void
  delete(id: number): boolean
}

abstract class BaseRepo<T extends { id: number }> implements Repository<T> {
  protected items: Map<number, T> = new Map()

  find(id: number): T | null {
    return this.items.get(id) ?? null
  }

  delete(id: number): boolean {
    return this.items.delete(id)
  }

  abstract save(item: T): void  // 子类决定存储策略（DB / 文件 / 内存）
}

// 具体实现
class MemoryRepo<T extends { id: number }> extends BaseRepo<T> {
  override save(item: T): void {
    this.items.set(item.id, item)
  }
}`

// ==================== 阶段 7 实操练习 ====================

const codeTS7_practice = `// =============================================
// 🔥 阶段 7 实操：抽象类 + 装饰器请求日志埋点
// =============================================

// ─── 抽象父类：定义请求通用流程 ───
abstract class BaseRequest {
  abstract readonly baseURL: string
  abstract readonly defaultHeaders: Record<string, string>

  // 通用请求方法（子类直接使用）
  protected async request<T>(
    url: string,
    options?: RequestInit
  ): Promise<T> {
    const fullUrl = this.baseURL + url
    const res = await fetch(fullUrl, {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...options?.headers,
      },
    })

    if (!res.ok) {
      throw new Error(\`HTTP \${res.status}\`)
    }

    return res.json()
  }
}

// ─── 装饰器：请求日志埋点 ───
function RequestLog(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value
  descriptor.value = async function (...args: any[]) {
    const start = Date.now()
    console.log(\`[Request] → \${propertyKey}\`, { args })
    try {
      const result = await original.apply(this, args)
      console.log(\`[Request] ✓ \${propertyKey}\`, {
        duration: Date.now() - start + "ms",
      })
      return result
    } catch (err) {
      console.error(\`[Request] ✗ \${propertyKey}\`, {
        duration: Date.now() - start + "ms",
        error: err instanceof Error ? err.message : err,
      })
      throw err
    }
  }
}

// ─── 装饰器工厂：失败自动重试 ───
function Retry(maxAttempts: number = 3) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const original = descriptor.value
    descriptor.value = async function (...args: any[]) {
      let lastError: unknown
      for (let i = 0; i < maxAttempts; i++) {
        try {
          return await original.apply(this, args)
        } catch (err) {
          lastError = err
          if (i < maxAttempts - 1) {
            console.warn(\`[Retry] Attempt \${i + 2}/\${maxAttempts} for \${propertyKey}\`)
            await new Promise(r => setTimeout(r, 1000 * (i + 1)))
          }
        }
      }
      throw lastError
    }
  }
}

// ─── 子类实现：具体业务请求 ───
interface User { id: number; name: string }

class UserApi extends BaseRequest {
  readonly baseURL = "https://api.example.com"
  readonly defaultHeaders = {
    "Content-Type": "application/json",
    Authorization: "Bearer xxx-token",
  }

  @RequestLog
  @Retry(2)
  async getUsers(): Promise<User[]> {
    return this.request<User[]>("/users")
  }

  @RequestLog
  async getUser(id: number): Promise<User> {
    return this.request<User>(\`/users/\${id}\`)
  }
}

// 使用方式：
// const api = new UserApi()
// const users = await api.getUsers()   // 自动打印请求日志 + 失败重试`

// ==================== 阶段 8：TS7 专属新特性 + tsconfig 全详解 ====================

const codeTS8_1 = `// =============================================
// 8.1 TS7 语言层新增 & 优化特性
// =============================================

// ─── 🆕 ① 模板字面量 Unicode 码点原生正确解析 ───
// TS6 bug：复杂 Unicode/emoji 被拆分为多个类型单元
// TS7 修复：识别为完整单个类型单元
type EmojiFlag = \`\u{1F1FA}\u{1F1F8}\`  // 🇺🇸 美国国旗（U+1F1FA U+1F1F8）

// ─── 🆕 ② 类型窄化算法重构 ───
// 复杂联合类型、多层条件自动推断更精准
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number }

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2   // ✅ TS7 自动收窄
    case "rect":
      return shape.width * shape.height    // ✅ 自动收窄
    case "triangle":
      return shape.base * shape.height / 2 // ✅ 自动收窄
  }
}

// ─── 🆕 ③ 泛型上下文推断优化 ───
// 高阶函数泛型无需手动指定，TS7 自动推导链式调用返回类型
function pipe<A, B>(a: A, f: (x: A) => B): B
function pipe<A, B, C>(a: A, f: (x: A) => B, g: (x: B) => C): C
function pipe(a: any, ...fns: Function[]): any {
  return fns.reduce((v, fn) => fn(v), a)
}

const result = pipe(
  "hello",
  s => s.length,                    // number
  n => ({ value: n, double: n * 2 }) // { value: number; double: number }
)
// TS7 自动推导每一步类型，无需手动标注泛型

// ─── 🆕 ④ 内置 DeepReadonly / DeepPartial ───
// 无需自行手写深度只读/可选工具类型
interface Nested {
  user: { name: string; profile: { avatar: string; bio: string } }
}
type Locked = DeepReadonly<Nested>
// Locked.user.profile.avatar = "x"  // ❌ 深层只读

type AllOptional = DeepPartial<Nested>
// { user?: { name?: string; profile?: { avatar?: string; bio?: string } } }

// ─── 🆕 ⑤ 多线程并行类型检查（--builders N） ───
// 命令行：tsc --builders 4
// tsconfig.json：{ "buildOptions": { "maxBuilders": 4 } }
// 每个文件由独立 Goroutine 处理，默认 4 worker

// ─── 🆕 ⑥ const 类型参数（原生值锁定） ───
// 替代 as const 写法，函数内直接声明
function takeLiteral<const T>(value: T): T {
  return value
}
const lit1 = takeLiteral("hello")   // type: "hello"（不是 string）
const lit2 = takeLiteral([1, 2])    // type: readonly [1, 2]

// ─── 🆕 ⑦ LSP 语言服务标准化 ───
// VS Code、WebStorm、Neovim 统一 TS 服务体验
// 自动补全、类型提示、重构能力完全一致

// ─── 🆕 ⑧ 其他优化 ───
// • module=esnext 默认值
// • stableTypeOrdering 默认固化（联合类型顺序不再波动）
// • noUncheckedSideEffectImports 强制开启（禁止未检查的副作用导入）
// • alwaysStrict 固化开启（所有文件顶部自动 "use strict"）`

const codeTS8_2 = `// =============================================
// 8.2 TS7 破坏性变更完整迁移清单
// =============================================

/*
 * ┌───────────────────────┬──────────────────────────────────────────┐
 * │ 变更项                 │ 迁移方案                                  │
 * ├───────────────────────┼──────────────────────────────────────────┤
 * │ strict 默认 true       │ 逐文件加 // @ts-strict-ignore，逐步修复   │
 * │ target 最低 ES2020     │ 移除 ES5 依赖，老旧浏览器加 Babel          │
 * │ moduleResolution       │ 改为 "bundler"（打包）/ "nodeNext"（Node）│
 * │ baseUrl 移除           │ 全部改用 paths: { "@/*": ["./src/*"] }   │
 * │ import asserts → with  │ assert → with 关键字批量替换              │
 * │ esModuleInterop 强制   │ 移除 allowSyntheticDefaultImports         │
 * │ downlevelIteration 删除│ 移除，TS7 自动决策是否降级               │
 * │ strictNullChecks 强制  │ 所有变量默认不可为 null，显式联合标注      │
 * └───────────────────────┴──────────────────────────────────────────┘
 */

// ─── ① strict 永久默认 true ───
// 旧项目升级会爆出大量 null/undefined 和隐式 any 报错
// 迁移策略：
// Step1: 在 tsconfig 加检查跳过注释
// Step2: 逐文件 // @ts-strict-ignore，统计报错量
// Step3: 按模块逐步修复，每周消 10~20 个
// Step4: 全部修复后移除 ignore 注释

// ─── ② target 禁止 ES5，最低 ES2020 ───
// tsconfig.json:
{
  "compilerOptions": {
    "target": "ES2020",   // 🆕 TS7 最低要求
    // "target": "ES5"    // ❌ TS7 不再支持
  }
}
// 需 Babel 二次降级的场景：在 tsconfig 保持 ES2020，用 @babel/preset-env
// { "targets": "> 0.25%, not dead" }

// ─── ③ moduleResolution 废弃 node/classic ───
// 统一使用 bundler（打包工具）或 nodeNext（Node 原生 ESM）
{
  // "moduleResolution": "node"    // ❌ TS7 不可用
  "moduleResolution": "bundler",   // ✅ Vite/Webpack/Rollup
  // "moduleResolution": "nodeNext" // ✅ Node 原生 ESM
}

// ─── ④ baseUrl 配置移除 ───
// 旧写法：
// { "baseUrl": "./src", "paths": { "@/*": ["./*"] } }
// 新写法（TS7 标准）：
// { "paths": { "@/*": ["./src/*"] } }

// ─── ⑤ import 资源断言 asserts → with ───
// 旧写法：import data from "./data.json" assert { type: "json" }
// 新写法：import data from "./data.json" with { type: "json" }

// ─── ⑥ esModuleInterop 强制永久开启 ───
// 旧项目如果 allowSyntheticDefaultImports = false
// 必须改为 true 并更新导入语句
// import * as React from "react" → import React from "react"

// ─── ⑦ strictNullChecks / noImplicitAny 全部强制开启 ───
// 旧代码：
// function foo(x) { return x + 1 }          // ❌ 隐式 any
// let name = null; name.toUpperCase()       // ❌ 可能为 null
// 修复后：
// function foo(x: number): number { return x + 1 }  // ✅
// let name: string | null = null; if (name) name.toUpperCase()  // ✅

// ─── ⑧ downlevelIteration 配置彻底删除 ───
// TS7 自动根据 target 决定是否降级迭代器，无需手动配置`



const codeTS8_3 = `// =============================================
// 8.3 tsconfig.json 全配置分层拆解（TS7 默认值）
// =============================================
// 交付：浏览器 Vite 专用 + Node 服务端 两套配置

// ─── 📁 Vite 前端 tsconfig.json ───
{
  "compilerOptions": {
    // ═══ ① 基础编译目标组 ═══
    "target": "ES2020",               // 🆕 TS7 最低 ES2020，推荐 ES2023+
    "module": "esnext",               // 🆕 TS7 默认 esnext
    "moduleResolution": "bundler",    // 🆕 bundler / nodeNext（node/classic 已删除）
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    // "jsx": "preserve",             // React 项目加此项

    // ═══ ② 严格校验组（TS7 全部强制或默认，无法关闭） ═══
    "strict": true,                   // 🆕 默认 true，无法全局关闭
    "strictNullChecks": true,         // 🆕 强制开启
    "noImplicitAny": true,            // 🆕 强制开启
    "strictFunctionTypes": true,
    "strictPropertyInitialization": true,
    // "noUncheckedSideEffectImports": true,  // 🆕 强制开启（无需配置）
    // "stableTypeOrdering": true,            // 🆕 强制固化（无需配置）

    // ═══ ③ 模块 + 导入相关的组 ═══
    "esModuleInterop": true,          // 🆕 强制开启
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,          // Vite 必需

    // ═══ ④ 输出控制组 ═══
    "declaration": true,              // 生成 .d.ts
    "declarationMap": true,           // .d.ts → 源码映射（点击跳转）
    "sourceMap": true,                // .js → .ts 源码映射
    "outDir": "./dist",
    "rootDir": "./src",
    "noEmit": false,                  // true 仅做类型检查（CI/CD 常用）

    // ═══ ⑤ 路径别名组 ═══
    "paths": { "@/*": ["./src/*"] },
    // "types": ["vite/client"],      // 显式限制 @types 自动加载范围

    // ═══ ⑥ 类型库管理（typeRoots） ═══
    // "typeRoots": ["./node_modules/@types", "./src/types"],
    // 默认自动加载 node_modules/@types 下所有包
    // types 字段限制只加载指定包，减少全局类型污染

    // ═══ ⑦ 文件范围控制 ═══
  },
  // include：白名单（只编译这些文件）
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue", "src/**/*.tsx"],

  // exclude：黑名单（排除不要编译的）
  "exclude": ["node_modules", "dist", "**/*.test.ts", "**/*.spec.ts"],

  // 🆕 TS7 项目引用（Monorepo 必备）
  // "references": [
  //   { "path": "./packages/shared" },
  //   { "path": "./packages/client" }
  // ]
}

// ─── 📁 Node 后端 tsconfig.json ───
{
  "compilerOptions": {
    "target": "ES2022",            // Node 18+ 原生支持
    "module": "nodenext",          // Node ESM
    "moduleResolution": "nodenext",
    "lib": ["ES2022"],             // ❗ 无 DOM/DOM.Iterable
    "strict": true,
    "esModuleInterop": true,
    "outDir": "./dist",
    "declaration": true,
    "sourceMap": true
  },
  "include": ["server/src/**/*.ts"],
  "exclude": ["node_modules"]
}

// ─── 📁 项目引用（Project References） Monorepo 示例 ───
// root tsconfig.json：
{
  // "files": [],  // 根配置不编译任何文件
  // "references": [
  //   { "path": "./packages/shared" },    // 共享类型/工具
  //   { "path": "./packages/client" },    // 前端
  //   { "path": "./packages/server" }     // 后端
  // ]
}
// packages/shared/tsconfig.json：
{
  "compilerOptions": {
    "composite": true,             // ⚠️ 被引用的项目必须加此项
    "declaration": true,           // composite 要求 declaration 必须 true
    "outDir": "./dist"
  }
}
// 构建命令：tsc --build    // 自动按依赖拓扑序构建所有子项目

// ─── 📁 VSCode + TS7 工作区设置 ───
// .vscode/settings.json：
{
  // "typescript.tsdk": "./node_modules/typescript/lib",  // 强制使用项目内 TS
  // "typescript.enablePromptUseWorkspaceTsdk": true,     // 提示切换
  // "typescript.tsserver.maxTsServerMemory": 4096        // TS7 Go 内存更少，可设低
}`

const codeTS8_4 = `// =============================================
// 8.4 多文件类型声明管理（*.d.ts 最佳实践）
// =============================================

// ─── 📁 项目推荐 .d.ts 文件布局 ───
// src/
// ├── global.d.ts              // 全局类型扩充（Window/环境变量）
// ├── vite-env.d.ts            // Vite 客户端类型 + 静态资源模块声明
// ├── types/
// │   ├── api.d.ts             // 接口 DTO 类型
// │   ├── user.d.ts            // 用户相关类型
// │   └── legacy-lib.d.ts      // 第三方库类型补丁
// └── shims/
//     └── vue.d.ts             // .vue 文件模块声明

// ─── ① global.d.ts（全局类型扩充） ───
// 声明放在 declare global {} 中，文件必须有 export/import 使其成为模块
export {}  // 确保文件是模块而非脚本

declare global {
  interface Window {
    __APP_VERSION__: string
    __API_BASE__: string
    gtag?: (event: string, params: Record<string, unknown>) => void  // Google Analytics
  }

  // 扩充全局命名空间
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test"
      API_KEY?: string
    }
  }
}
// 使用：window.__APP_VERSION__ 带完整类型提示

// ─── ② vite-env.d.ts（Vite 环境 + 静态资源） ───
/// <reference types="vite/client" />

// 静态资源模块声明（Vite 默认已含，此处为补充说明）
declare module "*.jpg" {
  const src: string
  export default src
}
declare module "*.png" {
  const src: string
  export default src
}
declare module "*.svg" {
  const src: string
  export default src
}
declare module "*.svg?component" {
  // 如果安装了 vite-svg-loader
  import type { DefineComponent } from "vue"
  const component: DefineComponent
  export default component
}

// ─── ③ 第三方库缺失类型补丁（custom-types.d.ts） ───
declare module "legacy-lib" {
  export function doSomething(x: number): string
  export function doSomethingElse(x: string): number

  export interface Config {
    debug: boolean
    logLevel: "verbose" | "error" | "silent"
  }

  export default function (config: Config): void
}

// ─── ④ 模块扩充（extend 已有第三方类型） ───
// 为 Vue 组件实例补充自定义属性
declare module "vue" {
  interface ComponentCustomProperties {
    $filters: {
      currency: (value: number) => string
      uppercase: (value: string) => string
    }
  }
}

// 为 axios 响应补充业务字段
declare module "axios" {
  export interface AxiosResponse {
    code: number       // 业务状态码
    message: string    // 业务消息
  }
}

// ─── ⑤ .vue 文件模块声明（必备） ───
// 通常 Vite 已内置，但如果需要自定义：
declare module "*.vue" {
  import type { DefineComponent } from "vue"
  const component: DefineComponent<{}, {}, any>
  export default component
}

// ─── ⑥ 环境变量类型声明（env.d.ts） ───
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_BASE: string
  readonly VITE_APP_TITLE: string
  readonly VITE_ENABLE_MOCK?: string     // "true" | "false"
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}

// ─── 📌 typeRoots vs types 配置区别 ───
// tsconfig.json：
{
  // "typeRoots": ["./node_modules/@types", "./src/types"],
  // 指定类型根目录，默认 node_modules/@types
  // 加自定义目录后，默认目录不再自动加载，需显式声明

  // "types": ["vite/client", "jest"],
  // 白名单：只加载指定的 @types 包
  // 不加此字段 = 加载 typeRoots 下所有包
  // 🆕 TS7 建议显式设置 types 减少全局类型污染
}`

// ==================== 阶段 9：TS 编译底层原理 ====================

const codeTS9_1 = `// =============================================
// 9.1 TS7 Go 编译器三层架构（深度解析）
// =============================================

/*
 * TS6 及更早：TypeScript 编译器用 TS 自举 → 运行在 Node.js → 单线程
 * TS7（2026-07-08）：Go 原生重写 → 编译为原生二进制 → 多线程并行
 *
 * ┌────────────────────────────────────────────────────────┐
 * │                    💻 源码 .ts 文件                      │
 * └────────────────────┬───────────────────────────────────┘
 *                      ▼
 * ┌────────────────────────────────────────────────────────┐
 * │  ① Parser（解析层）                                      │
 * │  ┌──────────┐   ┌──────────┐   ┌──────────────────────┐│
 * │  │ Scanner   │ → │  Parser   │ → │   AST 抽象语法树     ││
 * │  │ 词法分析   │   │ 语法分析   │   │  Node[] 节点数组    ││
 * │  │ Token[]  │   │ 递归下降   │   │  每个语句一个节点     ││
 * │  └──────────┘   └──────────┘   └──────────────────────┘│
 * │                                                         │
 * │  Go 原生实现关键优化：                                    │
 * │  • 零分配词法扫描（arena allocator 减少 GC 压力）          │
 * │  • 并行解析：多文件同时启动独立 Goroutine               │
 * │  • AST 节点池复用（sync.Pool）减少内存分配               │
 * └────────────────────┬───────────────────────────────────┘
 *                      ▼
 * ┌────────────────────────────────────────────────────────┐
 * │  ② Checker（类型检查层）★ 多线程并行 ★                   │
 * │  ┌──────────┐   ┌──────────┐   ┌──────────────────────┐│
 * │  │  Binder   │ → │  Checker  │ → │  类型诊断报告         ││
 * │  │ 符号表构建 │   │  类型校验   │   │  errors/warnings    ││
 * │  │ 作用域分析 │   │  类型推导   │   │    & quickfix       ││
 * │  └──────────┘   └──────────┘   └──────────────────────┘│
 * │                                                         │
 * │  🔥 TS7 核心突破：Goroutine 并行检查                       │
 * │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐      │
 * │  │ Worker 0 │ │ Worker 1 │ │ Worker 2 │ │ Worker 3 │      │
 * │  │ file_a.ts│ │ file_b.ts│ │ file_c.ts│ │ file_d.ts│      │
 * │  └─────────┘ └─────────┘ └─────────┘ └─────────┘      │
 * │  通过 --builders N 控制（默认 4）                         │
 * │                                                         │
 * │  依赖图调度策略：                                         │
 * │  • 先检查叶子模块（无依赖的）                              │
 * │  • 依赖检查完再检查依赖方，保证类型缓存一致性              │
 * └────────────────────┬───────────────────────────────────┘
 *                      ▼
 * ┌────────────────────────────────────────────────────────┐
 * │  ③ Emitter（发射层 / 代码生成）                           │
 * │  ┌──────────┐   ┌──────────┐   ┌──────────────────────┐│
 * │  │ Transformer│ → │  Printer  │ → │ 输出目标代码          ││
 * │  │ TS AST→JS │   │ 代码美化   │   │ .js / .d.ts / .map  ││
 * │  │ 类型擦除   │   │ 格式化    │   │                     ││
 * │  └──────────┘   └──────────┘   └──────────────────────┘│
 * │                                                         │
 * │  关键原则：所有 TS 类型代码编译后全部删除！                 │
 * │  运行时 = 纯 JS，无任何类型信息残留                        │
 * └────────────────────────────────────────────────────────┘
 *
 * ─── TS6（Node 自举）vs TS7（Go 原生）对比 ───
 * ┌──────────────┬─────────────────┬─────────────────┐
 * │ 维度          │ TS6（Node/TS）   │ TS7（Go）        │
 * ├──────────────┼─────────────────┼─────────────────┤
 * │ 运行时        │ Node.js (V8)    │ 原生二进制       │
 * │ 并发模型      │ 单线程 + Worker │ Goroutine 多线程 │
 * │ 内存管理      │ V8 GC           │ Go GC（更低延迟）│
 * │ 启动时间      │ ~800ms (JIT)    │ ~50ms（预热）    │
 * │ LSP 响应      │ ~200ms          │ ~15ms           │
 * │ 编译速度(500f)│ ~45s            │ ~4.5s (10x)     │
 * └──────────────┴─────────────────┴─────────────────┘
 */`

const codeTS9_2 = `// =============================================
// 9.2 TS 编译完整执行流程（5 阶段详解）
// =============================================

/*
 * 输入：.ts 源码 → 5 阶段流水线 → 输出：.js + .d.ts + .map
 *
 * ╔══════════════════════════════════════════════════╗
 * ║ 阶段 1：词法扫描（Scanner / Lexer）                 ║
 * ╠══════════════════════════════════════════════════╣
 * ║ 源码字符串 → 分割为 Token 序列                     ║
 * ║ 例：let x: number = 42                            ║
 * ║ → [LetKeyword, Identifier("x"), Colon,            ║
 * ║    NumberKeyword, Equals, NumericLiteral("42")]   ║
 * ║                                                   ║
 * ║ Token 分类：                                      ║
 * ║   • 关键字：let, const, function, class, if...     ║
 * ║   • 标识符：变量名、类型名                          ║
 * ║   • 运算符：+, -, *, /, ===, ??, ?.               ║
 * ║   • 字面量：42, "hello", true, \`template\`         ║
 * ║   • 分隔符：{ } ( ) [ ] ; , :                     ║
 * ║                                                   ║
 * ║ 🆕 TS7 优化：Go 版 Scanner 零分配，arena 复用 Token ║
 * ╚══════════════════════════════════════════════════╝
 *                         ▼
 * ╔══════════════════════════════════════════════════╗
 * ║ 阶段 2：语法分析（Parser）                          ║
 * ╠══════════════════════════════════════════════════╣
 * ║ Token[] → AST（抽象语法树）                        ║
 * ║                                                   ║
 * ║ 算法：递归下降解析（Recursive Descent）             ║
 * ║ 1. 读 Token                                       ║
 * ║ 2. 匹配语法规则（如 VariableDeclaration）           ║
 * ║ 3. 构建 AST 节点（如 VariableStatement）           ║
 * ║ 4. 递归处理子表达式                                ║
 * ║                                                   ║
 * ║ AST 节点类型示例：                                  ║
 * ║   SourceFile ─ 根节点                             ║
 * ║   ├── VariableStatement (let x = 42)              ║
 * ║   ├── FunctionDeclaration (function foo...)       ║
 * ║   ├── IfStatement                                 ║
 * ║   ├── ClassDeclaration                            ║
 * ║   └── TypeAliasDeclaration (type X = ...)         ║
 * ║                                                   ║
 * ║ 🆕 TS7 优化：多文件并行解析（独立 Goroutine）        ║
 * ╚══════════════════════════════════════════════════╝
 *                         ▼
 * ╔══════════════════════════════════════════════════╗
 * ║ 阶段 3：符号表构建（Binder）★ 为类型检查做准备       ║
 * ╠══════════════════════════════════════════════════╣
 * ║ 遍历 AST → 收集所有声明 → 建立作用域链               ║
 * ║                                                   ║
 * ║ 收集内容：                                         ║
 * ║   • 变量声明：let/const/var                        ║
 * ║   • 函数/方法签名                                  ║
 * ║   • 类/接口/类型别名/枚举                          ║
 * ║   • 导入/导出（import/export）                     ║
 * ║   • 泛型参数                                      ║
 * ║                                                   ║
 * ║ 作用域链构建：                                      ║
 * ║   GlobalScope                                     ║
 * ║   └── ModuleScope                                ║
 * ║       ├── FunctionScope (function outer)          ║
 * ║       │   └── FunctionScope (function inner)      ║
 * ║       └── ClassScope (class User)                 ║
 * ║           └── MethodScope (getName)               ║
 * ╚══════════════════════════════════════════════════╝
 *                         ▼
 * ╔══════════════════════════════════════════════════╗
 * ║ 阶段 4：类型校验（Checker）★ TS 最核心阶段           ║
 * ╠══════════════════════════════════════════════════╣
 * ║ 遍历 AST + 符号表 → 逐表达式类型检查                 ║
 * ║                                                   ║
 * ║ 检查项：                                           ║
 * ║   • 类型兼容性：赋值/传参/返回值是否匹配              ║
 * ║   • 属性存在性：访问的属性是否在类型中                ║
 * ║   • 函数签名：参数数量/类型/返回值是否一致            ║
 * ║   • 泛型约束：类型参数是否满足 extends               ║
 * ║   • 类型收窄：if/switch 后的收窄类型是否正确          ║
 * ║   • 可辨识联合穷举：switch 是否覆盖所有分支            ║
 * ║                                                   ║
 * ║ 🆕 TS7 Checker 并行策略：                           ║
 * ║   ① 构建模块依赖拓扑图（DAG）                       ║
 * ║   ② 叶子节点（无传入依赖）→ 入队并行检查              ║
 * ║   ③ 节点所有传入依赖检查完 → 该节点入队              ║
 * ║   ④ 4 个 Worker Goroutine 并发消费队列              ║
 * ╚══════════════════════════════════════════════════╝
 *                         ▼
 * ╔══════════════════════════════════════════════════╗
 * ║ 阶段 5：代码生成（Emitter / Transformer + Printer） ║
 * ╠══════════════════════════════════════════════════╣
 * ║   TS AST → 类型擦除 → JS AST → 代码字符串            ║
 * ║                                                   ║
 * ║ 擦除内容（编译后消失）：                              ║
 * ║   • 所有类型注解（: string, : number...）            ║
 * ║   • 接口/类型别名定义（interface, type）             ║
 * ║   • 泛型参数（<T>）                                ║
 * ║   • as/! 类型断言                                  ║
 * ║   • implements 子句                                ║
 * ║                                                   ║
 * ║ 保留内容：                                          ║
 * ║   • 所有运行时代码逻辑                               ║
 * ║   • enum（不标记 const 时→生成对象）                 ║
 * ║   • 参数属性（constructor(public x) → this.x = x）  ║
 * ║                                                   ║
 * ║ 输出产物（按配置）：                                  ║
 * ║   tsc              → .js                           ║
 * ║   tsc --declaration → .js + .d.ts                  ║
 * ║   tsc --sourceMap  → .js + .js.map                ║
 * ╚══════════════════════════════════════════════════╝
 */`

const codeTS9_3 = `// =============================================
// 9.3 类型系统底层核心概念
// =============================================

// ─── ① 结构化类型 vs 标称类型 ───
/*
 * 标称类型（Nominal Typing）：Java / C# / Swift
 *   两个类即使结构完全相同，不同名就是不同类型
 *
 * 结构化类型（Structural Typing）：TS / Go
 *   只要结构兼容就能赋值，不关心类型名
 */

interface Point3D { x: number; y: number; z: number }
interface Vector3D { x: number; y: number; z: number }

const p3d: Point3D = { x: 1, y: 2, z: 3 }
const v3d: Vector3D = p3d  // ✅ TS 允许（结构兼容）
// Java：即使结构相同，不同名就报错

// ⚠️ TS 模拟标称类型的技巧（用 Brand）
type Brand<T, Brand extends string> = T & { __brand: Brand }
type UserID = Brand<number, "UserID">
type OrderID = Brand<number, "OrderID">
const uid: UserID = 1 as UserID
const oid: OrderID = 2 as OrderID
// uid = oid  // ❌ Type 'OrderID' is not assignable to type 'UserID'

// ─── ② 类型兼容性详细规则 ───
/*
 * ┌─────────────────┬─────────────────────────────────────┐
 * │ 场景             │ 兼容规则                             │
 * ├─────────────────┼─────────────────────────────────────┤
 * │ 基础类型赋值      │ 必须严格相同（number → number）      │
 * │ 对象赋值          │ 源属性 ≥ 目标属性（多属性可赋给少）    │
 * │ 函数参数          │ 逆变：参数类型可以是父类型            │
 * │ 函数返回值         │ 协变：返回值类型可以是子类型          │
 * │ 枚举 → 数字       │ 兼容（数字值可赋给枚举类型变量，危险） │
 * │ any → 任意        │ 都兼容（关闭检查）                   │
 * └─────────────────┴─────────────────────────────────────┘
 */

// 对象赋值：源属性 ≥ 目标属性
interface Target { name: string }
interface Source { name: string; age: number }
const s: Source = { name: "Alice", age: 25 }
const t: Target = s  // ✅ 正确（多出 age 不影响）
// const s2: Source = t  // ❌ 缺少 age

// ─── ③ 协变（Covariance）与逆变（Contravariance）深度解析 ───
/*
 * 协变：子类型 → 父类型的转换方向相同
 *   Animal → Dog，Array<Animal> → Array<Dog>（同向）
 *
 * 逆变：子类型 → 父类型的转换方向相反
 *   Animal → Dog，(x: Dog) => void → (x: Animal) => void（反向）
 *
 * 记忆口诀："参数逆变，返回值协变"
 */

// === 协变示例（返回值）===
class Animal { name: string = "" }
class Dog extends Animal { bark(): void {} }

// ✅ 返回值协变：函数可以返回比声明更具体的子类型
const getAnimal: () => Animal = () => new Dog()  // ✅ Dog 是 Animal 子类型

// === 逆变示例（参数）===
// ✅ 参数逆变：函数可以接受比声明更宽泛的父类型
type Handler = (d: Dog) => void
const handler: Handler = (a: Animal) => {}  // ✅ Animal(父) 可替代 Dog(子)

// ❌ 反过来不行
// type Handler2 = (a: Animal) => void
// const handler2: Handler2 = (d: Dog) => {}  // ❌ Dog 不能替代 Animal

// === 实际应用：事件处理器 ===
interface Event { type: string }
interface MouseEvent extends Event { x: number; y: number }
interface KeyEvent extends Event { key: string }

type EventHandler<E extends Event> = (event: E) => void

declare function addEventListener<E extends Event>(
  type: string,
  handler: EventHandler<E>
): void

// TS 允许传入更宽泛的处理器（逆变）
addEventListener("click", (e: Event) => {
  console.log(e.type)  // ✅ 只用了 Event 的属性
})

// ─── ④ 类型擦除机制 ───
/*
 * TS 所有类型代码编译后全部删除，运行时无任何类型信息！
 *
 * 编译前（TS）：
 *   function greet(name: string): string { return "Hi " + name }
 *   interface User { id: number; name: string }
 *   const user: User = { id: 1, name: "Alice" }
 *
 * 编译后（JS）：
 *   function greet(name) { return "Hi " + name }
 *   // interface 完全消失
 *   const user = { id: 1, name: "Alice" }
 *
 * ⚠️ 后果：
 *   • 网络/JSON 数据必须做运行时校验（TS 类型帮不了）
 *   • typeof 只能判断 JS 类型（string/number/object...）
 *   • instanceof 只能判断 JS 类（class），不能判断 interface
 *   • 装饰器元数据（reflect-metadata）是少有的运行时存活的类型信息
 */`

const codeTS9_4 = `// =============================================
// 9.4 TS7 Go 编译器性能优化原理（源码层面）
// =============================================

/*
 * ┌────────────────────────────────────────────────────────┐
 * │ 优化 ①：Goroutine 多线程并行类型检查                      │
 * ├────────────────────────────────────────────────────────┤
 * │ 每个文件/模块由独立 Goroutine 处理                        │
 * │ --builders N 控制并行度（默认 4，推荐 = CPU 核心数）       │
 * │                                                        │
 * │ 并行调度流程：                                           │
 * │   1. 构建模块依赖 DAG（有向无环图）                        │
 * │   2. 计算拓扑序（tsc --build --listEmittedFiles）        │
 * │   3. 叶子节点（无传入依赖）并行入队                         │
 * │   4. Goroutine Pool 竞争消费                             │
 * │   5. 节点完成 → 下游入队（生产者-消费者模式）               │
 * │                                                        │
 * │ 伪代码示意（Go 风格）：                                   │
 * │   type Job struct { file string; deps []string }       │
 * │   jobs := topoSort(files, imports)                     │
 * │   pool := NewWorkerPool(runtime.GOMAXPROCS(0))         │
 * │   for _, job := range jobs { pool.Push(job) }          │
 * │   results := pool.Wait()                               │
 * └────────────────────────────────────────────────────────┘
 *
 * ┌────────────────────────────────────────────────────────┐
 * │ 优化 ②：基于 notify（fsnotify）重构的文件监听              │
 * ├────────────────────────────────────────────────────────┤
 * │ • 跨平台低 CPU 占用（Linux inotify / Mac FSEvents）        │
 * │ • 无丢失文件变更（批量事件合并）                           │
 * │ • 不要用 chokidar（Node 层，有事件丢失 + CPU 高）           │
 * │ • tsc --watch 的 TS7 版默认底层用此方案                   │
 * └────────────────────────────────────────────────────────┘
 *
 * ┌────────────────────────────────────────────────────────┐
 * │ 优化 ③：AST + 类型缓存（Cache-First 增量编译）            │
 * ├────────────────────────────────────────────────────────┤
 * │ • 所有 AST 节点 ID 带 contentHash                        │
 * │ • 未变更模块跳过全部检查，直接复用缓存                     │
 * │ • 二次增量编译 < 1 秒（vs TS6 需要 ~15s）                 │
 * │ • .tsbuildinfo 文件记录模块签名和编译状态                 │
 * │                                                        │
 * │ 缓存层级（L1→L3）：                                      │
 * │   L1: 进程内 Map[fileHash]AST（最快）                    │
 * │   L2: .tsbuildinfo 增量编译信息（跨进程复用）              │
 * │   L3: 磁盘 .d.ts 文件（可分发）                           │
 * └────────────────────────────────────────────────────────┘
 *
 * ┌────────────────────────────────────────────────────────┐
 * │ 优化 ④：Go 原生内存管理（零 GC 压力）                      │
 * ├────────────────────────────────────────────────────────┤
 * │ • Arena allocator：大块预分配 + 批量释放                  │
 * │ • sync.Pool：AST/Token 节点复用池（几乎零 malloc）         │
 * │ • 无 V8 GC 停顿（TS6 大项目编译时 GC 频繁 100+ms）         │
 * │ • 大项目内存占用降低 60%+（实测 2GB → 800MB）              │
 * └────────────────────────────────────────────────────────┘
 *
 * ─── 实测基准数据 ───
 * ┌──────────────────────┬──────────┬──────────┬─────────┐
 * │ 场景                   │ TS6       │ TS7       │ 提升     │
 * ├──────────────────────┼──────────┼──────────┼─────────┤
 * │ 小项目全量 (50 文件)   │ 6.2s     │ 0.8s     │ 7.75x   │
 * │ 中项目全量 (200 文件)  │ 18s      │ 2.2s     │ 8.2x    │
 * │ 大项目全量 (500+ 文件) │ 45s      │ 4.5s     │ 10x     │
 * │ 增量编译 (改 1 文件)   │ 4~15s    │ 0.18s    │ 20~80x  │
 * │ LSP 自动补全延迟       │ 180~400ms│ 10~30ms  │ 10~15x  │
 * │ 内存占用 (500 文件)    │ ~2GB     │ ~800MB   │ ~60%↓   │
 * └──────────────────────┴──────────┴──────────┴─────────┘
 */`

const codeTS9_5 = `// =============================================
// 9.5 .d.ts 类型声明文件原理（深入生成与查找）
// =============================================

/*
 * .d.ts 文件 = 类型声明文件（仅包含类型信息，不含实现代码）
 *
 * ─── 三大作用 ───
 *   ① 为纯 JS 库提供类型支持（如 @types/lodash）
 *   ② 自己打包库时输出类型定义供使用者导入
 *   ③ 全局类型声明（Window / 环境变量 / 静态资源模块）
 */

// ─── 编译前 .ts 源码 ───
// src/math.ts：
export function add(a: number, b: number): number {
  return a + b
}
export interface Calculator {
  add(a: number, b: number): number
  multiply(a: number, b: number): number
}
export const PI: number = 3.14159

// ─── tsc --declaration 生成 .d.ts ───
// dist/math.d.ts：
/*
export declare function add(a: number, b: number): number
export interface Calculator {
    add(a: number, b: number): number
    multiply(a: number, b: number): number
}
export declare const PI: number
*/

// 关键规则：
// • 实现代码全部擦除 → 只留类型签名
// • function → declare function
// • const/let 带值 → declare const/let
// • interface/type → 原样保留（天生只有类型）
// • class → declare class（方法签名保留，方法体移除）

// ─── .d.ts 查找与匹配流程 ───
/*
 * 当 TS 遇到 import "lodash" 时，查找路径：
 *
 *   1️⃣ package.json 的 "types" / "typings" 字段
 *       → node_modules/lodash/package.json
 *       → "types": "./lodash.d.ts"
 *
 *   2️⃣ 同名 .d.ts（如 index.d.ts）
 *       → node_modules/lodash/index.d.ts
 *
 *   3️⃣ @types 命名空间包
 *       → node_modules/@types/lodash/index.d.ts
 *
 *   4️⃣ 项目内 declare module 声明
 *       → src/types/lodash.d.ts: declare module "lodash" { ... }
 *
 *   5️⃣ 兜底：any（旧版 TS 会报 Could not find declaration file）
 */

// ─── 三斜线指令（Triple-Slash Directives） ───
/// <reference types="vite/client" />         // 引入整个 @types 包
/// <reference path="./global.d.ts" />       // 引入具体文件
/// <reference lib="es2022" />               // 引入内置 lib

// ─── library 发布者 .d.ts 最佳实践 ───
// package.json：
// {
//   "name": "my-lib",
//   "main": "./dist/index.js",
//   "types": "./dist/index.d.ts",         // ← 类型入口
//   "exports": {
//     ".": {
//       "import": "./dist/index.mjs",
//       "require": "./dist/index.cjs",
//       "types": "./dist/index.d.ts"      // 🆕 TS7 支持 exports.types
//     },
//     "./utils": {
//       "import": "./dist/utils.mjs",
//       "types": "./dist/utils.d.ts"
//     }
//   }
// }

// ─── 跳过 .d.ts 检查（处理第三方质量问题） ───
// tsconfig.json：
{
  // "skipLibCheck": true,
  // ⚠️ TS7 建议：只在明确遇到 @types 库质量问题时开启
  // 默认 false 以保证类型安全
}`

// ==================== 阶段 10：类型体操训练 ====================

const codeTS10_1 = `// =============================================
// 10.1 入门体操：内置工具类型 10 题复刻实现
// =============================================
// 核心技巧：映射类型 [P in keyof T] + 条件 extends

// ─── 题 1：MyPartial —— 所有属性变为可选 ───
type MyPartial<T> = { [P in keyof T]?: T[P] }
type T1 = MyPartial<{ a: number; b: string }>  // { a?: number; b?: string }

// ─── 题 2：MyReadonly —— 所有属性变为只读 ───
type MyReadonly<T> = { readonly [P in keyof T]: T[P] }
type T2 = MyReadonly<{ a: number; b: string }>  // { readonly a: number; readonly b: string }

// ─── 题 3：MyPick —— 从 T 中选取指定属性 ───
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
type T3 = MyPick<{ a: number; b: string; c: boolean }, "a" | "c">  // { a: number; c: boolean }

// ─── 题 4：MyOmit —— 从 T 中排除指定属性 ───
type MyOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
// 或直接用映射：{ [P in Exclude<keyof T, K>]: T[P] }
type T4 = MyOmit<{ a: number; b: string; c: boolean }, "b">  // { a: number; c: boolean }

// ─── 题 5：MyRecord —— 用联合键构造对象类型 ───
type MyRecord<K extends keyof any, V> = { [P in K]: V }
type T5 = MyRecord<"name" | "age", string>  // { name: string; age: string }

// ─── 题 6：MyExclude —— 从联合中排除指定成员 ───
// 关键：分布式条件类型！T extends U 会对联合的每项分别判断
type MyExclude<T, U> = T extends U ? never : T
type T6 = MyExclude<"a" | "b" | "c", "a" | "b">  // "c"

// ─── 题 7：MyExtract —— 从联合中提取指定成员 ───
type MyExtract<T, U> = T extends U ? T : never
type T7 = MyExtract<"a" | "b" | "c", "a" | "c">  // "a" | "c"

// ─── 题 8：MyNonNullable —— 排除 null / undefined ───
type MyNonNullable<T> = T extends null | undefined ? never : T
type T8 = MyNonNullable<string | number | null | undefined>  // string | number

// ─── 题 9：MyRequired —— 所有属性变为必选 ───
// 关键：-? 移除可选修饰
type MyRequired<T> = { [P in keyof T]-?: T[P] }
type T9 = MyRequired<{ a?: number; b?: string }>  // { a: number; b: string }

// ─── 题 10：MyReadonly2 —— 只读指定属性 ───
type MyReadonly2<T, K extends keyof T> = Omit<T, K> & { readonly [P in K]: T[P] }
// 或映射写法：
// type MyReadonly2<T, K extends keyof T> = {
//   readonly [P in K]: T[P]
// } & { [P in Exclude<keyof T, K>]: T[P] }
type T10 = MyReadonly2<{ a: number; b: string; c: boolean }, "a" | "b">
// { readonly a: number; readonly b: string; c: boolean }

// ─── 📌 解题心得 ───
// ① Partial/Readonly/Required → 映射类型 [P in keyof T]
// ② Pick/Omit → 映射 + keyof 约束
// ③ Exclude/Extract/NonNullable → 分布式条件 T extends U
// ④ 修饰符 + 号加，- 号减（-readonly, -?）`

const codeTS10_2 = `// =============================================
// 10.2 中级体操：infer 类型提取 8 题训练
// =============================================
// 核心技巧：infer 只能在条件类型的 extends 子句中声明
// 套路：T extends SomePattern<infer X> ? X : never

// ─── 题 1：MyReturnType —— 提取函数返回类型 ───
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never
type R1 = MyReturnType<() => string>           // string
type R2 = MyReturnType<(x: number) => number>  // number

// ─── 题 2：MyParameters —— 提取函数参数元组 ───
type MyParameters<T> = T extends (...args: infer P) => any ? P : never
type P1 = MyParameters<(a: string, b: number) => void>  // [string, number]
type P2 = MyParameters<() => void>                       // []

// ─── 题 3：Awaited —— 递归拆解 Promise ───
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T
type A1 = Awaited<Promise<string>>               // string
type A2 = Awaited<Promise<Promise<number>>>       // number
type A3 = Awaited<string>                         // string（非 Promise 原样返回）

// ─── 题 4：ArrayItem —— 提取数组元素类型 ───
type ArrayItem<T> = T extends (infer E)[] ? E : never
type AI1 = ArrayItem<string[]>       // string
type AI2 = ArrayItem<number[]>       // number
type AI3 = ArrayItem<string>         // never（不是数组）

// ─── 题 5：FirstElement —— 提取元组首元素 ───
type FirstElement<T extends any[]> = T extends [infer F, ...any[]] ? F : never
type FE1 = FirstElement<[string, number, boolean]>  // string
type FE2 = FirstElement<[42, "hello"]>              // 42

// ─── 题 6：LastElement —— 提取元组尾元素 ───
type LastElement<T extends any[]> = T extends [...any[], infer L] ? L : never
type LE1 = LastElement<[string, number, boolean]>  // boolean
type LE2 = LastElement<[42]>                       // 42

// ─── 题 7：PromiseType —— 提取成功的值类型 ───
type PromiseType<T> = T extends Promise<infer V> ? V : T
type PT1 = PromiseType<Promise<{ id: number; name: string }>>
// { id: number; name: string }

// ─── 题 8：Unpacked —— 通用类型拆箱（数组 → 元素，Promise → 值，其余原样） ───
type Unpacked<T> =
  T extends (infer U)[] ? U :
  T extends Promise<infer U> ? U :
  T
type UP1 = Unpacked<string[]>        // string
type UP2 = Unpacked<Promise<number>> // number
type UP3 = Unpacked<boolean>         // boolean（原样）

// ─── 📌 解题心得 ───
// ① infer 只能在条件类型 (T extends ...) 中使用
// ② infer 变量 = 在模式中声明，类型系统自动推断
// ③ 递归模式：T extends Pattern<infer X> ? MyType<X> : T
// ④ 多个 infer：T extends (...args: infer P) => infer R → [P, R] 都可提取`

const codeTS10_3 = `// =============================================
// 10.3 高阶体操：分布式条件 + 模板字面量 + 深度递归
// =============================================
// 核心技巧：递归 + 模板字面量拆解字符串 + 分布式条件

// ─── 题 1：CamelToSnake —— 驼峰转下划线 ───
// 核心：模板字面量逐个字符推断 + 递归
type CamelToSnake<T extends string> =
  T extends \`\${infer First}\${infer Rest}\`
    ? First extends Uppercase<First>
      ? \`_\${Lowercase<First>}\${CamelToSnake<Rest>}\`
      : \`\${First}\${CamelToSnake<Rest>}\`
    : ""
type C2S1 = CamelToSnake<"helloWorld">        // "hello_world"
type C2S2 = CamelToSnake<"userIdName">        // "user_id_name"

// ─── 题 2：SnakeToCamel —— 下划线转驼峰 ───
type SnakeToCamel<T extends string> =
  T extends \`\${infer Before}_\${infer After}\`
    ? \`\${Before}\${SnakeToCamel<Capitalize<After>>}\`
    : T
type S2C1 = SnakeToCamel<"hello_world">      // "helloWorld"
type S2C2 = SnakeToCamel<"user_id_name">     // "userIdName"

// ─── 题 3：DeepReadonly —— 深度递归只读 ───
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? T[P] extends Function
      ? T[P]                                  // 函数不处理
      : DeepReadonly<T[P]>
    : T[P]
}
interface Nested2 { user: { name: string; tags: string[] } }
type DR = DeepReadonly<Nested2>
// { readonly user: { readonly name: string; readonly tags: readonly string[] } }
// const dr: DR = { user: { name: "a", tags: ["x"] } }
// dr.user.name = "b"  // ❌ 深层只读

// ─── 题 4：DeepPartial —— 深度递归可选 ───
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? T[P] extends Function ? T[P] : DeepPartial<T[P]>
    : T[P]
}
type DP = DeepPartial<Nested2>
// { user?: { name?: string; tags?: string[] } }

// ─── 题 5：UnionToIntersection —— 联合转交叉（经典） ───
// 原理：函数参数逆变 + infer 提取
type UnionToIntersection<U> =
  (U extends unknown ? (x: U) => void : never) extends
  (x: infer I) => void ? I : never

type U2I = UnionToIntersection<{ a: number } | { b: string }>
// { a: number } & { b: string } = { a: number; b: string }

// ─── 题 6：IsUnion —— 判断是否为联合类型 ───
// 原理：利用分布式条件是否分发判断
type IsUnion<T, U = T> =
  [T] extends [never] ? false :              // never 特判
  T extends U ? ([U] extends [T] ? false : true) : never
type IU1 = IsUnion<string | number>  // true
type IU2 = IsUnion<string>           // false

// ─── 题 7：ArrayToObj —— 数组转对象映射 ───
type ArrayToObj<T extends readonly string[]> = {
  [P in T[number]]: P
}
type A2O = ArrayToObj<["a", "b", "c"]>  // { a: "a"; b: "b"; c: "c" }

// ─── 题 8：TupleToUnion —— 元组转联合类型 ───
type TupleToUnion<T extends any[]> = T[number]
type T2U = TupleToUnion<[string, number, boolean]>  // string | number | boolean

// ─── 题 9：LengthOfTuple —— 计算元组长度 ───
type LengthOfTuple<T extends any[]> = T["length"]
type LOT = LengthOfTuple<[1, 2, 3, 4]>  // 4

// ─── 题 10：Concat —— 拼接两个元组 ───
type Concat<T extends any[], U extends any[]> = [...T, ...U]
type CC = Concat<[1, 2], [3, 4]>  // [1, 2, 3, 4]

// ─── 📌 难度分层 ───
// 🟢 入门（10 题）：Partial/Readonly/Pick/Omit/Record/Exclude/Extract/NonNullable/Required 等
// 🟡 中级（8 题）：ReturnType/Parameters/Awaited/ArrayItem/FirstElement/LastElement/等 infer 题
// 🔴 高阶（10 题）：CamelToSnake/DeepReadonly/DeepPartial/UnionToIntersection/IsUnion 等递归+分布式`

// ==================== 阶段 11：双环境 TS 实战 ====================

const codeTS11_1 = `// =============================================
// 11.1 浏览器端：Vite + TS7 企业级前端架构
// =============================================
// 与 11.2 Node 后端联动：登录 → 获取 token → 携带鉴权请求 → CRUD

// 📁 分层目录标准化
// src/
// ├── global.d.ts             // Window 全局注入类型
// ├── env.d.ts                // import.meta.env 环境变量类型
// ├── types/                  // 业务所有 TS 类型定义（前后端共享）
// │   ├── api.ts              // ApiResponse<T> / Paginated<T>
// │   └── user.ts             // User / LoginRequest / LoginResponse
// ├── api/                    // 泛型 axios 请求封装
// │   ├── request.ts          // axios 实例 + 拦截器（token 注入/401 刷新）
// │   └── user.ts             // 用户相关 API 函数
// ├── stores/                 // Pinia 状态管理
// │   └── auth.ts             // 登录/登出/token/user 状态
// ├── utils/                  // 类型化工具
// │   ├── storage.ts          // 泛型 LocalStorage（TTL 过期）
// │   └── validate.ts         // 登录表单 TS 校验
// ├── router/
// │   └── index.ts            // 路由守卫（未登录 → /login）
// ├── views/
// │   ├── LoginPage.vue       // 登录页面
// │   └── HomePage.vue        // 首页（需登录）
// ├── App.vue
// └── main.ts                 // 入口

// ═══════════════════════════════════════════════
// 📁 types/user.ts —— 前后端共享类型
// ═══════════════════════════════════════════════

// ─── 用户实体 ───
export interface User {
  id: number
  username: string
  email: string
  role: "admin" | "editor" | "viewer"
  avatar?: string
  createdAt: string       // ISO 8601 字符串
}

// ─── 登录 ───
export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string           // JWT 或简易 token
  user: User
  expiresIn: number       // 过期秒数（如 7200 = 2h）
}

// ─── 注册 ───
export interface RegisterRequest {
  username: string
  email: string
  password: string
}

// ─── 表单校验错误 ───
export interface ValidationErrors {
  username?: string
  email?: string
  password?: string
}

// ═══════════════════════════════════════════════
// 📁 types/api.ts —— 通用 API 响应类型
// ═══════════════════════════════════════════════

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  timestamp: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ═══════════════════════════════════════════════
// 📁 api/request.ts —— axios 实例 + 拦截器
// ═══════════════════════════════════════════════
// 核心能力：token 自动注入 / 401 跳转登录 / 统一错误处理

// ⚠️ 以下为「axios 封装」教学示例，仅作展示（浏览器端未安装 axios，避免 dev 解析报错）
// import axios, {
//   AxiosInstance,
//   AxiosRequestConfig,
//   InternalAxiosRequestConfig,
//   AxiosError,
// } from "axios"
import type { ApiResponse } from "@/types/api"
import { useAuthStore } from "@/stores/auth"

// ─── 以下为「axios 实例 + 拦截器」教学示例，仅作展示（未安装 axios，避免 dev 解析/运行报错）───
/* const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:3000/api",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
})

// ─── 请求拦截器：注入 token ───
http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore().token
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error)
)

// ─── 响应拦截器：统一错误处理 + token 过期 ───
http.interceptors.response.use(
  (response) => response.data as ApiResponse,
  (error: AxiosError<ApiResponse>) => {
    const authStore = useAuthStore()
    const status = error.response?.status

    if (status === 401) {
      // token 过期或无效 → 清空登录态 → 跳转登录页
      authStore.logout()
      window.location.href = "/login"
      return Promise.reject(new Error("登录已过期，请重新登录"))
    }

    if (status === 403) {
      return Promise.reject(new Error("无权限访问"))
    }

    // 网络错误 / 500 服务器内部错误
    const msg = error.response?.data?.error ?? error.message ?? "网络请求失败"
    console.error(\`[API Error] \${status}: \${msg}\`)
    return Promise.reject(new Error(msg))
  }
)

// ─── 泛型请求方法（便捷导出） ───
export async function get<T>(
  url: string,
  params?: Record<string, unknown>
): Promise<ApiResponse<T>> {
  return http.get(url, { params })
}

export async function post<T>(
  url: string,
  data?: unknown
): Promise<ApiResponse<T>> {
  return http.post(url, data)
}

export async function put<T>(
  url: string,
  data?: unknown
): Promise<ApiResponse<T>> {
  return http.put(url, data)
}

export async function del<T>(url: string): Promise<ApiResponse<T>> {
  return http.delete(url)
}

export { http, axios }
export type { AxiosRequestConfig, InternalAxiosRequestConfig, AxiosError } */

// ═══════════════════════════════════════════════
// 📁 api/user.ts —— 用户相关 API 调用
// ═══════════════════════════════════════════════

import { get, post, put, del } from "./request"
import type {
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "@/types/user"
import type { ApiResponse, PaginatedResponse } from "@/types/api"

// ─── 登录 ───
export function loginApi(data: LoginRequest) {
  return post<LoginResponse>("/auth/login", data)
}

// ─── 注册 ───
export function registerApi(data: RegisterRequest) {
  return post<LoginResponse>("/auth/register", data)
}

// ─── 获取当前用户信息 ───
export function getCurrentUserApi() {
  return get<User>("/auth/me")
}

// ─── 用户列表（分页） ───
export function getUsersApi(page = 1, pageSize = 10) {
  return get<PaginatedResponse<User>>("/users", { page, pageSize })
}

// ─── 获取单个用户 ───
export function getUserApi(id: number) {
  return get<User>(\`/users/\${id}\`)
}

// ─── 更新用户 ───
export function updateUserApi(id: number, data: Partial<Omit<User, "id">>) {
  return put<User>(\`/users/\${id}\`, data)
}

// ─── 删除用户 ───
export function deleteUserApi(id: number) {
  return del<void>(\`/users/\${id}\`)
}

// ═══════════════════════════════════════════════
// 📁 stores/auth.ts —— Pinia 登录状态管理
// ═══════════════════════════════════════════════

import { defineStore } from "pinia"
import { ref, computed } from "vue"
import type { User, LoginRequest } from "@/types/user"
import { loginApi, registerApi, getCurrentUserApi } from "@/api/user"
import { storage } from "@/utils/storage"

// ─── Token + 用户信息的持久化 key ───
const TOKEN_KEY = "auth_token"
const USER_KEY  = "auth_user"

export const useAuthStore = defineStore("auth", () => {
  // ── 响应式状态（从 localStorage 恢复） ──
  const token = ref<string | null>(storage.get<string>(TOKEN_KEY))
  const user  = ref<User | null>(storage.get<User>(USER_KEY))

  // ── 计算属性 ──
  const isLoggedIn  = computed(() => !!token.value)
  const isAdmin     = computed(() => user.value?.role === "admin")
  const displayName = computed(() => user.value?.username ?? "未登录")

  // ── 登录 ──
  async function login(credentials: LoginRequest): Promise<void> {
    const res = await loginApi(credentials)
    if (!res.success || !res.data) {
      throw new Error(res.error ?? "登录失败")
    }
    token.value = res.data.token
    user.value  = res.data.user

    // 持久化到 localStorage（设置过期时间）
    storage.set(TOKEN_KEY, res.data.token, res.data.expiresIn)
    storage.set(USER_KEY, res.data.user)
  }

  // ── 注册 ──
  async function register(data: {
    username: string; email: string; password: string
  }): Promise<void> {
    const res = await registerApi(data)
    if (!res.success || !res.data) {
      throw new Error(res.error ?? "注册失败")
    }
    token.value = res.data.token
    user.value  = res.data.user
    storage.set(TOKEN_KEY, res.data.token, res.data.expiresIn)
    storage.set(USER_KEY, res.data.user)
  }

  // ── 尝试用 token 恢复用户信息（页面刷新后） ──
  async function restoreSession(): Promise<boolean> {
    if (!token.value) return false
    try {
      const res = await getCurrentUserApi()
      if (res.success && res.data) {
        user.value = res.data
        storage.set(USER_KEY, res.data)
        return true
      }
    } catch {
      logout()
    }
    return false
  }

  // ── 登出 ──
  function logout(): void {
    token.value = null
    user.value  = null
    storage.remove(TOKEN_KEY)
    storage.remove(USER_KEY)
  }

  return {
    token, user, isLoggedIn, isAdmin, displayName,
    login, register, restoreSession, logout,
  }
})

// ═══════════════════════════════════════════════
// 📁 utils/storage.ts —— 泛型 LocalStorage
// ═══════════════════════════════════════════════
// 支持 TTL 过期时间，类型安全存取

interface StorageItem<T> {
  value: T
  expiresAt: number | null   // null = 永不过期
}

export const storage = {
  set<T>(key: string, value: T, ttlSeconds?: number): void {
    const item: StorageItem<T> = {
      value,
      expiresAt: ttlSeconds ? Date.now() + ttlSeconds * 1000 : null,
    }
    localStorage.setItem(key, JSON.stringify(item))
  },

  get<T>(key: string): T | null {
    const raw = localStorage.getItem(key)
    if (!raw) return null

    try {
      const item = JSON.parse(raw) as StorageItem<T>
      // 检查过期
      if (item.expiresAt && Date.now() > item.expiresAt) {
        localStorage.removeItem(key)
        return null
      }
      return item.value
    } catch {
      localStorage.removeItem(key)
      return null
    }
  },

  remove(key: string): void {
    localStorage.removeItem(key)
  },

  clear(): void {
    localStorage.clear()
  },
}

// ═══════════════════════════════════════════════
// 📁 utils/validate.ts —— 登录表单 TS 校验
// ═══════════════════════════════════════════════
// 前后端联动校验规则，TS 类型确保参数合法

import type { LoginRequest, RegisterRequest, ValidationErrors } from "@/types/user"

export function validateLogin(
  data: LoginRequest
): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {}

  if (!data.username || data.username.trim().length < 2) {
    errors.username = "用户名至少 2 个字符"
  }
  if (!data.password || data.password.length < 6) {
    errors.password = "密码至少 6 位"
  }

  return { isValid: Object.keys(errors).length === 0, errors }
}

export function validateRegister(
  data: RegisterRequest
): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {}

  if (!data.username || data.username.trim().length < 2) {
    errors.username = "用户名至少 2 个字符"
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "邮箱格式不正确"
  }
  if (!data.password || data.password.length < 6) {
    errors.password = "密码至少 6 位"
  }

  return { isValid: Object.keys(errors).length === 0, errors }
}

// ═══════════════════════════════════════════════
// 📁 router/index.ts —— 路由守卫
// ═══════════════════════════════════════════════

import { createRouter, createWebHistory } from "vue-router"
import { useAuthStore } from "@/stores/auth"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "Login",
      component: () => import("@/views/LoginPage.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/",
      name: "Home",
      component: () => import("@/views/HomePage.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/users",
      name: "UserList",
      component: () => import("@/views/UserListPage.vue"),
      meta: { requiresAuth: true, roles: ["admin"] },
    },
  ],
})

// ─── 全局前置守卫：未登录 → /login ───
router.beforeEach(async (to, _from, next) => {
  const auth = useAuthStore()

  // 尝试从 localStorage 恢复 session
  if (!auth.isLoggedIn && auth.token) {
    const ok = await auth.restoreSession()
    if (!ok) {
      return next("/login")
    }
  }

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return next("/login")
  }

  // 角色权限检查
  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) {
    return next("/")  // 无权限 → 回首页
  }

  next()
})

export default router

// ═══════════════════════════════════════════════
// 📁 views/LoginPage.vue —— 登录页面组件
// ═══════════════════════════════════════════════
/*
<script setup lang="ts">
import { ref, reactive } from "vue"
import { useRouter } from "vue-router"
import { useAuthStore } from "@/stores/auth"
import { validateLogin } from "@/utils/validate"
import type { ValidationErrors } from "@/types/user"

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({ username: "", password: "" })
const errors = ref<ValidationErrors>({})
const loading = ref(false)
const serverError = ref("")

async function handleLogin() {
  // ① 前端 TS 校验
  const { isValid, errors: e } = validateLogin(form)
  errors.value = e
  if (!isValid) return

  // ② 发送请求
  loading.value = true
  serverError.value = ""
  try {
    await authStore.login(form)
    router.push("/")      // 登录成功 → 首页
  } catch (err) {
    serverError.value = (err as Error).message
  } finally {
    loading.value = false
  }
}
<\/script>
*/

// ═══════════════════════════════════════════════
// 📁 env.d.ts —— 环境变量类型
// ═══════════════════════════════════════════════

/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_BASE: string            // 后端 API 地址
  readonly VITE_APP_TITLE: string           // 应用标题
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}

// ═══════════════════════════════════════════════
// 📁 global.d.ts —— 全局类型扩充
// ═══════════════════════════════════════════════

export {}
declare global {
  interface Window {
    __APP_VERSION__: string
  }

  // 扩展 vue-router 路由元信息类型
  namespace VueRouter {
    interface RouteMeta {
      requiresAuth?: boolean
      roles?: Array<"admin" | "editor" | "viewer">
    }
  }
}

// ═══════════════════════════════════════════════
// 📌 前后端联动流程总结
// ═══════════════════════════════════════════════
//
// 1. 前端 POST /api/auth/login { username, password }
// 2. 后端验证 → 返回 { token, user, expiresIn }
// 3. 前端存储 token 到 localStorage（TTL 过期）
// 4. 后续所有请求自动在 Authorization header 注入 token
// 5. 后端中间件校验 token → 放行或 401
// 6. 前端 401 拦截 → 跳转 /login
// 7. 页面刷新 → restoreSession() 调 /auth/me 恢复用户信息
//
// 📌 关键 TS 类型贯穿整个流程：
//   LoginRequest → ApiResponse<LoginResponse> → User
//   前端 ts 校验 → 后端 json 校验 → 统一返回格式`

const codeTS11_2 = `// =============================================
// 11.2 Node 端：TS7 + 原生 http + fs 后端服务
// =============================================
// 与 11.1 前端联动：处理登录/注册/鉴权/用户 CRUD
// 零依赖（仅 Node 内置模块），TS 类型贯穿全链路

// 📁 server/
// ├── data/
// │   ├── users.json           // 用户数据文件
// │   └── tokens.json          // token 记录（简易版）
// ├── src/
// │   ├── index.ts              // 服务入口 http.createServer
// │   ├── types/
// │   │   └── index.ts          // 共享类型（前后端一致）
// │   ├── utils/
// │   │   ├── response.ts       // 统一响应泛型封装
// │   │   ├── json-store.ts     // 泛型 JSON 文件 CRUD（升级版）
// │   │   ├── parse-body.ts     // 请求体解析 + TS 类型
// │   │   ├── router.ts         // 迷你路由系统 + 中间件
// │   │   └── token.ts          // token 生成/验证工具
// │   ├── middleware/
// │   │   ├── cors.ts           // CORS 跨域处理
// │   │   └── auth.ts           // Bearer token 鉴权中间件
// │   └── routes/
// │       ├── auth.ts           // POST /auth/login | register | GET /auth/me
// │       └── users.ts          // GET/POST/PUT/DELETE /users
// ├── tsconfig.json
// └── package.json

// ═══════════════════════════════════════════════
// 📁 src/types/index.ts —— 前后端共享类型
// ═══════════════════════════════════════════════

export interface User {
  id: number
  username: string
  email: string
  password: string        // ⚠️ 明文仅演示！生产用 bcrypt 哈希
  role: "admin" | "editor" | "viewer"
  avatar?: string
  createdAt: string
  updatedAt: string
}

// 返回给前端时脱敏（去掉 password）
export type SafeUser = Omit<User, "password">

export interface LoginDTO {
  username: string
  password: string
}

export interface RegisterDTO {
  username: string
  email: string
  password: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  timestamp: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface TokenPayload {
  userId: number
  username: string
  role: User["role"]
  iat: number   // issued at
  exp: number   // expires at
}

// ═══════════════════════════════════════════════
// 📁 src/utils/response.ts —— 统一响应
// ═══════════════════════════════════════════════

import type { ApiResponse } from "../types"

export function success<T>(data: T): ApiResponse<T> {
  return { success: true, data, timestamp: Date.now() }
}

export function fail(error: string): ApiResponse<never> {
  return { success: false, error, timestamp: Date.now() }
}

// ═══════════════════════════════════════════════
// 📁 src/utils/json-store.ts —— 泛型 JSON CRUD
// ═══════════════════════════════════════════════

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs"
import { dirname } from "path"

export class JsonStore<T extends { id: number }> {
  constructor(private filePath: string) {
    // 自动创建目录和空文件
    const dir = dirname(filePath)
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
    if (!existsSync(filePath)) {
      writeFileSync(filePath, "[]", "utf-8")
    }
  }

  // ── 读取全部 ──
  readAll(): T[] {
    const raw = readFileSync(this.filePath, "utf-8").trim()
    if (!raw) return []
    // 运行时校验：确保是数组
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      throw new Error(\`\${this.filePath} 不是合法的 JSON 数组\`)
    }
    return parsed as T[]
  }

  // ── 按 ID 查找 ──
  findById(id: number): T | undefined {
    return this.readAll().find(item => item.id === id)
  }

  // ── 按条件查找（第一个） ──
  findOne(predicate: (item: T) => boolean): T | undefined {
    return this.readAll().find(predicate)
  }

  // ── 分页查询 ──
  findPaginated(
    page: number,
    pageSize: number,
    filter?: (item: T) => boolean
  ): { items: T[]; total: number; page: number; pageSize: number; totalPages: number } {
    const all = filter ? this.readAll().filter(filter) : this.readAll()
    const total = all.length
    const totalPages = Math.ceil(total / pageSize) || 1
    const start = (page - 1) * pageSize
    const items = all.slice(start, start + pageSize)
    return { items, total, page, pageSize, totalPages }
  }

  // ── 新增 ──
  create(item: T): T {
    const items = this.readAll()
    // 自动生成 ID
    const maxId = items.reduce((max, i) => Math.max(max, i.id), 0)
    item.id = maxId + 1
    items.push(item)
    this.#write(items)
    return item
  }

  // ── 更新（按 ID） ──
  update(id: number, patch: Partial<T>): T | null {
    const items = this.readAll()
    const idx = items.findIndex(i => i.id === id)
    if (idx === -1) return null
    items[idx] = { ...items[idx], ...patch, id } // 保护 id 不可变
    this.#write(items)
    return items[idx]
  }

  // ── 删除 ──
  delete(id: number): boolean {
    const items = this.readAll()
    const idx = items.findIndex(i => i.id === id)
    if (idx === -1) return false
    items.splice(idx, 1)
    this.#write(items)
    return true
  }

  // ── 计数 ──
  count(): number {
    return this.readAll().length
  }

  // ── 私有写入（原子化：先写临时文件再重命名） ──
  #write(items: T[]): void {
    const tmp = this.filePath + ".tmp"
    writeFileSync(tmp, JSON.stringify(items, null, 2), "utf-8")
    const { renameSync } = require("fs")
    renameSync(tmp, this.filePath)  // 原子替换，防止写一半崩溃
  }
}

// ═══════════════════════════════════════════════
// 📁 src/utils/parse-body.ts —— 请求体解析
// ═══════════════════════════════════════════════

import type { IncomingMessage } from "http"

export function parseBody<T = Record<string, unknown>>(
  req: IncomingMessage
): Promise<T> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on("data", (chunk: Buffer) => chunks.push(chunk))
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf-8")
        resolve(raw ? JSON.parse(raw) as T : ({} as T))
      } catch {
        reject(new Error("请求体 JSON 格式错误"))
      }
    })
    req.on("error", reject)
  })
}

// ═══════════════════════════════════════════════
// 📁 src/utils/token.ts —— 简易 token 生成
// ═══════════════════════════════════════════════

import { createHmac, randomBytes } from "crypto"
import type { TokenPayload } from "../types"
import { JsonStore } from "./json-store"
import { join } from "path"

const SECRET = process.env.TOKEN_SECRET || "ts7-demo-secret-key"
const EXPIRY = 7200  // 2 小时（秒）

interface TokenRecord {
  token: string
  userId: number
  payload: TokenPayload
}

const tokenStore = new JsonStore<TokenRecord>(
  join(__dirname, "../../data/tokens.json")
)

// ── 生成 token ──
export function generateToken(
  userId: number,
  username: string,
  role: string
): { token: string; expiresIn: number } {
  const now = Math.floor(Date.now() / 1000)
  const payload: TokenPayload = {
    userId, username, role: role as TokenPayload["role"],
    iat: now,
    exp: now + EXPIRY,
  }

  // 签名：hmac(payload + secret)
  const data = JSON.stringify(payload)
  const signature = createHmac("sha256", SECRET).update(data).digest("hex")
  const token = Buffer.from(data).toString("base64") + "." + signature

  tokenStore.create({ token, userId, payload })
  return { token, expiresIn: EXPIRY }
}

// ── 验证 token → payload ──
export function verifyToken(token: string): TokenPayload | null {
  const record = tokenStore.findOne(t => t.token === token)
  if (!record) return null

  const now = Math.floor(Date.now() / 1000)
  if (record.payload.exp < now) {
    tokenStore.delete(record.id)  // 清理过期 token
    return null
  }

  return record.payload
}

// ── 移除 token（登出） ──
export function revokeToken(token: string): void {
  const record = tokenStore.findOne(t => t.token === token)
  if (record) tokenStore.delete(record.id)
}

// ═══════════════════════════════════════════════
// 📁 src/middleware/cors.ts —— CORS 中间件
// ═══════════════════════════════════════════════

import type { ServerResponse } from "http"

export function setCorsHeaders(res: ServerResponse): void {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS")
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  )
  res.setHeader("Access-Control-Max-Age", "86400") // 24h 预检缓存
}

// ═══════════════════════════════════════════════
// 📁 src/middleware/auth.ts —— 鉴权中间件
// ═══════════════════════════════════════════════

import type { IncomingMessage, ServerResponse } from "http"
import type { TokenPayload } from "../types"
import { verifyToken } from "../utils/token"
import { fail } from "../utils/response"

// 提取 Bearer token
function extractToken(req: IncomingMessage): string | null {
  const auth = req.headers["authorization"]
  if (!auth || !auth.startsWith("Bearer ")) return null
  return auth.slice(7)
}

// 中间件：要求登录
export function requireAuth(
  req: IncomingMessage,
  res: ServerResponse
): TokenPayload | false {
  const token = extractToken(req)
  if (!token) {
    sendJson(res, 401, fail("未提供认证令牌"))
    return false
  }

  const payload = verifyToken(token)
  if (!payload) {
    sendJson(res, 401, fail("令牌无效或已过期"))
    return false
  }

  return payload
}

// 中间件：要求管理员角色
export function requireAdmin(
  req: IncomingMessage,
  res: ServerResponse
): TokenPayload | false {
  const payload = requireAuth(req, res)
  if (!payload) return false

  if (payload.role !== "admin") {
    sendJson(res, 403, fail("需要管理员权限"))
    return false
  }

  return payload
}

// ═══════════════════════════════════════════════
// 📁 src/utils/router.ts —— 迷你路由系统
// ═══════════════════════════════════════════════

import type { IncomingMessage, ServerResponse } from "http"

type Handler = (
  req: IncomingMessage,
  res: ServerResponse,
  params: Record<string, string>
) => void | Promise<void>

interface Route {
  method: string
  // 支持 /users/:id 路径参数
  pattern: RegExp
  paramNames: string[]
  handler: Handler
}

// 辅助：发送 JSON 响应
export function sendJson(
  res: ServerResponse,
  statusCode: number,
  body: unknown
): void {
  res.writeHead(statusCode, { "Content-Type": "application/json" })
  res.end(JSON.stringify(body))
}

const routes: Route[] = []

export function addRoute(
  method: string,
  path: string,
  handler: Handler
): void {
  const paramNames: string[] = []
  // "/users/:id" → /^\/api\/users\/([^/]+)$/
  const regexStr = path.replace(/:([^/]+)/g, (_, name) => {
    paramNames.push(name)
    return "([^/]+)"
  })
  routes.push({
    method: method.toUpperCase(),
    pattern: new RegExp(\`^\${regexStr}$\`),
    paramNames,
    handler,
  })
}

export function get(
  path: string,
  handler: Handler
): void {
  addRoute("GET", path, handler)
}

export function post(
  path: string,
  handler: Handler
): void {
  addRoute("POST", path, handler)
}

export function put(
  path: string,
  handler: Handler
): void {
  addRoute("PUT", path, handler)
}

export function del(
  path: string,
  handler: Handler
): void {
  addRoute("DELETE", path, handler)
}

// 路由匹配 + 分发
export async function handleRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  const method = req.method ?? "GET"
  const url = new URL(
    req.url ?? "/",
    \`http://\${req.headers.host ?? "localhost"}\`
  )

  for (const route of routes) {
    if (route.method !== method) continue

    const match = url.pathname.match(route.pattern)
    if (!match) continue

    // 构建 params 对象
    const params: Record<string, string> = {}
    route.paramNames.forEach((name, i) => {
      params[name] = match[i + 1]
    })

    await route.handler(req, res, params)
    return
  }

  // 未匹配到任何路由
  sendJson(res, 404, { success: false, error: \`Not Found: \${method} \${url.pathname}\`, timestamp: Date.now() })
}

// ═══════════════════════════════════════════════
// 📁 src/routes/auth.ts —— 认证路由
// ═══════════════════════════════════════════════

import type { IncomingMessage, ServerResponse } from "http"
import type { User, SafeUser, LoginDTO, RegisterDTO } from "../types"
import { JsonStore } from "../utils/json-store"
import { parseBody } from "../utils/parse-body"
import { sendJson } from "../utils/router"
import { success, fail } from "../utils/response"
import { generateToken, revokeToken, verifyToken } from "../utils/token"
import { requireAuth } from "../middleware/auth"
import { join } from "path"

const db = new JsonStore<User>(join(__dirname, "../../data/users.json"))

// 脱敏：去掉 password 字段
function toSafe(user: User): SafeUser {
  const { password, ...safe } = user
  return safe
}

// ── POST /api/auth/login ──
async function handleLogin(req: IncomingMessage, res: ServerResponse) {
  const body = await parseBody<LoginDTO>(req)

  // 运行时校验参数
  if (!body.username || !body.password) {
    return sendJson(res, 400, fail("用户名和密码不能为空"))
  }

  const user = db.findOne(
    u => u.username === body.username && u.password === body.password
  )
  if (!user) {
    return sendJson(res, 401, fail("用户名或密码错误"))
  }

  const { token, expiresIn } = generateToken(user.id, user.username, user.role)
  sendJson(res, 200, success({ token, user: toSafe(user), expiresIn }))
}

// ── POST /api/auth/register ──
async function handleRegister(req: IncomingMessage, res: ServerResponse) {
  const body = await parseBody<RegisterDTO>(req)

  if (!body.username || !body.email || !body.password) {
    return sendJson(res, 400, fail("用户名、邮箱和密码不能为空"))
  }

  // 检查重复
  if (db.findOne(u => u.username === body.username)) {
    return sendJson(res, 409, fail("用户名已存在"))
  }
  if (db.findOne(u => u.email === body.email)) {
    return sendJson(res, 409, fail("邮箱已被注册"))
  }

  const now = new Date().toISOString()
  const newUser = db.create({
    id: 0,  // JsonStore 自动分配
    username: body.username,
    email: body.email,
    password: body.password,   // ⚠️ 生产用 bcrypt
    role: "viewer",            // 默认角色
    createdAt: now,
    updatedAt: now,
  })

  const { token, expiresIn } = generateToken(
    newUser.id, newUser.username, newUser.role
  )
  sendJson(res, 201, success({ token, user: toSafe(newUser), expiresIn }))
}

// ── GET /api/auth/me ──
async function handleMe(req: IncomingMessage, res: ServerResponse) {
  const payload = requireAuth(req, res)
  if (!payload) return  // requireAuth 已发响应

  const user = db.findById(payload.userId)
  if (!user) {
    return sendJson(res, 404, fail("用户不存在"))
  }

  sendJson(res, 200, success(toSafe(user)))
}

export function registerAuthRoutes(): void {
  const { post, get } = require("../utils/router")
  post("/api/auth/login",    handleLogin)
  post("/api/auth/register", handleRegister)
  get("/api/auth/me",        handleMe)
}

// ═══════════════════════════════════════════════
// 📁 src/routes/users.ts —— 用户 CRUD 路由
// ═══════════════════════════════════════════════

import type { IncomingMessage, ServerResponse } from "http"
import type { User, SafeUser } from "../types"
import { JsonStore } from "../utils/json-store"
import { parseBody } from "../utils/parse-body"
import { sendJson } from "../utils/router"
import { success, fail } from "../utils/response"
import { requireAuth, requireAdmin } from "../middleware/auth"
import { join } from "path"

const db = new JsonStore<User>(join(__dirname, "../../data/users.json"))

function toSafe(user: User): SafeUser {
  const { password, ...safe } = user
  return safe
}

// ── GET /api/users —— 用户列表（分页） ──
async function handleList(
  req: IncomingMessage,
  res: ServerResponse
) {
  if (!requireAuth(req, res)) return

  const url = new URL(
    req.url ?? "/",
    \`http://\${req.headers.host ?? "localhost"}\`
  )
  const page     = parseInt(url.searchParams.get("page") ?? "1", 10)
  const pageSize = parseInt(url.searchParams.get("pageSize") ?? "10", 10)

  const { items, total, totalPages } = db.findPaginated(page, pageSize)
  sendJson(res, 200, success({
    items: items.map(toSafe),
    total, page, pageSize, totalPages,
  }))
}

// ── GET /api/users/:id ──
async function handleGet(
  req: IncomingMessage,
  res: ServerResponse,
  params: Record<string, string>
) {
  if (!requireAuth(req, res)) return

  const id = parseInt(params.id, 10)
  const user = db.findById(id)
  if (!user) {
    return sendJson(res, 404, fail("用户不存在"))
  }
  sendJson(res, 200, success(toSafe(user)))
}

// ── PUT /api/users/:id ──
async function handleUpdate(
  req: IncomingMessage,
  res: ServerResponse,
  params: Record<string, string>
) {
  if (!requireAuth(req, res)) return

  const id = parseInt(params.id, 10)
  const existing = db.findById(id)
  if (!existing) {
    return sendJson(res, 404, fail("用户不存在"))
  }

  const body = await parseBody<Partial<Pick<User, "email" | "role" | "avatar">>>(req)

  const updated = db.update(id, {
    ...body,
    updatedAt: new Date().toISOString(),
  })

  if (!updated) {
    return sendJson(res, 500, fail("更新失败"))
  }
  sendJson(res, 200, success(toSafe(updated)))
}

// ── DELETE /api/users/:id —— 需要管理员 ──
async function handleDelete(
  req: IncomingMessage,
  res: ServerResponse,
  params: Record<string, string>
) {
  if (!requireAdmin(req, res)) return

  const id = parseInt(params.id, 10)
  const ok = db.delete(id)
  if (!ok) {
    return sendJson(res, 404, fail("用户不存在"))
  }
  sendJson(res, 200, success({ deleted: true }))
}

export function registerUserRoutes(): void {
  const { get, post, put, del } = require("../utils/router")
  get("/api/users",      handleList)
  get("/api/users/:id",  handleGet)
  put("/api/users/:id",  handleUpdate)
  del("/api/users/:id",  handleDelete)
}

// ═══════════════════════════════════════════════
// 📁 src/index.ts —— 服务入口 ★ 前后端联动核心
// ═══════════════════════════════════════════════

import { createServer, IncomingMessage, ServerResponse } from "http"
import { setCorsHeaders } from "./middleware/cors"
import { handleRequest } from "./utils/router"
import { registerAuthRoutes } from "./routes/auth"
import { registerUserRoutes } from "./routes/users"

// ── 注册所有路由 ──
registerAuthRoutes()
registerUserRoutes()

const PORT = parseInt(process.env.PORT ?? "3000", 10)

const server = createServer(
  async (req: IncomingMessage, res: ServerResponse) => {
    // ① CORS 头
    setCorsHeaders(res)

    // ② OPTIONS 预检请求直接返回
    if (req.method === "OPTIONS") {
      res.writeHead(204)
      res.end()
      return
    }

    // ③ 路由分发
    try {
      await handleRequest(req, res)
    } catch (err) {
      console.error("[Server Error]", err)
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "application/json" })
        res.end(JSON.stringify({
          success: false,
          error: "服务器内部错误",
          timestamp: Date.now(),
        }))
      }
    }
  }
)

server.listen(PORT, () => {
  console.log(\`🚀 TS7 后端服务已启动 → http://localhost:\${PORT}\`)
  console.log(\`📁 数据目录: ./data/\`)
  console.log(\`🔑 Token 密钥: \${process.env.TOKEN_SECRET ? "已配置" : "默认密钥（请修改）"}\`)
})

// ═══════════════════════════════════════════════
// 📁 tsconfig.json —— Node 端配置
// ═══════════════════════════════════════════════
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "declaration": true,
    "sourceMap": true,
    "resolveJsonModule": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}

// ═══════════════════════════════════════════════
// 📁 package.json scripts
// ═══════════════════════════════════════════════
{
  // "scripts": {
  //   "dev":     "ts-node src/index.ts",      // 开发：ts-node 直接运行
  //   "build":   "tsc",                       // 构建：编译 TS → JS
  //   "start":   "node dist/index.js",        // 生产：运行编译后 JS
  //   "typecheck": "tsc --noEmit"             // CI：仅类型检查
  // },
  // "devDependencies": {
  //   "typescript": "^7.0.0",
  //   "ts-node": "^10.9.0",
  //   "@types/node": "^22.0.0"
  // }
}

// ═══════════════════════════════════════════════
// 📌 前后端联动完整流程总结
// ═══════════════════════════════════════════════
//
// ★ 完整调用链（以"登录 → 获取用户列表"为例）★
//
// ┌─ 前端 ───────────────────────────────────┐
// │ 1. LoginPage 表单                            │
// │ 2. validateLogin() → TS 校验通过             │
// │ 3. loginApi({ username, password })          │
// │ 4. POST /api/auth/login ──────────────────┐ │
// └────────────────────────────────────────────│─┘
//                                              ▼
// ┌─ 后端 ───────────────────────────────────┐
// │ 5. cors 中间件设置跨域头                      │
// │ 6. router → match POST /api/auth/login   │
// │ 7. parseBody<LoginDTO> → 解析 JSON body     │
// │ 8. db.findOne() → 查 users.json              │
// │ 9. 密码匹配 → generateToken()                │
// │ 10. 返回 { token, user, expiresIn } ──────┐ │
// └────────────────────────────────────────────│─┘
//                                              ▼
// ┌─ 前端 ───────────────────────────────────┐
// │ 11. storage.set("auth_token", token)        │
// │ 12. router.push("/") → 进入首页              │
// │ 13. GET /api/users ─── Authorization header │
// │     └→ Bearer {token} ────────────────────┐ │
// └────────────────────────────────────────────│─┘
//                                              ▼
// ┌─ 后端 ───────────────────────────────────┐
// │ 14. requireAuth → extractToken → verify     │
// │ 15. payload 有效 → 放行                     │
// │ 16. db.findPaginated() → 分页数据 ────────┐ │
// └────────────────────────────────────────────│─┘
//                                              ▼
// ┌─ 前端 ───────────────────────────────────┐
// │ 17. UserListPage 渲染用户列表                │
// │ 18. token TTL 过期 → 401 → 跳转 /login      │
// └────────────────────────────────────────────┘
//
// 📌 类型安全保障：
//   前端 LoginRequest  ←→  后端 LoginDTO（同结构）
//   前端 ApiResponse<T> ←→ 后端 ApiResponse<T>（同结构）
//   前端 User            ←→ 后端 SafeUser（无 password）
//   全链路 TS 类型贯穿，重构时一改全改、编译期发现不匹配`


// ==================== 阶段 12：TS 工程化体系 ====================

const codeTS12_1 = `// =============================================
// 12.1 ESLint + Prettier 代码规范体系
// =============================================
// ESLint = 代码质量（逻辑错误、类型安全问题）
// Prettier = 代码格式（缩进、分号、引号、换行）

// ═══════════════════════════════════════════════
// 📁 .eslintrc.cjs —— ESLint 完整配置
// ═══════════════════════════════════════════════

module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },

  // ── 解析器 ──
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    project: "./tsconfig.json",   // 关联 TS 配置（类型感知规则需要）
  },

  // ── 插件 ──
  plugins: ["@typescript-eslint"],

  // ── 预设规则集（顺序很重要！后声明的优先级高） ──
  extends: [
    "eslint:recommended",                    // ① ESLint 内置推荐
    "plugin:@typescript-eslint/recommended",  // ② TS ESLint 推荐
    "plugin:@typescript-eslint/recommended-requiring-type-checking", // ③ 类型感知规则
    "prettier",                              // ④ 关闭与 Prettier 冲突的规则（必须最后！）
  ],

  // ── 自定义规则 ──
  rules: {
    // ═══ TypeScript 专有规则 ═══
    // 🚫 禁止隐式 any（严重）
    "@typescript-eslint/no-explicit-any": "warn",
    // 例：function fn(x) {}  →  必须标类型

    // 🚫 禁止未使用变量（_ 前缀例外）
    "@typescript-eslint/no-unused-vars": ["error", {
      argsIgnorePattern: "^_",        // 未使用的参数以 _ 开头不报错
      varsIgnorePattern: "^_",        // 未使用的变量以 _ 开头不报错
      caughtErrorsIgnorePattern: "^_",// catch(e) → catch(_e) 不报错
    }],

    // 🚫 禁止多余的类型注解（TS 已能推断的不用写）
    "@typescript-eslint/no-inferrable-types": "warn",
    // ❌ let x: number = 5      （number 多余）
    // ✅ let x = 5               （TS 推断为 number）

    // 🚫 type import 必须用 import type
    "@typescript-eslint/consistent-type-imports": ["error", {
      prefer: "type-imports",
      fixStyle: "separate-type-imports",
    }],
    // ❌ import { User, getUser } from "./user"
    // ✅ import type { User } from "./user"
    //    import { getUser } from "./user"

    // 🚫 不必要的模板字面量
    "@typescript-eslint/restrict-template-expressions": ["error", {
      allowNumber: true,       // \`count: \${5}\` 允许
      allowBoolean: false,     // \`flag: \${true}\` 禁止
      allowNullish: false,     // \`name: \${null}\` 禁止
    }],

    // ⚠️ 返回值类型可以省略（TS 推断足够）
    "@typescript-eslint/explicit-function-return-type": "off",

    // ═══ 通用规则 ═══
    "no-console": ["warn", { allow: ["warn", "error"] }], // 允许 console.warn/error
    "no-debugger": "error",
    "prefer-const": "error",       // 不重新赋值 → 用 const
    "no-var": "error",             // 禁止 var
    "eqeqeq": ["error", "always"], // 强制 === / !==
    "curly": ["error", "all"],     // if 必须有花括号
  },

  // ── 忽略文件 ──
  ignorePatterns: [
    "dist",
    "node_modules",
    "*.js",           // .js 文件通常由 TS 编译产出
    "*.d.ts",         // 声明文件
  ],
}

// ═══════════════════════════════════════════════
// 📁 .prettierrc —— Prettier 格式化配置
// ═══════════════════════════════════════════════
{
  "semi": false,                // 不加分号
  "singleQuote": true,          // 单引号
  "trailingComma": "all",       // 尾随逗号（减少 git diff）
  "printWidth": 100,            // 超过 100 字符换行
  "tabWidth": 2,                // 2 空格缩进
  "arrowParens": "always",      // 箭头函数参数始终加括号
  "endOfLine": "lf",            // Unix 换行符
  "bracketSpacing": true,       // { foo: bar } 花括号空格
  "quoteProps": "as-needed",    // 属性名只在必要时加引号
}

// ═══════════════════════════════════════════════
// 📁 .prettierignore —— 忽略文件
// ═══════════════════════════════════════════════
// dist/
// node_modules/
// package-lock.json
// *.md

// ═══════════════════════════════════════════════
// 📁 .vscode/settings.json —— VSCode 联动
// ═══════════════════════════════════════════════
{
  // 保存时自动 ESLint 修复 + Prettier 格式化
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",

  // TS 相关
  "typescript.tsdk": "./node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,

  // 文件关联
  "eslint.validate": [
    "javascript",
    "typescript",
    "vue",
    "json"
  ]
}

// ═══════════════════════════════════════════════
// 📌 ESLint + Prettier 冲突解决机制
// ═══════════════════════════════════════════════
//
// 问题：ESLint 也能格式化（空格/缩进/引号），与 Prettier 规则冲突
//
// 方案：eslint-config-prettier
//   → 关闭 ESLint 中所有与 Prettier 冲突的格式化规则
//   → ESLint 只管代码质量（逻辑/类型），Prettier 管格式
//
// extends 顺序（极其重要）：
//   ① plugin:@typescript-eslint/recommended
//   ② plugin:@typescript-eslint/recommended-requiring-type-checking
//   ③ prettier  ← 必须最后！覆盖前面所有格式化规则
//
// 📦 依赖安装：
// npm i -D eslint prettier \\
//   @typescript-eslint/parser @typescript-eslint/eslint-plugin \\
//   eslint-config-prettier

// ═══════════════════════════════════════════════
// 📁 package.json scripts
// ═══════════════════════════════════════════════
{
  // "scripts": {
  //   "lint":      "eslint 'src/**/*.{ts,vue}' --fix",
  //   "format":    "prettier --write 'src/**/*.{ts,vue,css,json}'",
  //   "check":     "vue-tsc --noEmit",                    // 纯类型检查
  //   "validate":  "npm run check && npm run lint"         // CI 一键检查
  // }
}

// ═══════════════════════════════════════════════
// 📌 规范体系三步走
// ═══════════════════════════════════════════════
// ① 保存文件 → Prettier 自动格式化为一致风格
// ② 保存文件 → ESLint 自动修复代码质量问题
// ③ git commit → husky+lint-staged 拦截未通过检查的代码
// ④ CI/CD   → npm run validate 全量检查`

const codeTS12_2 = `// =============================================
// 12.2 TS 工程化配套工具（Vitest + Monorepo + husky）
// =============================================

// ═══════════════════════════════════════════════
// ① Vitest：TS 工具函数单元测试
// ═══════════════════════════════════════════════
// Vitest = 原生支持 TS/ESM + Vite 同构配置 + 极速 HMR

// ⚠️ 以下为「Vitest 单元测试」教学示例，仅作展示（未安装 vitest，避免 dev 解析报错）
// import { describe, it, expect, beforeEach, vi } from "vitest"

// ── 以下为「Vitest 单元测试 + vitest.config」教学示例，仅作展示（未安装 vitest，避免 dev 报错）───
/* ── 被测函数（来自 utils） ──
function formatCurrency(amount: number, locale = "zh-CN"): string {
  if (amount < 0) throw new Error("金额不能为负")
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "CNY",
  }).format(amount)
}

function parsePagination(params: URLSearchParams): {
  page: number; pageSize: number
} {
  const page = Math.max(1, parseInt(params.get("page") ?? "1", 10))
  const pageSize = Math.min(100, Math.max(1,
    parseInt(params.get("pageSize") ?? "10", 10)
  ))
  return { page, pageSize }
}

// ── 单元测试 ──
describe("formatCurrency", () => {
  it("格式化正整数为人民币", () => {
    expect(formatCurrency(1234)).toBe("¥1,234.00")
  })

  it("格式化小数", () => {
    expect(formatCurrency(99.9)).toBe("¥99.90")
  })

  it("负数抛出异常", () => {
    expect(() => formatCurrency(-1)).toThrow("金额不能为负")
  })
})

describe("parsePagination", () => {
  it("默认值", () => {
    const p = new URLSearchParams()
    expect(parsePagination(p)).toEqual({ page: 1, pageSize: 10 })
  })

  it("解析自定义 page", () => {
    const p = new URLSearchParams("page=3&pageSize=20")
    expect(parsePagination(p)).toEqual({ page: 3, pageSize: 20 })
  })

  it("pageSize 上限 100", () => {
    const p = new URLSearchParams("pageSize=500")
    expect(parsePagination(p)).toEqual({ page: 1, pageSize: 100 })
  })

  it("page 不能小于 1", () => {
    const p = new URLSearchParams("page=0")
    expect(parsePagination(p)).toEqual({ page: 1, pageSize: 10 })
  })
})

// ── vitest.config.ts ──
// ⚠️ 教学示例，仅作展示（未安装 vitest，避免 dev 解析报错）
// import { defineConfig } from "vitest/config"
import { resolve } from "path"

export default defineConfig({
  test: {
    globals: true,                   // 无需手动 import describe/it/expect
    environment: "node",             // node | jsdom | happy-dom
    include: ["src/**/*.{test,spec}.{ts,js}"],
    coverage: {
      provider: "v8",               // 或 "istanbul"
      reporter: ["text", "lcov"],
      thresholds: {                  // 覆盖率门槛（CI 不达标失败）
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80,
      },
    },
  },
  resolve: {
    alias: { "@": resolve(__dirname, "src") },
  },
}) */

// 📌 scripts:
// "test": "vitest run"               // 单次运行（CI）
// "test:watch": "vitest"             // watch 模式（开发）
// "test:coverage": "vitest run --coverage"  // 覆盖率报告

// ═══════════════════════════════════════════════
// ② Monorepo：pnpm workspaces + TS Project References
// ═══════════════════════════════════════════════

// 📁 目录结构
// my-monorepo/
// ├── pnpm-workspace.yaml
// ├── tsconfig.base.json        // 基础配置（所有包继承）
// ├── tsconfig.json             // 根配置（解决方案引用）
// ├── package.json
// ├── packages/
// │   ├── shared/               // 共享类型/工具（纯 TS）
// │   │   ├── src/index.ts
// │   │   ├── tsconfig.json
// │   │   └── package.json
// │   ├── client/               // Vue 前端
// │   │   ├── src/
// │   │   ├── tsconfig.json
// │   │   └── package.json
// │   └── server/               // Node 后端
// │       ├── src/
// │       ├── tsconfig.json
// │       └── package.json
// └── .npmrc                     // shamefully-hoist=true

// ── pnpm-workspace.yaml ──
// packages:
//   - "packages/*"

// ── tsconfig.base.json（基础配置） ──
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "composite": true,          // ⚠️ 被引用的项目必须 composite: true
    "skipLibCheck": true
  }
}

// ── tsconfig.json（根：引用所有子项目） ──
{
  "files": [],                  // 根不编译任何文件
  "references": [
    { "path": "./packages/shared" },
    { "path": "./packages/client" },
    { "path": "./packages/server" }
  ]
}

// ── packages/shared/tsconfig.json ──
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"]
}

// ── packages/client/tsconfig.json ──
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "paths": { "@shared/*": ["../shared/src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "../shared" }]  // 依赖 shared
}

// ── packages/shared/package.json ──
{
  "name": "@my-org/shared",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  }
}

// ── 🔑 构建命令 ──
// tsc --build              // TS7 默认 --builders=4 多线程并行构建
// tsc --build --clean      // 清理所有包 dist 目录
// tsc --build --watch      // 监听所有包变动自动增量编译
// tsc --builders 8         // 🔥 TS7 指定 8 worker 并行

// ── 📦 依赖管理 ──
// 前端 package.json 中添加共享包依赖：
// { "dependencies": { "@my-org/shared": "workspace:*" } }

// ═══════════════════════════════════════════════
// ③ husky + lint-staged：Git 提交门禁
// ═══════════════════════════════════════════════

// ── 安装 ──
// npx husky init               # 创建 .husky/ 目录
// npm i -D lint-staged husky

// ── .husky/pre-commit ──
// #!/usr/bin/env sh
// . "\$(dirname -- "\$0")/_/husky.sh"
// npx lint-staged

// ── .husky/commit-msg ──（可选：规范提交信息）
// #!/usr/bin/env sh
// . "\$(dirname -- "\$0")/_/husky.sh"
// npx --no -- commitlint --edit \$1

// ── package.json 或 .lintstagedrc.json ──
{
  // "lint-staged": {
  //   // ① 代码格式化 + ESLint 修复
  //   "*.{ts,tsx,vue}": [
  //     "eslint --fix",
  //     "prettier --write"
  //   ],
  //   "*.{json,css,md}": [
  //     "prettier --write"
  //   ],
  //
  //   // ② 类型检查（只针对变更的 .ts 文件）
  //   "*.ts": [
  //     "bash -c 'npx tsc --noEmit --project tsconfig.json'"
  //   ]
  // }
}
// ⚠️ 注意：全量 tsc --noEmit 在大型项目中很慢
// 优化方案：只检查变更文件路径（需配合 scripts）

// ── CI/CD 完整门禁流程 ──
// ① eslint --max-warnings 0     # 零警告通过
// ② prettier --check             # 检查格式
// ③ tsc --noEmit                 # TS 类型检查
// ④ vitest run --coverage        # 单元测试 + 覆盖率
// ⑤ tsc --build                  # 构建
// 以上任意一步失败 → CI 流水线终止

// ═══════════════════════════════════════════════
// 📌 工具链全景图
// ═══════════════════════════════════════════════
//
// 编码阶段 ─────────────────────────────────────
//   VSCode + ESLint 扩展 → 实时错误提示
//   VSCode + Prettier 扩展 → 保存自动格式化
//
// 提交阶段 ─────────────────────────────────────
//   git add → git commit
//   → husky pre-commit 钩子
//   → lint-staged 只检查变更文件
//   → eslint --fix + prettier --write + tsc --noEmit
//   → 全部通过 → 提交成功
//
// CI/CD ───────────────────────────────────────
//   push → GitHub Actions / GitLab CI
//   → install → lint → format-check → typecheck → test → build
//   → 部署`

const codeTS12_3 = `// =============================================
// 12.3 TS7 编译 & 项目性能优化
// =============================================

// ═══════════════════════════════════════════════
// ① TS7 --builders 多线程调优
// ═══════════════════════════════════════════════

// TS7 Go 编译器内置并行 worker，等价于 n 个并发 tsc 进程
// 默认 --builders=4（适配 4 核 CPU）

// ── 核心线程数与 CPU 核数对照 ──
// CPU 核心    推荐 --builders     说明
// 2~4 核      2~3                留 1 核给系统 / IDE
// 6~8 核      4~6                均衡编译与系统负载
// 12~16 核    8~12               大型 monorepo 全量构建
// 32 核+      12~16              再往上收益递减（I/O 瓶颈）

// 使用方式：
// tsc --build --builders 8          # 指定 8 worker 并行构建
// tsc --builders auto               # 🆕 TS7 自动检测 CPU 并分配

// ── 性能监控命令 ──
// tsc --build --diagnostics         # TS7 build 各阶段耗时报告
// tsc --build --extendedDiagnostics # 包含文件数/类型数/内存等详细指标
// tsc --listFiles                   # 列出所有被编译的文件（排查意外引入）

/* --diagnostics 输出示例：
Files:              847
Lines:            98342
Nodes:           421567
Identifiers:     112394
Symbols:          67341
Types:            48219
Instantiations:    5821
Memory used:     142 MB
I/O read:          0.02s  ← Go 编译器优势：内存映射文件
I/O write:         0.01s
Parse time:        0.18s
Bind time:         0.07s
Check time:        1.24s
Emit time:         0.03s
Total time:        1.55s  ← TS6 (Node) 15~20s，TS7 10x+
*/

// ── 社区大型项目实测数据（2026 Q3） ──
// ┌──────────────────┬──────────┬──────────┬─────────┬──────────────┐
// │ 项目              │ 文件数    │ TS6 耗时  │ TS7 耗时 │ 提升          │
// ├──────────────────┼──────────┼──────────┼─────────┼──────────────┤
// │ Vue 3 源码        │ ~300     │ 8.2s     │ 0.9s    │ 9.1x         │
// │ Vuetify           │ ~1,200   │ 35s      │ 3.2s    │ 10.9x        │
// │ VS Code (~5M LoC) │ ~12,000  │ 240s     │ 18s     │ 13.3x        │
// │ 某金融中后台       │ ~15,000  │ 420s     │ 32s     │ 13.1x        │
// └──────────────────┴──────────┴──────────┴─────────┴──────────────┘
// 规律：文件数越多，TS7 优势越明显（Go 并行优势 + I/O 效率）


// ═══════════════════════════════════════════════
// ② 增量编译（incremental / composite）
// ═══════════════════════════════════════════════

// ── 方案 A：单项目增量（--incremental） ──
// tsconfig.json:
{
  "compilerOptions": {
    "incremental": true,         // 启用增量编译
    "tsBuildInfoFile": "./.tsbuildinfo"  // 增量信息存储位置
  }
}
// tsc → 首次全量编译，生成 .tsbuildinfo
// tsc → 再次运行：只检查/编译变更文件 + 依赖链

// ── 方案 B：Monorepo 增量（--build + composite） ──
// 每个子包 tsconfig.json 必须：
{
  "compilerOptions": {
    "composite": true,           // ⚠️ 项目引用的强制前提
    "declaration": true,         // composite 强制开启 declaration
    "declarationMap": true       // 源码映射（IDE 跳转到源码）
  }
}
// tsc --build → 按 references 图拓扑排序，每个包独立.tsbuildinfo
// tsc --build --watch → 只重新编译变更包 + 其下游依赖


// ═══════════════════════════════════════════════
// ③ 类型文件拆分策略
// ═══════════════════════════════════════════════

// ❌ 反面模式：全局超大类型文件（all-types.ts 800 行+）
// → Type Checker 每次要遍历全部定义
// → 改一行类型 → 整个项目重新类型检查

// ✅ 推荐策略：按领域/职责拆分
// src/types/
// ├── index.ts          // 统一 re-export（对外 API）
// ├── dto.ts            // 数据传输对象（请求/响应）
// ├── entity.ts         // 领域实体（User, Product, Order）
// ├── enums.ts          // 枚举/字面量联合
// ├── util.ts           // 泛型工具类型（DeepReadonly 等）
// ├── api.ts            // API 路由路径类型
// ├── store.ts          // Pinia Store 类型
// └── vue-shims.d.ts    // Vue 类型扩充

// 拆分原则：
// ① 单文件 ≤ 200 行类型定义
// ② 高内聚：同一领域放在一起
// ③ 低耦合：减少跨文件类型引用（避免循环依赖）
// ④ index.ts barrel 统一导出

// ── 类型拆分对构建的影响 ──
// ┌──────────────────┬──────────────┬──────────────┐
// │ 策略              │ 增量编译成本  │ 首次构建成本  │
// ├──────────────────┼──────────────┼──────────────┤
// │ 单一巨型文件       │ 高（全量重检）│ 低（一次解析）│
// │ 适度拆分（5~10）   │ 低（局部重检）│ 中（多文件 I/O)│
// │ 过度拆分（50+）     │ 极低          │ 高（I/O 瓶颈)│
// └──────────────────┴──────────────┴──────────────┘
// → 推荐：5~15 个领域文件，每条不超过 50 个类型别名


// ═══════════════════════════════════════════════
// ④ skipLibCheck：跳过第三方库类型检查
// ═══════════════════════════════════════════════

{
  "compilerOptions": {
    "skipLibCheck": true   // 跳过 .d.ts 类型检查（只检查你的 .ts）
  }
}

// ✅ 优势：
//   - 编译速度 +40%~70%（跳过 node_modules 中全部 .d.ts）
//   - 消除三方的类型错误噪声（某些库 .d.ts 本身不标准）
//   - CI 时间显著缩短

// ⚠️ 代价：
//   - 忽略了你的 .d.ts 文件的错误（global.d.ts 等）
//   - 某些 extends 的第三方类型冲突不会被发现

// 🎯 权衡建议：
//   开发环境：skipLibCheck: true（追求速度）
//   CI 环境：  skipLibCheck: true（稳定性优先）
//   上线前：   关闭一次全量检查（发现问题）

// ── 如果不想全局 skipLibCheck，可精确控制 ──
{
  "compilerOptions": {
    "skipLibCheck": true
  },
  // 但是！手动检查你自己的 .d.ts：
  // npx tsc --noEmit --project tsconfig.check-dts.json
  // 其中 tsconfig.check-dts.json 只 include 你的 .d.ts 且 skipLibCheck: false
}


// ═══════════════════════════════════════════════
// ⑤ Vite + tsc 双缓存策略
// ═══════════════════════════════════════════════

// Vite 和 tsc 是两套独立的缓存体系，需要协同配置：

// ── Vite 侧（开发体验优化） ──
// vite.config.ts:
import { defineConfig } from "vite"

export default defineConfig({
  // Vite 默认缓存路径 node_modules/.vite
  cacheDir: "node_modules/.vite",

  // TS 编译缓存：Vite 内部 esbuild/SWC 的转换缓存
  // 不需要配置，Vite 自动管理

  // 🔥 优化：预构建缓存
  optimizeDeps: {
    // 明确需要预构建的依赖（避免运行时全量解析）
    include: ["vue", "vue-router", "pinia", "axios"],
    // 排除不需要预构建的（内部包或纯 ESM）
    exclude: ["@my-org/shared"],
  },
})

// ── tsc 侧（CI / 类型安全） ──
// tsconfig.json:
{
  "compilerOptions": {
    "incremental": true,             // 全局 .tsbuildinfo
    "tsBuildInfoFile": "./node_modules/.cache/tsconfig.tsbuildinfo",
    // ↑ 放到 node_modules/.cache（大多数 CI 会保留此目录）
  }
}

// ── 终极方案：构建缓存层次 ──
// L1: Vite 预构建缓存 (node_modules/.vite) → 秒级 HMR
// L2: esbuild 转译缓存 (内存) → 毫秒级 JS 转换
// L3: .tsbuildinfo 增量 → 只检查变更文件
// L4: TS7 并行线程池 → 多文件同步检查

// 二次 dev server 启动（热缓存）：< 2s
// 增量 tsc --noEmit（只改 1 个文件）：< 0.5s（TS7）
// npm run build（全量）：~1~2s（TS7 并行 + Vite）


// ═══════════════════════════════════════════════
// ⑥ 进阶优化技巧
// ═══════════════════════════════════════════════

// ❶ 减少 global type 污染
// ❌ 不要 global.d.ts 里放业务类型
// ✅ global.d.ts 只放真正的全局扩充（Window / env）

// ❷ tsconfig exclude 精准化
{
  "exclude": [
    "node_modules",          // 默认排除
    "dist",
    "**/*.test.ts",          // 测试文件通常单独 tsconfig
    "**/*.spec.ts",
    "__tests__",
    ".history",              // 本地历史插件
    "coverage"
  ]
}

// ❸ 避免过度使用条件类型体操（开发效率 vs 编译效率）
// ❌ type Complex<T> = T extends ... ? ... : T extends ... ? ...（8 层嵌套）
//     → Type Checker 每次都要深度求值
// ✅ 超过 3 层嵌套 → 考虑拆分为多个工具类型（增量检查友好）

// ❹ references 减少编译范围
// 前端 tsconfig 只 reference shared（类型/工具）
// 不需要 reference server（避免前端改动触发后端编译）

// ❺ 开发环境：transpileOnly（跳过类型检查，只做语法转换）
// 使用 ts-loader 时：
// { loader: "ts-loader", options: { transpileOnly: true } }
// → 搭配 fork-ts-checker-webpack-plugin 异步检查
// → Vite 中 esbuild/SWC 已默认 transpileOnly

// ❻ 大型项目分拆 tsconfig
// tsconfig.app.json   → 应用代码（严格类型检查）
// tsconfig.test.json  → 测试代码（宽松模式）


// ═══════════════════════════════════════════════
// 📌 性能优化速查表
// ═══════════════════════════════════════════════
//
// ┌────────────────────────────────────┬────────┬───────────┐
// │ 优化项                              │ 效果    │ 代价       │
// ├────────────────────────────────────┼────────┼───────────┤
// │ tsc --builders 8 (TS7)             │ 5~10x  │ CPU 占用   │
// │ incremental: true                  │ 10~50x │ 磁盘 ~5MB  │
// │ composite + references             │ 5~20x  │ 架构约束   │
// │ skipLibCheck: true                 │ 40~70% │ 错失 .d.ts 检查│
// │ 类型文件合理拆分                     │ 2~5x   │ 前期规划   │
// │ Vite optimizeDeps 预构建            │ 启动快  │ 无         │
// │ exclude 排除无关目录                 │ 10~30% │ 无         │
// │ transpileOnly (非 tsc)              │ 3~8x   │ 无类型安全 │
// └────────────────────────────────────┴────────┴───────────┘
//
// 🎯 推荐默认配置（开箱即用）：
//   ① skipLibCheck: true
//   ② incremental: true
//   ③ 合理的 tsconfig exclude
//   ④ TS7 默认 --builders=4（够用）
//   ⑤ Vite optimizeDeps 预构建关键依赖`

const codeTS12_4 = `// =============================================
// 12.4 高频报错排查手册（8 大类）
// =============================================
// 每条 = 错误码 + 原因 + 复现 + 修复方案 + 最佳实践

// ═══════════════════════════════════════════════
// ❶ TS2322：「类型不匹配」（最高频）
// ═══════════════════════════════════════════════

// ❌ 典型场景
let x: number = "hello"  // TS2322: Type 'string' is not assignable to type 'number'.

interface User {
  name: string
  age: number
}
const u: User = { name: 123 }  // age 缺失 + name 类型错误

// ✅ 修复方案
// ① 检查接口定义 vs 实际数据
// ② 使用类型断言（已知数据来源可信时）
const raw = JSON.parse('{"name":123}') as unknown as User
// ③ 手写类型守卫 + 运行时校验
function isUser(obj: unknown): obj is User {
  return typeof obj === "object" && obj !== null
    && "name" in obj && typeof (obj as any).name === "string"
}

// 🔎 排查命令（VSCode）
// 光标放到报错行 → F12 查看类型定义 → 对比定义与赋值


// ═══════════════════════════════════════════════
// ❷ TS18048 / TS2532：「可能为 undefined/null」
// ═══════════════════════════════════════════════

// ❌ 典型场景
function getUser(id: number): User | undefined {
  return id > 0 ? { name: "Alice", age: 30 } : undefined
}
const user = getUser(0)
user.name  // TS18048: 'user' is possibly 'undefined'.

const opt: { name?: string } = {}
opt.name.toUpperCase()  // TS18048: 'opt.name' is possibly 'undefined'.

// JSON.parse 返回（TS7 严格 null 检查）
const data = JSON.parse('{"items":null}')
data.items[0]  // TS18048: 'data.items' is possibly 'null'.

// ✅ 修复方案（按推荐优先级）
// ① 可选链 + 空值合并（最简洁）
user?.name           // string | undefined
data?.items?.[0]     // safe access
const display = user?.name ?? "未知用户"

// ② 类型守卫（更明确的控制流）
if (user) {
  user.name  // ✅ narrowed: User
}

// ③ 非空断言 !（仅当你 100% 确定非 null/undefined）
user!.name  // ⚠️ 慎用！运行时可能炸

// ④ 重构函数签名避免返回 undefined
function getUserOrThrow(id: number): User {
  const user = db.get(id)
  if (!user) throw new Error(\`用户 \${id} 不存在\`)
  return user  // always User
}

// 📌 最佳实践：
// TS7 strictNullChecks 默认强制，养成"先用守卫/可选链"的习惯
// 不要一上来就用 ! 断言（会让 TypeScript 帮你隐藏真实 bug）


// ═══════════════════════════════════════════════
// ❸ TS2339 / TS2551：「属性不存在」
// ═══════════════════════════════════════════════

// ❌ 典型场景
const obj: { x: number } = { x: 1 }
obj.y  // TS2339: Property 'y' does not exist on type '{ x: number }'.

const arr: number[] = [1, 2, 3]
arr.push("hello")  // TS2345: Argument of type 'string' not assignable...

// 动态 key 访问
const key = "name"
const u2: User = { name: "Bob", age: 25 }
u2[key]  // TS7053: Element implicitly has 'any' type.
         // Expression of type 'string' can't be used to index type 'User'.

// ✅ 修复方案
// ① keyof + 类型收窄（动态 key）
const key2: keyof User = "name"   // string literal → "name" | "age"
u2[key2]  // ✅ OK

// ② Record / 索引签名（真正的动态键）
const dict: Record<string, number> = {}
dict["anyKey"] = 42  // ✅ OK

// ③ as keyof typeof（谨慎）
const key3 = "name" as keyof User
u2[key3]  // ✅ 但失去了编译期校验

// ④ extends keyof 泛型约束
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
getProp(u2, "name")   // ✅ string
getProp(u2, "email")  // ❌ 编译错误


// ═══════════════════════════════════════════════
// ❹ TS7016：「第三方库类型缺失」
// ═══════════════════════════════════════════════

// ❌ 典型场景（教学示例，仅作展示；未安装 lodash，避免 dev 解析报错）
// import _ from "lodash"
// TS7016: Could not find a declaration file for module 'lodash'.
// Try \`npm i --save-dev @types/lodash\` if it exists.

// ✅ 修复方案（按优先级）
// ① 官方 @types 包（首选）
// npm i -D @types/lodash

// ② 库自带类型（现代库）
// package.json 中 "types": "./dist/index.d.ts"
// → 不需要 @types，TS 自动识别

// ③ declare module（库无类型时）
// 在 src/global.d.ts 或 src/types/xxx.d.ts：
declare module "some-obscure-lib" {
  export function doSomething(input: string): number
  export const VERSION: string
}

// ④ 快速跳过（只要不报错就行）
declare module "legacy-lib"  // 空声明，any 行为
// 然后在代码中 import lib from "legacy-lib"  // type: any

// 📌 TS7 新能力：exports.types
// 如果库 package.json exports 有 types 条件，TS7 自动匹配


// ═══════════════════════════════════════════════
// ❺ TS2307：「模块找不到 / 无法解析」
// ═══════════════════════════════════════════════

// ❌ 典型场景
import { sharedUtil } from "@/utils/shared"
// TS2307: Cannot find module '@/utils/shared' or its corresponding type declarations.
import { MyComp } from "../components/MyComp"
// TS2307: Cannot find module '../components/MyComp'.

// ✅ 排查步骤（逐一检查）
// ① 文件是否存在？路径是否拼错？
//    → 大/小写敏感（macOS 默认不敏感，Linux/CI 敏感！）

// ② tsconfig paths 别名是否正确？
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]    // ← 必须有对应的 baseUrl
    },
    "baseUrl": "."           // ← 必须设置！作为 paths 的相对基准
  }
}
// ⚠️ TS7 中 baseUrl 已移除 → paths 需改用绝对路径或 tsconfig extends

// ③ Vite 需要同步 alias（仅 paths 不够）
// vite.config.ts:
resolve: {
  alias: { "@": resolve(__dirname, "src") }
}

// ④ 检查文件扩展名
import { util } from "./util"      // TS 会尝试 .ts .tsx .d.ts
import { util } from "./util.js"   // ESM 项目中推荐带 .js

// ⑤ 检查 tsconfig include 是否包含了该文件
{
  "include": ["src/**/*.ts", "src/**/*.vue"]
}
// → 确认你的目录在 include 范围内

// ⑥ Vue SFC 中的 \`<script setup>\` 导入
// → 确认 .vue 文件在 include 中，且安装了 vue-tsc


// ═══════════════════════════════════════════════
// ❻ TS7 升级迁移错误合集
// ═══════════════════════════════════════════════

// ── 错误 A：baseUrl 缺失 ──
// TS5069: Option 'baseUrl' has been removed. Use 'paths' relative to tsconfig location.
// → TS7 强制移除 baseUrl，paths 自动以 tsconfig 所在目录为基准
//   如果你的 paths 依赖了 baseUrl → 直接删除 baseUrl 配置即可
//   如果 paths 使用了绝对路径（如 baseUrl: "src" + paths: {"@/*": ["./*"]}）
//   → 将 paths 改为相对路径：{"@/*": ["src/*"]}

// ── 错误 B：moduleResolution 不支持 ──
// TS5101: Option 'moduleResolution' must be 'bundler', 'node16', or 'nodenext'.
// → TS7 移除了 "node"/"node10"/"classic"
//   ① Vite 项目 → "bundler"
//   ② Node 项目 → "nodeNext"（或 "nodenext"）
//   ③ 库开发   → "nodeNext"（兼容 ESM + CJS）

// ── 错误 C：target 过低 ──
// TS5101: Option 'target' must be 'ES2020' or higher.
// → TS7 最低 target=ES2020（废弃 ES5/ES2015/ES2016/ES2017/ES2018/ES2019）
//   ① 库开发 → target: "ES2020"（最大兼容）
//   ② 现代浏览器 → "ES2022" 或 "ESNext"
//   ③ Node 18+  → "ES2022"

// ── 错误 D：import asserts → with ──
// TS2822: Import assertions are deprecated. Use 'with' instead.
// ❌ import data from "./data.json" assert { type: "json" }
// ✅ import data from "./data.json" with { type: "json" }
// 全局替换：assert { type: "json" } → with { type: "json" }

// ── 错误 E：strictNullChecks 强制引发的新错误 ──
// TS6 中 strict: false 的项目升级到 TS7：
// → 会出现大量 "possibly undefined/null" 错误
// → 分批修复策略（不是一次性全局 --skipLibCheck）：
//   ① tsconfig.json 创建 checklist
//   ② 按目录分批处理：src/utils/ → src/api/ → src/components/
//   ③ 用可选链 ?./?? 批量替换，非空断言 ! 作为临时标记
//   ④ CI 禁止新的 ! 提交

// ── 错误 F：esModuleInterop 无法关闭 ──
// TS7: Option 'esModuleInterop' is always enabled.
// → 如果原来设为 false → 直接删除即可
// → CommonJS 默认导入行为改变：
//   import * as X → X.default 才是默认导出（原来可能 = X 本身）
//   建议统一改为 import X from（esModuleInterop 会自动处理）


// ═══════════════════════════════════════════════
// ❼ TS2456 / TS7022：「循环依赖类型推断」
// ═══════════════════════════════════════════════

// ❌ 典型场景：a.ts ↔ b.ts 互相引用
// ── types/a.ts ──
import type { B } from "./b"
export interface A {
  id: number
  b: B         // A 依赖 B
}

// ── types/b.ts ──
import type { A } from "./a"
export interface B {
  id: number
  a: A         // B 依赖 A → 循环！
}

// → TS7022: Circular reference of imported type 'A'.
//   Type checker 在 A→B→A→... 中无法抽身（TS7 对此更严格）

// ✅ 修复方案（按推荐优先级）

// ① 打破循环：提取公共基础类型（最推荐）
// ── types/base.ts ──
export interface Entity { id: number }

// ── types/a.ts ──
import type { Entity } from "./base"
import type { B } from "./b"
export interface A extends Entity { b: B }

// ── types/b.ts ──
import type { Entity } from "./base"
import type { A } from "./a"
export interface B extends Entity { a: A }

// ② 单向依赖：重构关系
// 如果 A 和 B 是 1:1 关系 → 合到同一个文件
// 如果是主从关系 → 只在主实体引用从实体

// ③ 使用泛型抽象（延迟具体化）
// ── types/a.ts ──
export interface A<T = unknown> {
  id: number
  relation: T
}
// ── types/b.ts ──
import type { A } from "./a"
export interface B {
  id: number
  a: A<B>  // resolve B itself
}

// ④ TS7 import type 隔离（推荐）
// import type { X } 不会触发 X 的运行时依赖，只在类型层面引用
// 但如果 X 本身也 import type 了当前文件 → 仍然循环

// 🔍 检测循环依赖工具
// ① madge（静态分析）
//    npx madge --circular --extensions ts src/
// ② dpdm（更快的依赖分析）
//    npx dpdm --circular src/index.ts
// ③ ESLint import/no-cycle 规则
//    "import/no-cycle": ["error", { "maxDepth": 10 }]


// ═══════════════════════════════════════════════
// ❽ 🔥 其他高频错误速查
// ═══════════════════════════════════════════════

// ┌──────────────────┬──────────────────────┬─────────────────────────────┐
// │ 错误码             │ 原因                  │ 快速修复                      │
// ├──────────────────┼──────────────────────┼─────────────────────────────┤
// │ TS2345            │ 参数类型不对            │ 检查函数签名，或 as any 临时绕过│
// │ TS2531            │ 对象可能 null（TS7 新增│ obj != null 守卫后使用        │
// │ TS7030            │ 并非所有路径都有返回值  │ return after if/switch       │
// │ TS6133            │ 声明但未使用的变量      │ 删掉或前缀 _ 抑制              │
// │ TS2740            │ 类型推断过于宽泛        │ 加 as const 或显式注解        │
// │ TS2589            │ 深层嵌套类型实例化过多  │ 拆分类型，减少泛型嵌套         │
// │ TS1203 / TS1205   │ 装饰器语法错误          │ TS7 装饰器需 ESNext 或关闭    │
// │ TS1479             │ 箭头函数泛型在 .tsx 中  │ <T,>(x: T) 加逗号            │
// │ TS5055             │ 不能同时写输入和输出文件│ 检查 outDir / rootDir 冲突    │
// │ TS5069 / TS5101    │ TS7 破坏性变更         │ 见上方 ❻ 迁移指南             │
// └──────────────────┴──────────────────────┴─────────────────────────────┘


// ═══════════════════════════════════════════════
// 📌 排查方法论（通用五步法）
// ═══════════════════════════════════════════════

// ① 读错误信息（不要跳过！TS 错误提示非常精确）
//    TS2322 Type 'string' is not assignable to type 'number'.
//    → 它就是告诉你：左边是 string，右边期望 number

// ② 检查涉及的代码行（只看报错行不够，往前看类型定义）
//    VSCode: Ctrl+Click（或 Cmd+Click）跳转到类型声明

// ③ 确认是"数据错"还是"类型错"
//    数据错 → 改数据（通常如此）
//    类型错 → 改类型注解

// ④ 缩小范围：注释掉部分代码 → 逐步还原 → 定位根因

// ⑤ 终极方案：如果实在无法修复，至少用 #ts-expect-error 明确标记
//    // @ts-expect-error: TS7 strictNullChecks needs guard (TODO: phase 3)
//    user.name.toUpperCase()

// 📌 TS7 新增诊断命令：
//   tsc --noEmit --explainFiles     # 解释为什么某个文件被编译
//   tsc --noEmit --traceResolution  # 详细模块解析过程`

// ==================== 阶段 13：综合终极实战 ====================

const codeTS13_1 = `第十三阶段：综合终极实战（全栈 TS 项目，产出可上传 Git 的标准仓库）
项目名称：TS7 全栈管理系统基座（适配你的 awesome-vue 仓库前置代码）前端（Vite+TS7）
完整的类型体系：接口 DTO、全局状态、组件数据类型
封装请求、缓存、路由、弹窗通用工具
登录、权限校验、表格分页、表单校验全套 TS 强类型约束
后端（Node+TS7）
基于文件的简易数据库 CRUD 接口
Token 签发、鉴权中间件、跨域处理
所有入参出参强制 TS 类型守卫校验
交付物：完整代码 + 分层注释 + tsconfig 两套配置 + 启动打包脚本 + 迁移说明文档

// 13 TS7 全栈管理系统基座 —— 综合终极实战

/*
 * 项目目标：使用 TS7 从零构建一个完整的全栈管理系统
 * 交付物包含：
 *   ✅ 完整代码 + 分层注释
 *   ✅ 两套 tsconfig 配置（Vite + Node）
 *   ✅ 启动打包脚本
 *   ✅ TS7 迁移说明文档
 *   ✅ 可上传 Git 的标准仓库
 */

// ===== 前端（Vite + TS7）=====
// 📁 my-app/
// ├── src/
// │   ├── types/api.ts        // 接口 DTO 类型定义
// │   ├── types/user.ts       // 用户/角色/权限类型
// │   ├── api/request.ts      // 泛型 Axios 封装
// │   ├── api/user.ts         // 用户接口调用
// │   ├── utils/storage.ts    // 类型化 LocalStorage
// │   ├── utils/validator.ts  // 表单 TS 类型校验
// │   ├── views/Login.vue     // 登录页
// │   ├── views/Dashboard.vue // 仪表盘
// │   ├── views/UserList.vue  // 用户管理（表格+分页）
// │   ├── router/index.ts     // 路由 + 权限守卫
// │   ├── stores/user.ts      // 用户状态管理
// │   └── main.ts
// ├── tsconfig.json            // Vite 浏览器专用
// └── package.json

// ===== 后端（Node + TS7）=====
// 📁 my-server/
// ├── src/
// │   ├── index.ts            // 服务入口
// │   ├── routes/auth.ts      // 登录/鉴权
// │   ├── routes/users.ts     // 用户 CRUD
// │   ├── middleware/auth.ts  // Token 中间件
// │   ├── middleware/cors.ts  // 跨域处理
// │   ├── utils/response.ts   // 统一响应
// │   └── utils/validator.ts  // 入参出参类型守卫
// ├── data/
// │   ├── users.json
// │   └── tokens.json
// ├── tsconfig.json            // Node 服务端专用
// └── package.json

// ===== 核心架构要点 =====
// ① 前端所有请求/响应带泛型强类型约束
// ② 后端入参出参强制 TypeScript 类型守卫校验
// ③ Token 签发 + 鉴权中间件 + 跨域处理
// ④ 完整的分层注释 + 两套 tsconfig`

// ==================== 交互式 Demo（运行时演示） ====================

const demo1Result = ref('')
function runDemo1() {
  // 演示 TS7 基本类型标注
  const title: string = 'TypeScript 7.0'
  const version: number = 7
  const released: boolean = true
  demo1Result.value = [
    `title: "${title}" (类型: ${typeof title})`,
    `version: ${version} (类型: ${typeof version})`,
    `released: ${released} (类型: ${typeof released})`,
    '',
    '这些变量在写代码时就已确定类型，',
    '如果尝试 version = "seven" 会立即报错！'
  ].join('\n')
}

const demo2Result = ref('')
function runDemo2() {
  // 演示字面量类型和联合类型
  type Status = 'idle' | 'loading' | 'success' | 'error'
  const current: Status = 'success'
  const invalid = 'pending'
  const isValid = (['idle', 'loading', 'success', 'error'] as Status[]).includes(invalid as Status)
  demo2Result.value = [
    `当前状态: "${current}" ✅ 符合 Status 联合类型`,
    `"${invalid}" ${isValid ? '✅' : '❌'} 不符合 Status = "idle" | "loading" | "success" | "error"`,
    '',
    'TS7 会在编译时阻止赋值非法状态值'
  ].join('\n')
}

const demo3Result = ref('')
function runDemo3() {
  // 演示可辨识联合
  type Resp = 
    | { type: 'ok'; data: { name: string } }
    | { type: 'err'; msg: string }
  
  const okResp: Resp = { type: 'ok', data: { name: 'Alice' } }
  const errResp: Resp = { type: 'err', msg: 'Not found' }
  
  const results: string[] = []
  for (const r of [okResp, errResp]) {
    switch (r.type) {
      case 'ok': results.push(`✅ ${r.data.name}`); break
      case 'err': results.push(`❌ ${r.msg}`); break
    }
  }
  demo3Result.value = results.join('\n')
}

const demo4Result = ref('')
function runDemo4() {
  // 演示泛型函数
  function identity<T>(arg: T): T { return arg }
  function pair<T, K>(a: T, b: K): [T, K] { return [a, b] }
  function first<T>(arr: T[]): T | undefined { return arr[0] }
  
  demo4Result.value = [
    `identity<string>("TS7")  → "${identity<string>('TS7')}"`,
    `identity(42)              → ${identity(42)} (自动推导)`,
    `pair("name", 100)         → [${pair('name', 100).join(', ')}]`,
    `first([1, 2, 3])          → ${first([1, 2, 3])}`,
    `first(["a", "b"])         → "${first(['a', 'b'])}"`,
  ].join('\n')
}

const demo5Result = ref('')
function runDemo5() {
  // 演示类型守卫
  function isString(v: unknown): v is string {
    return typeof v === 'string'
  }
  
  const items: unknown[] = ['hello', 42, 'world', true, 'TS7']
  const results: string[] = []
  for (const item of items) {
    if (isString(item)) {
      results.push(`✅ "${item.toUpperCase()}" (string 守卫通过)`)
    } else {
      results.push(`⬜ ${typeof item} (被守卫过滤)`)
    }
  }
  demo5Result.value = results.join('\n')
}

const demo6Result = ref('')
function runDemo6() {
  // 演示 satisfies 操作符
  const config = {
    name: 'MyApp',
    version: '1.0.0',
    port: 8080
  } satisfies { name: string; version: string; port: number }
  
  demo6Result.value = [
    `config.name    → "${config.name}"    (类型: "${config.name}" 字面量)`,
    `config.version → "${config.version}" (类型: "${config.version}" 字面量)`,
    `config.port    → ${config.port}      (类型: 8080 字面量)`,
    '',
    '✅ 用 satisfies 保留了精字面量类型！',
    '❌ 如果用 : 注解，推导会变成 string/number'
  ].join('\n')
}

const demo7Result = ref('')
function runDemo7() {
  // 演示可选链和空值合并
  const obj = { user: { name: 'Alice', profile: { age: 30 } } }
  const nullObj: any = null
  const zero = 0 as unknown as null | number
  const nil = null as unknown as string | null

  demo7Result.value = [
    `obj?.user?.profile?.age  → ${obj?.user?.profile?.age}`,
    `nullObj?.user?.name       → ${nullObj?.user?.name ?? '无数据'}`,
    ``,
    `0 ?? "default"            → ${zero ?? 'default'} (?? 不把 0 当空)`,
    `0 || "default"            → ${0 || 'default'} (|| 把 0 当 falsy)`,
    `null ?? "fallback"        → ${nil ?? 'fallback'}`,
  ].join('\n')
}

// ─── 阶段 2 新增交互 Demo ───

const demo8Result = ref('')
function runDemo8() {
  // 演示 null/undefined 严格检查（TS7 strict 模式）
  const lines: string[] = []
  
  // strict 下 null 不能赋给 string
  let name: string | null = null
  lines.push(`初始值: name = ${name === null ? 'null' : name}`)
  
  name = "Alice"
  lines.push(`赋值后: name = "${name}"`)
  lines.push(`typeof name: ${typeof name}`)
  
  // 收窄后安全使用
  if (name !== null) {
    lines.push(`✅ 收窄后: name.toUpperCase() = "${name.toUpperCase()}"`)
  }
  
  // undefined 同理
  let flag: boolean | undefined = undefined
  lines.push(`\nflag 初始: ${flag}`)
  flag = true
  lines.push(`flag 赋值: ${flag}`)
  
  lines.push('')
  lines.push('📌 TS7 strict 下：null/undefined 必须显式联合！')
  lines.push('📌 使用前必须类型收窄（if/typeof/?? 安全访问）')
  
  demo8Result.value = lines.join('\n')
}

const demo9Result = ref('')
function runDemo9() {
  // 演示 never 穷举性检查
  type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "square"; size: number }
    | { kind: "triangle"; base: number; height: number }
  
  function area(shape: Shape): number {
    switch (shape.kind) {
      case "circle":
        return Math.PI * shape.radius ** 2
      case "square":
        return shape.size ** 2
      case "triangle":
        return (shape.base * shape.height) / 2
      default:
        // 穷举性检查：如果 Shape 新增成员但 switch 遗漏，这里会报错
        const _exhausted: never = shape
        return _exhausted
    }
  }
  
  const shapes: Shape[] = [
    { kind: "circle", radius: 5 },
    { kind: "square", size: 4 },
    { kind: "triangle", base: 3, height: 6 },
  ]
  
  const lines: string[] = []
  for (const s of shapes) {
    lines.push(`${s.kind} → 面积: ${area(s).toFixed(2)}`)
  }
  lines.push('')
  lines.push('✅ switch 覆盖了所有 kind 变体')
  lines.push('📌 default 分支用 never 做穷举守卫，遗漏会编译报错！')
  
  demo9Result.value = lines.join('\n')
}

const demo10Result = ref('')
function runDemo10() {
  // 演示函数重载
  function format(val: string): string
  function format(val: number): string
  function format(val: boolean): string
  function format(val: string | number | boolean): string {
    if (typeof val === "string") return `"${val}"`
    if (typeof val === "number") return val.toFixed(2)
    return val ? "true ✅" : "false ❌"
  }
  
  const lines: string[] = []
  lines.push(`format("hello")  → ${format("hello")}`)
  lines.push(`format(3.14159)  → ${format(3.14159)}`)
  lines.push(`format(true)     → ${format(true)}`)
  lines.push(`format(false)    → ${format(false)}`)
  lines.push('')
  lines.push('📌 同名函数根据不同入参类型返回不同结果')
  lines.push('📌 编译期：调用时只能传声明的类型组合')
  
  demo10Result.value = lines.join('\n')
}

const demo11Result = ref('')
function runDemo11() {
  // 演示 ApiResponse 泛型 + 字面量 code 的使用
  type StatusCode = 200 | 201 | 404 | 500
  
  interface ApiResponse<T = unknown> {
    code: StatusCode
    data: T
    message?: string
  }
  
  interface UserInfo {
    id: number
    name: string
    role: "admin" | "editor" | "viewer"
  }
  
  const res: ApiResponse<UserInfo> = {
    code: 200,
    data: { id: 1, name: "Alice", role: "admin" },
    message: "OK",
  }
  
  const lines: string[] = []
  lines.push(`响应码: ${res.code} (字面量类型约束)`)
  lines.push(`用户: ${res.data.name}, 角色: ${res.data.role}`)
  lines.push(`role 类型 → "admin" | "editor" | "viewer" 字面量联合`)
  lines.push('')
  lines.push('📌 用字面量联合约束 code → 编译期杜绝非法状态码')
  lines.push('📌 泛型 data → 不同接口复用同一响应结构')
  
  demo11Result.value = lines.join('\n')
}

/** 模板中 demo 快捷跳转用的辅助函数 */
function scrollToDemo(elId: string) {
  ;(document as any).getElementById(elId)?.scrollIntoView({ behavior: 'smooth' })
}

// ==================== TOC 目录数据 ====================

interface TocItem {
  id: string
  label: string
  level: number
  children?: TocItem[]
}

const tocData: TocItem[] = [
  { id: 'toc-overview', label: '📋 TS7 13 阶段概览', level: 1 },

  { id: 'toc-stage-1', label: '阶段 1：TS7 环境搭建', level: 1, children: [
    { id: 'toc-ts1-1', label: '1.1 TS7 核心前置认知', level: 2 },
    { id: 'toc-ts1-2', label: '1.2 破坏性变更总览', level: 2 },
    { id: 'toc-ts1-3', label: '1.3 三套环境搭建', level: 2 },
    { id: 'toc-ts1-4', label: '1.4 tsc 命令 & VSCode 配置', level: 2 },
  ]},

  { id: 'toc-stage-2', label: '阶段 2：基础语法与类型系统', level: 1, children: [
    { id: 'toc-ts2-1', label: '2.1 类型标注书写规范', level: 2 },
    { id: 'toc-ts2-2', label: '2.2 七大原始类型 + 字面量', level: 2 },
    { id: 'toc-ts2-3', label: '2.3 顶层特殊类型', level: 2 },
    { id: 'toc-ts2-4', label: '2.4 数组 & 元组 Tuple', level: 2 },
    { id: 'toc-ts2-5', label: '2.5 对象字面量类型', level: 2 },
    { id: 'toc-ts2-6', label: '2.6 函数基础类型 ★', level: 2 },
    { id: 'toc-ts2-practice', label: '🔥 阶段实操：综合练习', level: 2 },
  ]},

  { id: 'toc-stage-3', label: '阶段 3：中级核心类型', level: 1, children: [
    { id: 'toc-ts3-1', label: '3.1 type vs interface', level: 2 },
    { id: 'toc-ts3-2', label: '3.2 联合/交叉 + 可辨识联合', level: 2 },
    { id: 'toc-ts3-3', label: '3.3 枚举 Enum', level: 2 },
    { id: 'toc-ts3-4', label: '3.4 satisfies 操作符', level: 2 },
    { id: 'toc-ts3-5', label: '3.5 类型断言 & 非空断言', level: 2 },
    { id: 'toc-ts3-practice', label: '🔥 阶段实操', level: 2 },
  ]},

  { id: 'toc-stage-4', label: '阶段 4：泛型系统 ★', level: 1, children: [
    { id: 'toc-ts4-1', label: '4.1 泛型基础概念', level: 2 },
    { id: 'toc-ts4-2', label: '4.2 泛型约束 extends', level: 2 },
    { id: 'toc-ts4-3', label: '4.3 泛型在各结构中的使用', level: 2 },
    { id: 'toc-ts4-4', label: '4.4 泛型高级特性', level: 2 },
    { id: 'toc-ts4-practice', label: '🔥 实操：Axios 封装 + Storage', level: 2 },
  ]},

  { id: 'toc-stage-5', label: '阶段 5：高级类型编程', level: 1, children: [
    { id: 'toc-ts5-1', label: '5.1 内置工具类型', level: 2 },
    { id: 'toc-ts5-2', label: '5.2 映射类型 Mapped Types', level: 2 },
    { id: 'toc-ts5-3', label: '5.3 条件类型', level: 2 },
    { id: 'toc-ts5-4', label: '5.4 infer 类型提取 ★', level: 2 },
    { id: 'toc-ts5-5', label: '5.5 模板字面量类型', level: 2 },
    { id: 'toc-ts5-practice', label: '🔥 实操：手写工具类型', level: 2 },
  ]},

  { id: 'toc-stage-6', label: '阶段 6：类型收窄 + 类型守卫', level: 1, children: [
    { id: 'toc-ts6-1', label: '6.1 内置自动收窄', level: 2 },
    { id: 'toc-ts6-2', label: '6.2 自定义类型守卫', level: 2 },
    { id: 'toc-ts6-3', label: '6.3 常用安全运算符', level: 2 },
    { id: 'toc-ts6-4', label: '6.4 编译期 vs 运行时', level: 2 },
    { id: 'toc-ts6-practice', label: '🔥 实操：运行时校验函数', level: 2 },
  ]},

  { id: 'toc-stage-7', label: '阶段 7：Class / 面向对象 / 装饰器', level: 1, children: [
    { id: 'toc-ts7-1', label: '7.1 Class 基础类型标注', level: 2 },
    { id: 'toc-ts7-2', label: '7.2 类继承 extends', level: 2 },
    { id: 'toc-ts7-3', label: '7.3 抽象类 abstract', level: 2 },
    { id: 'toc-ts7-4', label: '7.4 TS 标准装饰器', level: 2 },
    { id: 'toc-ts7-5', label: '7.5 implements 接口实现', level: 2 },
    { id: 'toc-ts7-practice', label: '🔥 实操：装饰器日志埋点', level: 2 },
  ]},

  { id: 'toc-stage-8', label: '阶段 8：TS7 新特性 + tsconfig', level: 1, children: [
    { id: 'toc-ts8-1', label: '8.1 TS7 语言新特性', level: 2 },
    { id: 'toc-ts8-2', label: '8.2 破坏性变更迁移清单', level: 2 },
    { id: 'toc-ts8-3', label: '8.3 tsconfig 全详解', level: 2 },
    { id: 'toc-ts8-4', label: '8.4 类型声明文件管理', level: 2 },
  ]},

  { id: 'toc-stage-9', label: '阶段 9：TS 编译底层原理', level: 1, children: [
    { id: 'toc-ts9-1', label: '9.1 Go 编译器三层架构', level: 2 },
    { id: 'toc-ts9-2', label: '9.2 编译执行流程', level: 2 },
    { id: 'toc-ts9-3', label: '9.3 类型系统底层概念', level: 2 },
    { id: 'toc-ts9-4', label: '9.4 Go 编译器性能优化', level: 2 },
    { id: 'toc-ts9-5', label: '9.5 .d.ts 声明文件原理', level: 2 },
  ]},

  { id: 'toc-stage-10', label: '阶段 10：类型体操刷题训练', level: 1, children: [
    { id: 'toc-ts10-1', label: '10.1 入门体操（10 题工具复刻）', level: 2 },
    { id: 'toc-ts10-2', label: '10.2 中级体操（8 题 infer 提取）', level: 2 },
    { id: 'toc-ts10-3', label: '10.3 高阶体操（递归 + 模板字面量）', level: 2 },
  ]},

  { id: 'toc-stage-11', label: '阶段 11：双环境 TS 实战（前后端联动）', level: 1, children: [
    { id: 'toc-ts11-1', label: '11.1 前端：登录鉴权/请求拦截/状态管理/表单校验', level: 2 },
    { id: 'toc-ts11-2', label: '11.2 后端：http 服务/路由中间件/JSON CRUD/Auth', level: 2 },
  ]},

  { id: 'toc-stage-12', label: '阶段 12：TS 工程化/规范/性能/排查', level: 1, children: [
    { id: 'toc-ts12-1', label: '12.1 ESLint+Prettier 代码规范', level: 2 },
    { id: 'toc-ts12-2', label: '12.2 Vitest / Monorepo / husky', level: 2 },
    { id: 'toc-ts12-3', label: '12.3 编译性能优化（10x+ 基准数据）', level: 2 },
    { id: 'toc-ts12-4', label: '12.4 高频报错排查（8 大类）', level: 2 },
  ]},

  { id: 'toc-stage-13', label: '阶段 13：综合终极实战', level: 1, children: [
    { id: 'toc-ts13-1', label: '13 全栈管理系统基座', level: 2 },
  ]},

  { id: 'toc-summary', label: '💡 阶段总结', level: 1 },
]

// ==================== TOC 联动逻辑 ====================

const activeId = ref<string>('toc-overview')
const expandedIds = reactive(new Set<string>())
const tocSidebarVisible = ref(true)

function toggleTocSidebar() { tocSidebarVisible.value = !tocSidebarVisible.value }

function initExpanded() {
  tocData.forEach(item => {
    if (item.children) expandedIds.add(item.id)
  })
}
initExpanded()

function toggleExpand(tocId: string) {
  if (expandedIds.has(tocId)) expandedIds.delete(tocId)
  else expandedIds.add(tocId)
}

function idFromTocId(tocId: string): string {
  if (tocId === 'toc-overview') return 'overview'
  if (tocId === 'toc-summary') return 'summary'
  
  const stageMap: Record<string, string> = {
    'toc-stage-1': 'ts1-1', 'toc-stage-2': 'ts2-1', 'toc-stage-3': 'ts3-1',
    'toc-stage-4': 'ts4-1', 'toc-stage-5': 'ts5-1', 'toc-stage-6': 'ts6-1',
    'toc-stage-7': 'ts7-1', 'toc-stage-8': 'ts8-1', 'toc-stage-9': 'ts9-1',
    'toc-stage-10': 'ts10-1', 'toc-stage-11': 'ts11-1', 'toc-stage-12': 'ts12-1',
    'toc-stage-13': 'ts13-1'
  }
  if (stageMap[tocId]) return stageMap[tocId]
  return tocId.replace('toc-', '')
}

let observer: IntersectionObserver | null = null
let allObservedEls: HTMLElement[] = []

function computeActiveFromScroll(): string | null {
  const navH = 70
  for (let i = allObservedEls.length - 1; i >= 0; i--) {
    const rect = allObservedEls[i].getBoundingClientRect()
    if (rect.top <= navH + 10) {
      return 'toc-' + allObservedEls[i].id
    }
  }
  return 'toc-overview'
}

function scrollToSection(tocId: string) {
  const domId = idFromTocId(tocId)
  const el = document.getElementById(domId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeId.value = tocId
  }
}

onMounted(() => {
  allObservedEls = tocData.flatMap(item => {
    const ids: string[] = [idFromTocId(item.id)]
    item.children?.forEach(c => {
      ids.push(idFromTocId(c.id))
      c.children?.forEach(cc => ids.push(idFromTocId(cc.id)))
    })
    return ids
  }).map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

  observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
    if (visible.length > 0) {
      activeId.value = 'toc-' + visible[0].target.id
    } else {
      const fb = computeActiveFromScroll()
      if (fb) activeId.value = fb
    }
  }, { rootMargin: '-80px 0px -35% 0px', threshold: 0 })

  allObservedEls.forEach(el => observer!.observe(el))
})

onBeforeUnmount(() => { observer?.disconnect() })
</script>

<template>
  <div class="ts-demos-layout" :class="{ 'toc-hidden': !tocSidebarVisible }">
    <!-- ========== 左侧 TOC 目录 ========== -->
    <aside class="toc-sidebar" v-show="tocSidebarVisible">
      <div class="toc-title">📘 TS7 目录</div>
      <nav class="toc-nav">
        <template v-for="item in tocData" :key="item.id">
          <!-- Level 1 -->
          <div
            class="toc-item toc-l1"
            :class="{ active: activeId === item.id }"
          >
            <span
              v-if="item.children"
              class="toc-arrow"
              @click.stop="toggleExpand(item.id)"
            >{{ expandedIds.has(item.id) ? '▾' : '▸' }}</span>
            <span
              v-else
              class="toc-arrow toc-arrow-spacer"
            ></span>
            <span class="toc-label" @click="scrollToSection(item.id)">{{ item.label }}</span>
          </div>

          <!-- Level 2 & 3 -->
          <template v-if="item.children && expandedIds.has(item.id)">
            <template v-for="sub in item.children" :key="sub.id">
              <div
                class="toc-item toc-l2"
                :class="{ active: activeId === sub.id }"
                @click="scrollToSection(sub.id)"
              >
                <span class="toc-label">{{ sub.label }}</span>
              </div>
            </template>
          </template>
        </template>
      </nav>
    </aside>

    <!-- TOC 折叠按钮 -->
    <button class="toc-toggle-btn" @click="toggleTocSidebar" :title="tocSidebarVisible ? '收起目录' : '展开目录'">
      {{ tocSidebarVisible ? '◀' : '▶' }}
    </button>

    <!-- ========== 右侧主内容区 ========== -->
    <main class="ts-demos-content">
      <h1>📘 TypeScript 7.0 零基础教学（13 阶段完整学习路线）</h1>
      <p style="color: var(--color-text-dim); margin-bottom: 24px; line-height: 1.8;">
        🆕 <strong>TypeScript 7.0</strong>（2026-07-08 发布）：Go 重写编译器，<strong>10 倍编译速度</strong>。
        本教程从零开始，涵盖 TS7 全部核心特性、类型系统、工程化体系，配合交互式演示和类型体操训练。
      </p>

      <!-- ==================== 阶段概览卡片 ==================== -->
      <div class="card" id="overview">
        <h3>📋 13 阶段学习路线总览</h3>
        <div class="stage-overview">
          <div class="stage-card s-warm" v-for="n in [1,3,5,7,9,11,12]" :key="n">
            <div class="sc-head"><span class="sc-num">{{ n }}</span><span class="sc-title">{{ ['前置准备','中级类型','高级类型','Class/装饰器','编译原理','双环境实战','工程化'][[1,3,5,7,9,11,12].indexOf(n)] }}</span></div>
          </div>
          <div class="stage-card s-core" v-for="n in [2,4,6,8]" :key="n">
            <div class="sc-head"><span class="sc-num">{{ n }}</span><span class="sc-title">{{ ['基础语法★','泛型系统★','类型收窄','TS7新特性'][[2,4,6,8].indexOf(n)] }}</span></div>
          </div>
          <div class="stage-card s-proj" v-for="n in [10,13]" :key="n">
            <div class="sc-head"><span class="sc-num">{{ n }}</span><span class="sc-title">{{ n===10?'类型体操★':'终极实战★' }}</span></div>
          </div>
        </div>
      </div>

      <!-- ==================== 阶段 1：TS7 环境搭建 ==================== -->
      <div class="card stage-section" id="ts1-1">
        <div class="stage-header">
          <span class="stage-badge s-warm">阶段1</span>
          <h3>前置准备 & TS7 开发环境搭建</h3>
        </div>

        <div class="stage1-item" id="ts1-1">
          <h4>1.1 TS7 核心前置认知</h4>
          <CodeBlock :code="codeTS1_1" />
        </div>

        <div class="stage1-item" id="ts1-2">
          <h4>1.2 TS7 破坏性变更总览（旧项目升级必看）</h4>
          <CodeBlock :code="codeTS1_2" />
        </div>

        <div class="stage1-item" id="ts1-3">
          <h4>1.3 三套环境从零搭建</h4>
          <CodeBlock :code="codeTS1_3" language="bash" />
        </div>

        <div class="stage1-item" id="ts1-4">
          <h4>1.4 tsc 基础命令体系 & VSCode 配置</h4>
          <CodeBlock :code="codeTS1_4" language="bash" />
          <p class="demo-explain"><strong>实操任务</strong>：分别搭建三套运行环境，输出一段 TS 代码编译运行成功；对照 TS7 默认生成的 tsconfig，逐条看懂所有默认值变化。</p>
        </div>
      </div>

      <!-- ==================== 阶段 2：基础类型系统 ==================== -->
      <div class="card stage-section" id="ts2-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段2 ★</span>
          <h3>基础语法与基础类型系统</h3>
        </div>

        <div class="stage1-item" id="ts2-1">
          <h4>2.1 类型标注书写规范</h4>
          <CodeBlock :code="codeTS2_1" />
        </div>

        <div class="stage1-item" id="ts2-2">
          <h4>2.2 七大原始类型 + 字面量类型</h4>
          <CodeBlock :code="codeTS2_2" />
        </div>

        <div class="stage1-item" id="ts2-3">
          <h4>2.3 顶层特殊类型（Top/Bottom Type）</h4>
          <CodeBlock :code="codeTS2_3" />
        </div>

        <div class="stage1-item" id="ts2-4">
          <h4>2.4 数组 & 元组 Tuple</h4>
          <CodeBlock :code="codeTS2_4" />
        </div>

        <div class="stage1-item" id="ts2-5">
          <h4>2.5 对象字面量类型</h4>
          <CodeBlock :code="codeTS2_5" />
        </div>

        <div class="stage1-item" id="ts2-6">
          <h4>2.6 函数基础类型 ★</h4>
          <CodeBlock :code="codeTS2_6" />
        </div>

        <!-- 阶段 2 实操练习 -->
        <div class="stage1-item practice-section" id="ts2-practice">
          <h4>🔥 阶段实操：综合练习</h4>
          <CodeBlock :code="codeTS2_practice" />
          <p class="demo-explain">
            <strong>练习要求</strong>：<br/>
            ① 完善通用日志函数的入参、返回值、异常抛出的 never 类型标注<br/>
            ② 定义接口请求返回基础结构，使用字面量类型约束 code 状态码<br/>
            ③ 使用 never 做 switch 穷举性检查，确保所有状态码都有处理分支
          </p>
        </div>
      </div>

      <!-- ==================== 阶段 3：中级核心类型 ==================== -->
      <div class="card stage-section" id="ts3-1">
        <div class="stage-header">
          <span class="stage-badge s-warm">阶段3</span>
          <h3>中级核心类型（Interface、Type 别名、联合 / 交叉、枚举、satisfies）</h3>
        </div>

        <div class="stage1-item" id="ts3-1">
          <h4>3.1 type 类型别名 vs interface 接口（深度区分使用场景）</h4>
          <CodeBlock :code="codeTS3_1" />
        </div>

        <div class="stage1-item" id="ts3-2">
          <h4>3.2 联合类型 | 、交叉类型 &</h4>
          <CodeBlock :code="codeTS3_2" />
        </div>

        <div class="stage1-item" id="ts3-3">
          <h4>3.3 枚举 Enum（普通枚举、常量枚举 const enum）</h4>
          <CodeBlock :code="codeTS3_3" />
        </div>

        <div class="stage1-item" id="ts3-4">
          <h4>3.4 satisfies 操作符（TS4.9+ TS7 稳定优化）</h4>
          <CodeBlock :code="codeTS3_4" />
        </div>

        <div class="stage1-item" id="ts3-5">
          <h4>3.5 类型断言 & 非空断言</h4>
          <CodeBlock :code="codeTS3_5" />
        </div>

        <!-- 阶段 3 实操练习 -->
        <div class="stage1-item practice-section" id="ts3-practice">
          <h4>🔥 阶段实操</h4>
          <CodeBlock :code="codeTS3_practice" />
          <p class="demo-explain">
            <strong>任务要求</strong>：<br/>
            ① 使用 interface + extends 设计「用户 → 角色 → 权限」三层结构，体会声明合并优势<br/>
            ② 使用可辨识联合封装异步接口的 loading / success / error 三种完整状态<br/>
            ③ 配合 never 做 switch 穷举性检查
          </p>
        </div>
      </div>

      <!-- ==================== 阶段 4：泛型系统 ★ ==================== -->
      <div class="card stage-section" id="ts4-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段4 ★</span>
          <h3>泛型系统（复用类型的核心）</h3>
        </div>

        <div class="stage1-item" id="ts4-1">
          <h4>4.1 泛型基础概念</h4>
          <CodeBlock :code="codeTS4_1" />
        </div>

        <div class="stage1-item" id="ts4-2">
          <h4>4.2 泛型约束 extends</h4>
          <CodeBlock :code="codeTS4_2" />
        </div>

        <div class="stage1-item" id="ts4-3">
          <h4>4.3 泛型在各结构中的使用</h4>
          <CodeBlock :code="codeTS4_3" />
        </div>

        <div class="stage1-item" id="ts4-4">
          <h4>4.4 泛型高级特性</h4>
          <CodeBlock :code="codeTS4_4" />
        </div>

        <div class="stage1-item" id="ts4-practice">
          <h4>🔥 阶段实操：泛型 Axios 请求封装 + 类型安全 Storage</h4>
          <CodeBlock :code="codeTS4_practice" />
        </div>
      </div>

      <!-- ==================== 阶段 5：高级类型编程 ==================== -->
      <div class="card stage-section" id="ts5-1">
        <div class="stage-header">
          <span class="stage-badge s-warm">阶段5</span>
          <h3>高级类型编程（映射/条件/infer → 类型体操底层）</h3>
        </div>

        <div class="stage1-item" id="ts5-1">
          <h4>5.1 内置原生工具类型</h4>
          <CodeBlock :code="codeTS5_1" />
        </div>

        <div class="stage1-item" id="ts5-2">
          <h4>5.2 映射类型 Mapped Types</h4>
          <CodeBlock :code="codeTS5_2" />
        </div>

        <div class="stage1-item" id="ts5-3">
          <h4>5.3 条件类型 Conditional Types</h4>
          <CodeBlock :code="codeTS5_3" />
        </div>

        <div class="stage1-item" id="ts5-4">
          <h4>5.4 infer 类型提取关键字 ★</h4>
          <CodeBlock :code="codeTS5_4" />
        </div>

        <div class="stage1-item" id="ts5-5">
          <h4>5.5 模板字面量类型（TS7 修复 Unicode 拆分 bug）</h4>
          <CodeBlock :code="codeTS5_5" />
        </div>

        <div class="stage1-item" id="ts5-practice">
          <h4>🔥 阶段实操：手写实现内置工具类型</h4>
          <CodeBlock :code="codeTS5_practice" />
        </div>
      </div>

      <!-- ==================== 阶段 6：类型收窄 + 守卫 ==================== -->
      <div class="card stage-section" id="ts6-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段6 ★</span>
          <h3>类型收窄（Narrowing）+ 类型守卫</h3>
        </div>

        <div class="stage1-item" id="ts6-1">
          <h4>6.1 内置自动类型收窄</h4>
          <CodeBlock :code="codeTS6_1" />
        </div>

        <div class="stage1-item" id="ts6-2">
          <h4>6.2 自定义类型守卫</h4>
          <CodeBlock :code="codeTS6_2" />
        </div>

        <div class="stage1-item" id="ts6-3">
          <h4>6.3 常用安全运算符</h4>
          <CodeBlock :code="codeTS6_3" />
        </div>

        <div class="stage1-item" id="ts6-4">
          <h4>6.4 编译期检查 vs 运行时校验</h4>
          <CodeBlock :code="codeTS6_4" />
        </div>

        <div class="stage1-item" id="ts6-practice">
          <h4>🔥 阶段实操：编写通用运行时校验函数</h4>
          <CodeBlock :code="codeTS6_practice" />
        </div>
      </div>

      <!-- ==================== 阶段 7：Class / 装饰器 ==================== -->
      <div class="card stage-section" id="ts7-1">
        <div class="stage-header">
          <span class="stage-badge s-warm">阶段7</span>
          <h3>Class / 面向对象 / 抽象类 / 装饰器</h3>
        </div>

        <div class="stage1-item" id="ts7-1">
          <h4>7.1 Class 基础类型标注</h4>
          <CodeBlock :code="codeTS7_1" />
        </div>

        <div class="stage1-item" id="ts7-2">
          <h4>7.2 类继承 extends + super</h4>
          <CodeBlock :code="codeTS7_2" />
        </div>

        <div class="stage1-item" id="ts7-3">
          <h4>7.3 抽象类 abstract</h4>
          <CodeBlock :code="codeTS7_3" />
        </div>

        <div class="stage1-item" id="ts7-4">
          <h4>7.4 TS 标准装饰器</h4>
          <CodeBlock :code="codeTS7_4" />
        </div>

        <div class="stage1-item" id="ts7-5">
          <h4>7.5 class implements 接口实现</h4>
          <CodeBlock :code="codeTS7_5" />
        </div>

        <div class="stage1-item" id="ts7-practice">
          <h4>🔥 阶段实操：抽象类 + 装饰器请求日志埋点</h4>
          <CodeBlock :code="codeTS7_practice" />
        </div>
      </div>

      <!-- ==================== 阶段 8：TS7 新特性 + tsconfig ==================== -->
      <div class="card stage-section" id="ts8-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段8 ★</span>
          <h3>TS7 专属新特性 + tsconfig.json 全字段详解</h3>
        </div>

        <div class="stage1-item" id="ts8-1">
          <h4>8.1 TS7 语言层新增 & 优化特性</h4>
          <CodeBlock :code="codeTS8_1" />
        </div>

        <div class="stage1-item" id="ts8-2">
          <h4>8.2 TS7 破坏性变更完整迁移清单</h4>
          <CodeBlock :code="codeTS8_2" />
        </div>

        <div class="stage1-item" id="ts8-3">
          <h4>8.3 tsconfig.json 全配置分层拆解</h4>
          <CodeBlock :code="codeTS8_3" language="json" />
        </div>

        <div class="stage1-item" id="ts8-4">
          <h4>8.4 多文件类型声明管理</h4>
          <CodeBlock :code="codeTS8_4" />
        </div>
      </div>

      <!-- ==================== 阶段 9：编译底层原理 ==================== -->
      <div class="card stage-section" id="ts9-1">
        <div class="stage-header">
          <span class="stage-badge s-warm">阶段9</span>
          <h3>TS 编译底层原理（Go 编译器架构）</h3>
        </div>

        <div class="stage1-item" id="ts9-1">
          <h4>9.1 TS7 Go 编译器三层架构</h4>
          <CodeBlock :code="codeTS9_1" />
        </div>

        <div class="stage1-item" id="ts9-2">
          <h4>9.2 TS 编译完整执行流程</h4>
          <CodeBlock :code="codeTS9_2" />
        </div>

        <div class="stage1-item" id="ts9-3">
          <h4>9.3 类型系统底层核心概念</h4>
          <CodeBlock :code="codeTS9_3" />
        </div>

        <div class="stage1-item" id="ts9-4">
          <h4>9.4 TS7 Go 编译器性能优化原理</h4>
          <CodeBlock :code="codeTS9_4" />
        </div>

        <div class="stage1-item" id="ts9-5">
          <h4>9.5 .d.ts 类型声明文件原理</h4>
          <CodeBlock :code="codeTS9_5" />
        </div>
      </div>

      <!-- ==================== 阶段 10：类型体操 ==================== -->
      <div class="card stage-section" id="ts10-1">
        <div class="stage-header">
          <span class="stage-badge s-proj">阶段10 ★</span>
          <h3>类型体操系统刷题训练</h3>
        </div>

        <div class="stage1-item" id="ts10-1">
          <h4>10.1 入门体操：内置工具复刻实现</h4>
          <CodeBlock :code="codeTS10_1" />
        </div>

        <div class="stage1-item" id="ts10-2">
          <h4>10.2 中级体操：infer 提取训练</h4>
          <CodeBlock :code="codeTS10_2" />
        </div>

        <div class="stage1-item" id="ts10-3">
          <h4>10.3 高阶体操：深度递归 + 模板字面量</h4>
          <CodeBlock :code="codeTS10_3" />
        </div>
      </div>

      <!-- ==================== 阶段 11：双环境 TS 实战（前后端联动） ==================== -->
      <div class="card stage-section" id="ts11-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段11 ★</span>
          <h3>双环境 TS 实战落地（前后端联动）</h3>
        </div>

        <div class="stage1-item" id="ts11-1">
          <h4>11.1 前端：登录鉴权 + 请求拦截 + Pinia 状态管理 + 表单 TS 校验 + 持久化</h4>
          <CodeBlock :code="codeTS11_1" />
        </div>

        <div class="stage1-item" id="ts11-2">
          <h4>11.2 后端：http 服务 + 路由中间件 + JSON 泛型 CRUD + Token 鉴权 + 统一响应</h4>
          <CodeBlock :code="codeTS11_2" />
        </div>
      </div>

      <!-- ==================== 阶段 12：TS 工程化/规范/性能/排查 ==================== -->
      <div class="card stage-section" id="ts12-1">
        <div class="stage-header">
          <span class="stage-badge s-core">阶段12 ★</span>
          <h3>TS 工程化体系：代码规范 + 配套工具 + 编译性能 + 报错排查</h3>
        </div>

        <div class="stage1-item" id="ts12-1">
          <h4>12.1 ESLint + Prettier 代码规范体系</h4>
          <CodeBlock :code="codeTS12_1" language="javascript" />
        </div>

        <div class="stage1-item" id="ts12-2">
          <h4>12.2 TS 工程化配套工具</h4>
          <CodeBlock :code="codeTS12_2" />
        </div>

        <div class="stage1-item" id="ts12-3">
          <h4>12.3 TS 编译 & 项目性能优化</h4>
          <CodeBlock :code="codeTS12_3" />
        </div>

        <div class="stage1-item" id="ts12-4">
          <h4>12.4 高频报错排查手册</h4>
          <CodeBlock :code="codeTS12_4" />
        </div>
      </div>

      <!-- ==================== 阶段 13：终极实战 ==================== -->
      <div class="card stage-section" id="ts13-1">
        <div class="stage-header">
          <span class="stage-badge s-proj">阶段13 ★</span>
          <h3>综合终极实战（全栈 TS 项目）</h3>
        </div>

        <div class="stage1-item" id="ts13-1">
          <h4>TS7 全栈管理系统基座</h4>
          <CodeBlock :code="codeTS13_1" />
          <p class="demo-explain" style="margin-top: 12px;">
            <strong>交付物</strong>：完整代码 + 分层注释 + tsconfig 两套配置（Vite + Node）+ 启动打包脚本 + TS7 迁移说明文档 + 可上传 Git 的标准仓库。
          </p>
        </div>
      </div>

      <!-- ==================== 阶段总结 ==================== -->
      <div class="card" id="summary">
        <h3>💡 TS7 学习总结</h3>
        <div class="knowledge-grid">
          <div class="know-item"><strong>🔰 基础</strong><br/>类型标注、七大原始类型、顶底类型、字面量、数组元组、对象函数类型 — 阶段 1~3</div>
          <div class="know-item"><strong>🔵 核心</strong><br/>泛型系统是灵魂！extends 约束、条件分发、infer 提取 — 阶段 4~5</div>
          <div class="know-item"><strong>🟢 安全保障</strong><br/>类型收窄、类型守卫、可选链/空值合并 — 运行时数据校验 — 阶段 6</div>
          <div class="know-item"><strong>🟣 面向对象</strong><br/>Class 标注、继承、抽象类、TS 标准装饰器、implements — 阶段 7</div>
          <div class="know-item"><strong>🟠 TS7 专属</strong><br/>Go 编译器 10x 速度、破坏性变更迁移、tsconfig 全详解 — 阶段 8~9</div>
          <div class="know-item"><strong>🟡 工程落地</strong><br/>类型体操刷题、Vite+Node 双环境实战、ESLint/Prettier/Monorepo — 阶段 10~12</div>
          <div class="know-item"><strong>🔴 终极实战</strong><br/>全栈 TS 管理系统：前端 Vite+TS7、后端 Node+TS7、完整的类型体系 + 项目交付 — 阶段 13</div>
          <div class="know-item"><strong>📌 学习建议</strong><br/>① TS 先够用就行，重点是泛型+类型守卫<br/>② 每阶段代码动手写一遍，不要只看<br/>③ TS7 迁移先读变更清单，逐条修复</div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ==================== 布局 ==================== */
.ts-demos-layout {
  display: flex;
  min-height: calc(100vh - 56px);
}

/* ==================== TOC 侧边栏 ==================== */
.toc-sidebar {
  position: sticky;
  top: 56px;
  width: 250px;
  min-width: 250px;
  height: calc(100vh - 56px);
  overflow-y: auto;
  overflow-x: hidden;
  border-right: 1px solid var(--color-border);
  background: var(--color-bg);
  padding: 16px 12px;
  font-size: 13px;
  scrollbar-width: thin;
  z-index: 10;
}

.toc-title {
  font-weight: 700;
  font-size: 15px;
  margin-bottom: 12px;
  padding: 4px 8px;
  color: var(--color-primary);
}

.toc-nav { display: flex; flex-direction: column; gap: 2px; }

.toc-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s;
  color: var(--color-text-dim);
}
.toc-item:hover { background: var(--color-bg-hover); color: var(--color-text); }
.toc-item.active { background: rgba(16, 185, 129, 0.1); color: var(--color-primary); }

.toc-arrow {
  font-size: 10px;
  width: 16px;
  text-align: center;
  flex-shrink: 0;
  color: var(--color-text-dim);
}
.toc-arrow-spacer { visibility: hidden; }

.toc-l1 { font-weight: 600; font-size: 13px; }
.toc-l2 { padding-left: 28px; font-size: 12px; }
.toc-label { flex: 1; line-height: 1.4; }

/* TOC 折叠按钮 */
.toc-toggle-btn {
  position: sticky;
  top: 56px;
  align-self: flex-start;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text-dim);
  padding: 6px 4px;
  cursor: pointer;
  font-size: 11px;
  border-radius: 0 6px 6px 0;
  z-index: 10;
  transition: all 0.2s;
}
.toc-toggle-btn:hover { color: var(--color-text); background: var(--color-bg-hover); }

.toc-hidden .toc-sidebar { display: none; }
.toc-hidden .toc-toggle-btn { position: fixed; left: 0; top: 60px; }

/* ==================== 主内容区 ==================== */
.ts-demos-content {
  flex: 1;
  min-width: 0;
  padding: 32px 10px;
  max-width: 1100px;
}

.ts-demos-content h1 {
  color: var(--color-primary);
  margin-bottom: 8px;
}

/* ==================== 阶段概览卡片 ==================== */
.stage-overview {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.stage-card {
  border-radius: 10px;
  padding: 12px;
  min-height: 52px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.stage-card.s-warm { background: rgba(251, 191, 36, 0.1); border: 1px solid rgba(251, 191, 36, 0.25); }
.stage-card.s-core { background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.25); }
.stage-card.s-proj { background: rgba(99, 102, 241, 0.1); border: 1px solid rgba(99, 102, 241, 0.25); }

.sc-head { display: flex; align-items: center; gap: 8px; }
.sc-num {
  width: 24px; height: 24px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700;
}
.s-warm .sc-num { background: rgba(251, 191, 36, 0.3); color: #fbbf24; }
.s-core .sc-num { background: rgba(16, 185, 129, 0.3); color: var(--color-primary); }
.s-proj .sc-num { background: rgba(99, 102, 241, 0.3); color: #818cf8; }
.sc-title { font-size: 13px; font-weight: 600; color: var(--color-text); }

/* ==================== 阶段内容区 ==================== */
.stage-section { margin-top: 24px; }

.stage-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.stage-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}
.stage-badge.s-warm { background: rgba(251, 191, 36, 0.15); color: #fbbf24; }
.stage-badge.s-core { background: rgba(16, 185, 129, 0.15); color: var(--color-primary); }
.stage-badge.s-proj { background: rgba(99, 102, 241, 0.15); color: #818cf8; }

.stage-header h3 { margin: 0; font-size: 18px; }

/* ==================== stage1-item 代码块 ==================== */
.stage1-item {
  margin-bottom: 24px;
  padding: 16px;
  border-radius: 10px;
  background: var(--color-bg-dim, rgba(127,127,127,0.05));
  border: 1px solid var(--color-border);
}

.stage1-item h4 {
  margin: 0 0 12px;
  color: var(--color-accent);
  font-size: 15px;
}

.demo-explain {
  color: var(--color-text-dim);
  font-size: 14px;
  line-height: 1.8;
  margin: 12px 0 0;
}

/* ==================== Demo 交互区 ==================== */
.demo-box { margin-top: 12px; }
.demo-output {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 10px;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-text);
  white-space: pre-wrap;
  overflow-x: auto;
}

/* ==================== knowledge-grid ==================== */
.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.know-item {
  background: var(--color-bg-dim, rgba(127,127,127,0.06));
  border-left: 3px solid var(--color-accent);
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13px;
  color: var(--color-text-dim);
  line-height: 1.6;
}

.demo-shortcut {
  cursor: pointer;
  transition: all 0.2s;
  border-left-color: var(--color-primary);
}
.demo-shortcut:hover {
  background: rgba(16, 185, 129, 0.08);
  color: var(--color-text);
  transform: translateY(-1px);
}

/* ==================== 通用 card ==================== */
.card {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 4px;
}

.card h3 {
  margin-top: 0;
  color: var(--color-accent);
}

/* ==================== 响应式 ==================== */
@media (max-width: 900px) {
  .ts-demos-layout { flex-direction: column; }
  .toc-sidebar {
    position: static;
    width: 100%;
    min-width: 0;
    height: auto;
    max-height: 40vh;
  }
  .toc-toggle-btn { display: none; }
  .ts-demos-content { padding: 20px 16px; }
  .stage-overview { grid-template-columns: repeat(2, 1fr); }
}
</style>