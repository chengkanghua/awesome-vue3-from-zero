# 🎯 Awesome Vue3 From Zero

> **从零开始系统学习 Vue3** —— 一个循序渐进、可交互、带详尽中文注释的渐进式教学项目

[![Vue](https://img.shields.io/badge/Vue-3.4-10b981?logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646cff?logo=vite)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1-f7d23c)](https://pinia.vuejs.org/)
[![Vue Router](https://img.shields.io/badge/Vue_Router-4.3-42b883)](https://router.vuejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## 📚 项目简介

本项目是**面向零基础新手**的 Vue3 系统教学项目。它把「学 Vue3」这件事拆解成 **10 个循序渐进的模块 + 2 个进阶实战项目**，从 JavaScript / TypeScript 基础一路讲到组件化、路由、状态管理、进阶生态、项目实战，最后落地到**打包、部署与性能优化**。

每个模块都是一个**真实可运行的页面**：左侧是目录导航（点击/滚动联动高亮），右侧是「知识点讲解 + 可交互 Demo + 可复制代码」。你不需要另开编辑器，打开网页就能边看边玩。

### ✨ 项目特色

- 🧱 **12 个独立页面**：10 个教学模块 + 2 个完整实战项目，覆盖 Vue3 全链路
- 💬 **详尽中文注释**：核心代码逐行讲解，新人也能读懂
- 🎮 **交互式 Demo**：直接改、直接点，运行即见效果（如 Todo 增删改查、购物车、轮播）
- 🔷 **TypeScript 融合**：从基础模块起就融入类型思维，而非最后补课
- 📑 **统一目录导航**：每个模块页内置左侧 TOC + 滚动联动，长文也能快速定位
- 🚀 **可直接部署**：自带打包优化、环境变量、部署方案讲解，学完即可上线

---

## 👥 适合人群

- 有少量 HTML/CSS 基础，想系统入门 Vue3 的**纯新手**
- 用过 Vue2 或别的框架，想迁移/补强 Vue3 组合式 API 的**进阶者**
- 准备面试、需要一套「能跑、能讲、能改」的 Vue3 案例的**求职者**
- 想用 Vue3 做课程/带新人的**讲师与技术负责人**

> 💡 如果你已经熟练掌握 Vue3，本项目更适合作为**教学素材**或**查漏补缺**的索引。

---

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **Vue** | `^3.4.21` | 渐进式前端框架（组合式 API + `<script setup>`） |
| **Vite** | `^5.1.6` | 极速开发服务器与构建工具（含路由懒加载分包） |
| **TypeScript** | `^5.4.2` | 类型安全的 JavaScript，培养类型思维 |
| **Vue Router** | `^4.3.0` | SPA 路由（History 模式、动态路由、导航守卫） |
| **Pinia** | `^2.1.7` | 官方推荐状态管理（替代 Vuex） |
| **pinia-plugin-persistedstate** | `^3.2.1` | Pinia 状态持久化插件 |
| **highlight.js** | `^11.11.1` | 代码高亮（文档/示例展示） |
| **vue-tsc** | `^2.0.6` | Vue 单文件组件的类型检查 |

---

## 💻 环境要求

| 工具 | 版本建议 |
|------|----------|
| **Node.js** | `>= 18.0`（推荐 18 LTS / 20 LTS） |
| **npm** | `>= 9`（或等价的 pnpm / yarn） |
| **浏览器** | 任意现代浏览器（Chrome / Edge / Firefox） |

> ⚠️ 若 `npm install` 报 node 版本不兼容，请用 `nvm` 切到 Node 18+ 再重试。

---

## 🚀 使用说明（快速开始）

```bash
# 1. 克隆项目
git clone <repo-url>
cd awesome-vue3-from-zero

# 2. 安装依赖（首次约 1~2 分钟）
npm install

# 3. 启动开发服务器（自动打开 http://localhost:3000）
npm run dev

# 4. 生产构建（类型检查 + 打包到 dist/）
npm run build

# 5. 本地预览构建产物（等价于线上环境）
npm run preview
```

### 常用命令一览

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器，端口 `3000`，自动打开浏览器 |
| `npm run build` | `vue-tsc` 类型检查 + `vite build` 打包到 `dist/` |
| `npm run preview` | 本地静态服务器预览 `dist/` 产物 |

### 开发代理（前后端联调）

`vite.config.ts` 已配置 `/api` 代理，开发时请求会自动转发到 `http://localhost:8080`，避免跨域：

```ts
server: {
  port: 3000,
  open: true,
  proxy: {
    '/api': { target: 'http://localhost:8080', changeOrigin: true }
  }
}
```

真实后端未启动时，页面内大部分 Demo 用本地状态/`localStorage` 即可独立运行。

---

## 📖 学习路径（10 模块 + 2 实战）

按 `01 → 10` 顺序学习，每个模块都依赖前面的知识，建议**不要跳跃**。

| 模块 | 页面路由 | 内容 | 核心知识点 | 周期 |
|------|----------|------|------------|------|
| 🧱 01 | `/01-pre-basics` | **前置基础** | ES 现代 JavaScript、TypeScript 零基础、Promise/async-await | 2~3 天 |
| ⚡ 02 | `/02-quick-start` | **Vue3 快速上手** | Vite、模板语法、ref/reactive、computed/watch、生命周期 | 2~3 天 |
| 🧩 03 | `/03-components` | **组件化开发** ★重点 | Props/Emits、Slots、v-model、provide/inject、异步组件 | 3~4 天 |
| 🪝 04 | `/04-composables` | **组合式 API** | Composables 逻辑复用、模板引用、useMouse/useFetch/useLocalStorage | 2~3 天 |
| 🗺️ 05 | `/05-router` | **Vue Router 4** | 路由配置、动态路由、嵌套路由、导航守卫、懒加载 | 2~3 天 |
| 📦 06 | `/06-pinia` | **Pinia 状态管理** | Setup Store、storeToRefs、持久化、购物车/登录实战 | 2~3 天 |
| 🔷 07 | `/07-typescript` | **TypeScript 融合** | Props/Emits 类型、泛型、组件实例类型、declare module 扩展 | 2~3 天 |
| 🚀 08 | `/08-advanced` | **进阶生态** | 自定义指令、插件、Teleport、Transition、VueUse、单元测试 | 2~3 天 |
| 💼 09 | `/09-practice` | **项目实战** | TodoList + 后台管理 + 移动商城 + 全栈 Vue3/Node | 5~7 天 |
| 📤 10 | `/10-deploy` | **上线与优化** | 打包优化、环境变量、EdgeOne/Vercel/Nginx 部署、性能分析 | 1~2 天 |

### 两个进阶实战项目（在模块九基础上扩展）

| 项目 | 页面路由 | 说明 |
|------|----------|------|
| 🏢 企业后台管理 | `/project/enterprise-admin` | 更接近真实业务的后台模板（表格、权限、ECharts 等） |
| 🖥️ Node API 服务 | `/project/node-api-server` | 配套 Node 后端示例，演示前后端联调与鉴权 |

---

## 📁 项目结构

```
awesome-vue3-from-zero/
├── README.md                     ← 项目说明（本文件）
├── package.json                  ← 依赖与脚本配置
├── vite.config.ts                ← Vite 构建 / 代理配置（@ 别名、分包）
├── tsconfig.json / tsconfig.node.json ← TypeScript 配置
├── env.d.ts                      ← 全局类型声明（import.meta.env 等）
├── index.html                    ← 入口 HTML
├── public/                       ← 静态资源（favicon 等）
└── src/
    ├── main.ts                   ← 应用入口（创建 Vue 实例、挂载路由/Pinia）
    ├── App.vue                   ← 根组件（含顶部导航与布局）
    ├── assets/main.css           ← 全局暗色主题样式（变量 + 卡片/按钮）
    ├── router/index.ts           ← Vue Router 路由表（含懒加载）
    ├── views/
    │   ├── HomePage.vue          ← 首页（10 模块导航卡片）
    │   └── projects/             ← 进阶实战项目
    │       ├── EnterpriseAdmin.vue
    │       └── NodeApiServer.vue
    └── modules/
        ├── 01-pre-basics/        ← 模块一：前置基础
        ├── 02-quick-start/       ← 模块二：Vue3 快速上手
        ├── 03-components/        ← 模块三：组件化开发 ★重点
        ├── 04-composables/       ← 模块四：组合式 API（含 composables/ 源码）
        ├── 05-router/            ← 模块五：Vue Router 4
        ├── 06-pinia/             ← 模块六：Pinia（含 stores/ 多 store）
        ├── 07-typescript/        ← 模块七：TypeScript 融合
        ├── 08-advanced/          ← 模块八：进阶生态（含指令/Teleport/Transition/VueUse Demo）
        ├── 09-practice/          ← 模块九：项目实战（4 个项目方向）
        └── 10-deploy/            ← 模块十：上线与优化
```

> 📌 每个模块目录下通常包含 `XxxIndex.vue`（教学索引页）与若干 `XxxDemo.vue`（独立可交互演示组件），子组件拆分清晰、各自单 `<script setup>`。

---

## 🧭 页面导览（路由表）

| 路径 | 页面 |
|------|------|
| `/` | 首页（模块导航） |
| `/01-pre-basics` → `/js` `/ts` | 前置基础：JavaScript / TypeScript |
| `/02-quick-start` | Vue3 快速上手 |
| `/03-components` | 组件化开发 |
| `/04-composables` | 组合式 API |
| `/05-router` | Vue Router 4 |
| `/06-pinia` | Pinia 状态管理 |
| `/07-typescript` | TypeScript 融合 |
| `/08-advanced` | 进阶生态 |
| `/09-practice` | 项目实战 |
| `/10-deploy` | 上线与优化 |
| `/project/enterprise-admin` | 企业后台管理实战 |
| `/project/node-api-server` | Node API 服务实战 |

---

## 🧩 各模块知识点速览

- **01 前置基础**：变量/解构/箭头函数、class、Promise、async/await、模块化；TS 类型标注、接口、泛型入门。
- **02 快速上手**：Vite 工程搭建、模板插值/指令、`ref`/`reactive`、`computed`/`watch`/`watchEffect`、生命周期钩子。
- **03 组件化** ★：Props 父子传值（含 Boolean 传值坑）、`defineEmits`、三种插槽、`defineModel` 双向绑定（含自定义修饰符）、`provide`/`inject`、动态组件 + `KeepAlive`、异步组件 + `Suspense`。
- **04 组合式 API**：自定义 Composable 复用逻辑、模板引用 `ref` + `nextTick`、`toRef`/`unref`/`isRef`。
- **05 路由**：声明式/编程式导航、动态路由参数、嵌套路由、导航守卫（全局/路由/组件）、路由懒加载。
- **06 Pinia**：Option Store 与 Setup Store、`storeToRefs`、`$patch`/`$reset`/`$subscribe`、持久化插件实战。
- **07 TS 融合**：泛型 Props/Emits、`InstanceType` + `defineExpose`、Pinia/路由类型、全局 `declare module` 扩展。
- **08 进阶**：自定义指令（7 个钩子）、插件 `install`、Teleport 传送门、Transition/TransitionGroup 动画、VueUse、Vitest 单元测试。
- **09 实战**：Todo CRUD + localStorage、后台管理（表格/表单校验/权限）、移动商城（购物车持久化）、全栈 Vue3 + Node（JWT/axios 封装）。
- **10 上线**：Tree-Shaking / 分包 / Gzip、`.env` 多环境 + TS 声明、EdgeOne/Vercel/Nginx 部署、Lighthouse/Vue DevTools 性能分析。

---

## 🎓 学习建议

1. **按顺序学习**：模块 `01 → 10` 不要跳跃，后面的知识都建立在前面之上。
2. **动手优先**：每个 Demo 都跑起来，**改一改参数、调一调样式**，看结果如何变化。
3. **先读懂，再复写**：对着中文注释理解后，关掉代码**自己从零写一遍**。
4. **做笔记 + 建索引**：把不懂的概念记下来；本项目本身就是一个很好的「概念索引」。
5. **项目驱动**：模块九的四个项目方向，建议**先照抄、再独立扩展**（如给 Todo 加截止日期、给后台加分页）。
6. **善用目录**：每个模块页左侧 TOC 支持点击跳转与滚动高亮，长文用它能快速定位。
7. **重质量而非速度**：模块三（组件化）和模块九（实战）最关键，宁可慢一点也要吃透。

### 推荐学习节奏（4 周计划）

```
第 1 周：模块 01 - 03（基础 + 核心组件化）        ← 最关键，打牢地基
第 2 周：模块 04 - 06（组合式 + 路由 + 状态管理）
第 3 周：模块 07 - 08（TS 融合 + 进阶生态）
第 4 周：模块 09 - 10（项目实战 + 打包上线）
```

### 进阶路线（学完之后）

- 📖 阅读《Vue.js 设计与实现》（霍春阳）深入响应式原理
- 🚀 学习 **Nuxt 3** 掌握 SSR / 全栈渲染
- 📱 尝试 **Uni-app** 开发跨端小程序
- 🧩 为 Vue 生态贡献开源组件或 Demo

---

## ❓ 常见问题（FAQ）

**Q1：为什么页面背景是暗色？**
A：项目采用统一的暗色主题（见 `src/assets/main.css`），卡片、代码块均围绕暗色设计，长时间阅读更护眼。若需浅色，可调整 CSS 变量。

**Q2：代码块里的 `{{ }}` 有时不渲染？**
A：教学代码块统一加了 `v-pre` 指令，强制按纯文本显示，避免被 Vue 模板编译器误解析。真正的可交互插值（如环境变量演示）才保留 `{{ }}`。

**Q3：`npm run build` 失败怎么办？**
A：先看报错是否来自 TS 类型检查（`vue-tsc`）。常见原因：类型标注缺失、Pinia 持久化插件版本字段（`^3.x` 用 `paths`，`^4.x` 才用 `pick`）。修复后重新构建。

**Q4：想接自己的后端？**
A：开发时在 `vite.config.ts` 的 `server.proxy` 配置后端地址；生产环境用 `VITE_API_BASE_URL` 环境变量切换接口域名（见模块十）。

---

## 📖 推荐资源

- 📘 [Vue 3 官方中文文档](https://cn.vuejs.org/)
- 📗 [Vite 官方文档](https://cn.vitejs.dev/)
- 📙 [Pinia 官方文档](https://pinia.vuejs.org/zh/)
- 📕 [Vue Router 4 文档](https://router.vuejs.org/zh/)
- 📓 [TypeScript 官方文档](https://www.typescriptlang.org/zh/)
- 🧰 [VueUse 工具库](https://vueuse.org/)
- 🎬 [B 站黑马程序员 Vue3 教程](https://www.bilibili.com/)
- 📖 《Vue.js 设计与实现》（霍春阳 著）

---

## 🤝 贡献

欢迎提 Issue / PR：

- 修正文档或注释错误
- 补充更有代表性的 Demo
- 优化暗色主题或新增浅色主题

---

## 📄 License

**MIT** —— 可自由学习、分享、修改，请保留原作者信息。
