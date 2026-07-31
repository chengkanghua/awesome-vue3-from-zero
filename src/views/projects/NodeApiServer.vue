<script setup lang="ts">
/**
 * ============================================
 *  全栈实战 · 服务端项目
 *  Node + 原生 http 搭建后端接口服务
 * ============================================
 * 本页面展示完整的后端项目代码，带详细中文注释。
 * 每个模块均可独立阅读、复制到本地运行。
 *
 * 项目目录结构：
 *   server/
 *   ├── package.json        # 依赖 & 脚本
 *   ├── server.js           # ★ 主入口（HTTP Server + 路由 + 中间件）
 *   └── data/
 *       ├── users.json      # 用户数据（JSON 文件模拟数据库）
 *       └── products.json   # 产品数据
 */

import CodeBlock from '@/components/CodeBlock.vue'

// ==================== 代码常量 ====================

const codePackageJson = `{
  "name": "node-api-server",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js",
    "start": "node server.js"
  },
  "dependencies": {
    "jsonwebtoken": "^9.0.0"
  }
}`

const codeServer = `// server.js — Node.js 原生 http 模块搭建 API 服务器（无框架！）
//
// ★ 学习目标：
//    1. 理解 HTTP 协议底层：请求行、请求头、请求体
//    2. 手写路由分发 → 理解 Express/Koa 的路由原理
//    3. 手写中间件链 → 理解洋葱模型
//    4. JSON 文件 CRUD → 理解数据持久化
//    5. JWT 鉴权 → 理解无状态认证
//    6. CORS 跨域 → 理解浏览器同源策略

// ⚠️ 以下为 Node.js 后端代码，仅在 Node 环境运行，浏览器/Vite 无法解析。
//    这里改为注释仅作展示，避免 dev 启动时报 "could not be resolved"。
// import http from 'node:http'
// import { readFile, writeFile } from 'node:fs/promises'
// import { join, dirname } from 'node:path'
// import { fileURLToPath } from 'node:url'
// import jwt from 'jsonwebtoken'

// ── 常量 ──
const PORT = 3456
const JWT_SECRET = 'enterprise-admin-secret-key-2026'
const TOKEN_EXPIRES = '2h'                    // token 2小时过期
const __dirname = dirname(fileURLToPath(import.meta.url))

// ═══════════════════════════════════════════════════════
//  第一部分：数据持久化层（JSON 文件 CRUD）
// ═══════════════════════════════════════════════════════

// 📂 读取 JSON 文件 → 返回解析后的数组
async function readDB(filename: string): Promise<any[]> {
  try {
    const filePath = join(__dirname, 'data', filename)
    const raw = await readFile(filePath, 'utf-8')
    return JSON.parse(raw)
  } catch {
    // 文件不存在 → 返回空数组并创建空文件
    return []
  }
}

// 📝 写入 JSON 文件
async function writeDB(filename: string, data: any[]): Promise<void> {
  const filePath = join(__dirname, 'data', filename)
  await writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

// 🔍 查找下一条记录的 ID（自增）
function nextId(list: any[]): number {
  return list.length > 0 ? Math.max(...list.map((item: any) => item.id)) + 1 : 1
}

// ═══════════════════════════════════════════════════════
//  第二部分：业务逻辑 — 用户模块
// ═══════════════════════════════════════════════════════

interface User {
  id: number
  username: string
  password: string     // 明文存储（学习用，生产环境必须 hash）
  role: string
  createdAt: string
}

async function getUsers(): Promise<User[]> {
  return readDB('users.json')
}

async function addUser(userData: Partial<User>): Promise<User> {
  const users = await getUsers()
  const newUser: User = {
    id: nextId(users),
    username: userData.username || '',
    password: userData.password || '123456',
    role: userData.role || 'viewer',
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  await writeDB('users.json', users)
  return newUser
}

async function updateUser(id: number, updates: Partial<User>): Promise<User | null> {
  const users = await getUsers()
  const index = users.findIndex((u: User) => u.id === id)
  if (index === -1) return null

  // 保留原密码（如果未提供新密码）
  if (updates.password) {
    users[index].password = updates.password
  }
  users[index] = { ...users[index], ...updates, id }   // 防止 id 被修改
  await writeDB('users.json', users)
  return users[index]
}

async function deleteUser(id: number): Promise<boolean> {
  const users = await getUsers()
  const index = users.findIndex((u: User) => u.id === id)
  if (index === -1) return false
  users.splice(index, 1)
  await writeDB('users.json', users)
  return true
}

// ═══════════════════════════════════════════════════════
//  第三部分：业务逻辑 — 产品模块（简化版）
// ═══════════════════════════════════════════════════════

interface Product {
  id: number
  name: string
  price: number
  stock: number
  createdAt: string
}

async function getProducts(): Promise<Product[]> {
  return readDB('products.json')
}

async function addProduct(data: Partial<Product>): Promise<Product> {
  const products = await getProducts()
  const product: Product = {
    id: nextId(products),
    name: data.name || '',
    price: data.price || 0,
    stock: data.stock || 0,
    createdAt: new Date().toISOString(),
  }
  products.push(product)
  await writeDB('products.json', products)
  return product
}

async function updateProduct(id: number, updates: Partial<Product>): Promise<Product | null> {
  const products = await getProducts()
  const index = products.findIndex((p: Product) => p.id === id)
  if (index === -1) return null
  products[index] = { ...products[index], ...updates, id }
  await writeDB('products.json', products)
  return products[index]
}

async function deleteProduct(id: number): Promise<boolean> {
  const products = await getProducts()
  const index = products.findIndex((p: Product) => p.id === id)
  if (index === -1) return false
  products.splice(index, 1)
  await writeDB('products.json', products)
  return true
}

// ═══════════════════════════════════════════════════════
//  第四部分：路由分发（手写简易路由）
// ═══════════════════════════════════════════════════════

// ── 统一响应格式 ──
interface ApiResponse<T = any> {
  code: number       // 0 = 成功，非 0 = 失败
  data: T            // 业务数据
  message: string    // 提示信息
}

function success<T>(data: T, message = 'ok'): ApiResponse<T> {
  return { code: 0, data, message }
}

function error(message: string, code = -1): ApiResponse {
  return { code, data: null, message }
}

// ── 工具函数：解析请求体（JSON） ──
async function parseBody(req: http.IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', chunk => { body += chunk })   // 拼接数据块
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})     // JSON → 对象
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
    req.on('error', reject)
  })
}

// ── 工具函数：从 URL 中提取路径参数 ──
// /api/users/3 → { path: '/api/users/:id', params: { id: '3' } }
function matchRoute(url: string, method: string) {
  // 先尝试精确匹配
  for (const [key, handler] of routeMap.entries()) {
    const [routeMethod, routePath] = key.split(' ')

    // 检查是否有动态参数 (如 /users/:id)
    const routeParts = routePath.split('/')
    const urlParts = url.split('/')

    if (routeParts.length !== urlParts.length) continue
    if (routeMethod !== method) continue

    const params: Record<string, string> = {}
    let matched = true
    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        params[routeParts[i].slice(1)] = urlParts[i]   // 捕获动态参数
      } else if (routeParts[i] !== urlParts[i]) {
        matched = false
        break
      }
    }
    if (matched) return { handler, params }
  }
  return null
}

// ── 路由表（Map：'METHOD /path' → handler）──
type RouteHandler = (
  req: http.IncomingMessage,
  res: http.ServerResponse,
  params: Record<string, string>
) => Promise<void>

const routeMap = new Map<string, RouteHandler>()

// 注册路由
function route(method: string, path: string, handler: RouteHandler) {
  routeMap.set(\`\${method} \${path}\`, handler)
}

// ═══════════════════════════════════════════════════════
//  第五部分：注册所有 API 路由
// ═══════════════════════════════════════════════════════

// ── 登录接口（无需鉴权）──
route('POST', '/api/login', async (req, res) => {
  const body = await parseBody(req)
  const { username, password } = body

  // 查找用户（简化：固定账号密码）
  if (username === 'admin' && password === '123456') {
    const token = jwt.sign(
      { username, role: 'admin' },    // payload
      JWT_SECRET,                      // 密钥
      { expiresIn: TOKEN_EXPIRES }     // 过期时间
    )
    sendJSON(res, 200, success({
      token,
      user: { id: 1, username: 'admin', role: 'admin' },
    }, '登录成功'))
  } else {
    sendJSON(res, 401, error('用户名或密码错误'))
  }
})

// ── 用户 CRUD（需要鉴权）──
route('GET', '/api/users', async (req, res) => {
  const users = await getUsers()
  // 不返回密码字段（安全）
  const safeUsers = users.map(({ password, ...u }) => u)
  sendJSON(res, 200, success(safeUsers))
})

route('POST', '/api/users', async (req, res) => {
  const body = await parseBody(req)
  const user = await addUser(body)
  const { password, ...safe } = user
  sendJSON(res, 201, success(safe, '用户创建成功'))
})

route('PUT', '/api/users/:id', async (req, res, params) => {
  const body = await parseBody(req)
  const id = parseInt(params.id)
  const user = await updateUser(id, body)
  if (!user) return sendJSON(res, 404, error('用户不存在'))
  const { password, ...safe } = user
  sendJSON(res, 200, success(safe, '用户更新成功'))
})

route('DELETE', '/api/users/:id', async (req, res, params) => {
  const id = parseInt(params.id)
  const ok = await deleteUser(id)
  if (!ok) return sendJSON(res, 404, error('用户不存在'))
  sendJSON(res, 200, success(null, '用户删除成功'))
})

// ── 产品 CRUD（需要鉴权）──
route('GET', '/api/products', async (req, res) => {
  const products = await getProducts()
  sendJSON(res, 200, success(products))
})

route('POST', '/api/products', async (req, res) => {
  const body = await parseBody(req)
  const product = await addProduct(body)
  sendJSON(res, 201, success(product, '产品创建成功'))
})

route('PUT', '/api/products/:id', async (req, res, params) => {
  const body = await parseBody(req)
  const id = parseInt(params.id)
  const product = await updateProduct(id, body)
  if (!product) return sendJSON(res, 404, error('产品不存在'))
  sendJSON(res, 200, success(product, '产品更新成功'))
})

route('DELETE', '/api/products/:id', async (req, res, params) => {
  const id = parseInt(params.id)
  const ok = await deleteProduct(id)
  if (!ok) return sendJSON(res, 404, error('产品不存在'))
  sendJSON(res, 200, success(null, '产品删除成功'))
})

// ═══════════════════════════════════════════════════════
//  第六部分：中间件系统
// ═══════════════════════════════════════════════════════

// ── CORS 中间件（允许跨域） ──
function corsMiddleware(req: http.IncomingMessage, res: http.ServerResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')            // 允许所有来源
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization')
  res.setHeader('Access-Control-Max-Age', '86400')             // 预检请求缓存 24 小时
}

// ── JWT 鉴权中间件 ──
function authMiddleware(req: http.IncomingMessage, res: http.ServerResponse): boolean {
  // 登录接口不需要鉴权
  if (req.url === '/api/login') return true

  // 提取 Authorization header
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendJSON(res, 401, error('未登录或 token 缺失'))
    return false
  }

  // 验证 JWT token
  const token = authHeader.slice(7)  // 去掉 "Bearer " 前缀
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    // 将解码后的用户信息挂到请求对象上（后续 handler 可用）
    ;(req as any).user = decoded
    return true
  } catch (e: any) {
    if (e.name === 'TokenExpiredError') {
      sendJSON(res, 401, error('Token 已过期，请重新登录'))
    } else {
      sendJSON(res, 401, error('Token 无效'))
    }
    return false
  }
}

// ═══════════════════════════════════════════════════════
//  第七部分：HTTP Server 核心
// ═══════════════════════════════════════════════════════

// ── 工具函数：发送 JSON 响应 ──
function sendJSON(res: http.ServerResponse, statusCode: number, data: any) {
  const json = JSON.stringify(data)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(json),
  })
  res.end(json)
}

// ── 预处理 OPTIONS 请求（跨域预检）──
function handlePreflight(req: http.IncomingMessage, res: http.ServerResponse): boolean {
  if (req.method === 'OPTIONS') {
    corsMiddleware(req, res)
    res.writeHead(204)
    res.end()
    return true
  }
  return false
}

// ══ 以下为 codeServer 展示字符串内容（Node 端代码，仅作教学展示，不在浏览器执行）══
const server = http.createServer(async (req, res) => {
  const startTime = Date.now()
  const { method, url } = req

  console.log(\`→ \${method} \${url}\`)

  // ── 1. CORS 中间件（所有请求都需要）──
  corsMiddleware(req, res)

  // ── 2. 处理 OPTIONS 预检请求 ──
  if (handlePreflight(req, res)) return

  // ── 3. 鉴权中间件（除登录外都需要验证 token）──
  if (!authMiddleware(req, res)) return

  // ── 4. 路由匹配 & 分发 ──
  try {
    const matched = matchRoute(url!, method!)
    if (matched) {
      await matched.handler(req, res, matched.params)
      const elapsed = Date.now() - startTime
      console.log(\`  ✓ \${res.statusCode} (\${elapsed}ms)\`)
    } else {
      // 404 兜底
      sendJSON(res, 404, error(\`不存在的接口: \${method} \${url}\`))
      console.log(\`  ✗ 404 Not Found\`)
    }
  } catch (e: any) {
    // 500 捕获未处理异常
    console.error('服务器内部错误:', e)
    sendJSON(res, 500, error('服务器内部错误: ' + e.message))
  }
})

// ── 启动服务器 ──
server.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════╗')
  console.log('║   📡 API Server 启动成功！                  ║')
  console.log(\`║   地址: http://localhost:\${PORT}              \`)
  console.log('║   接口:                                      ║')
  console.log('║     POST   /api/login         登录            ║')
  console.log('║     GET    /api/users         用户列表        ║')
  console.log('║     POST   /api/users         新增用户        ║')
  console.log('║     PUT    /api/users/:id     更新用户        ║')
  console.log('║     DELETE /api/users/:id     删除用户        ║')
  console.log('║     GET    /api/products      产品列表        ║')
  console.log('║     POST   /api/products      新增产品        ║')
  console.log('║     PUT    /api/products/:id  更新产品        ║')
  console.log('║     DELETE /api/products/:id  删除产品        ║')
  console.log('╚════════════════════════════════════════════╝')
})`

const codeUsersJson = `// data/users.json — 用户初始数据
[
  {
    "id": 1,
    "username": "admin",
    "password": "123456",
    "role": "admin",
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": 2,
    "username": "zhangsan",
    "password": "123456",
    "role": "editor",
    "createdAt": "2026-01-02T00:00:00.000Z"
  },
  {
    "id": 3,
    "username": "lisi",
    "password": "123456",
    "role": "viewer",
    "createdAt": "2026-01-03T00:00:00.000Z"
  }
]`

const codeProductsJson = `// data/products.json — 产品初始数据
[
  {
    "id": 1,
    "name": "Vue3 企业级实战课",
    "price": 299,
    "stock": 1000,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": 2,
    "name": "TypeScript 7 零基础到精通",
    "price": 199,
    "stock": 500,
    "createdAt": "2026-01-02T00:00:00.000Z"
  },
  {
    "id": 3,
    "name": "Node.js 全栈实战",
    "price": 399,
    "stock": 300,
    "createdAt": "2026-01-03T00:00:00.000Z"
  }
]`

const sections = [
  { id: 'pkg', title: '📦 package.json', code: codePackageJson },
  { id: 'server', title: '⭐ server.js — 主入口（完整 7 大模块）', code: codeServer },
  { id: 'users-json', title: '📂 data/users.json — 用户初始数据', code: codeUsersJson },
  { id: 'products-json', title: '📂 data/products.json — 产品初始数据', code: codeProductsJson },
]
</script>

<template>
  <div class="project-page">
    <!-- 头部 -->
    <header class="project-hero">
      <router-link to="/01-pre-basics" class="back-link">← 返回阶段 13 总览</router-link>
      <h1>⚙️ 服务端项目：Node + 原生 http 搭建后端接口服务</h1>
      <p class="hero-desc">
        零框架、零依赖（仅 JWT 库），用 Node.js 原生 http 模块从零搭建 RESTful API 服务器。
        包含路由分发、中间件链、JSON 文件 CRUD、CORS 跨域处理、JWT 鉴权等核心能力。
        所有代码带详细注释，可直接复制运行。
      </p>
      <div class="hero-meta">
        <span>📦 Node.js 20+ · jsonwebtoken</span>
        <span>📁 仅 4 个文件</span>
        <span>🔌 零框架依赖</span>
      </div>
    </header>

    <!-- 项目结构 -->
    <section class="project-section" id="structure">
      <h2>📁 项目目录结构</h2>
      <pre class="tree"><code><!--
-->server/
├── package.json            # 项目依赖 & 脚本
├── server.js               # ★ 主入口（全部核心逻辑）
└── data/
    ├── users.json          # 用户数据（JSON 文件模拟数据库）
    └── products.json       # 产品数据<!--
      --></code></pre>
    </section>

    <!-- server.js 模块展示 -->
    <section class="project-section" id="modules">
      <h2>🧩 server.js 七大模块概要</h2>
      <div class="module-grid">
        <div class="module-card">
          <h4>① 数据持久化层</h4>
          <p>readDB / writeDB 封装 fs 读写<br/>nextId 自增 ID 生成<br/>JSON 文件模拟数据库</p>
        </div>
        <div class="module-card">
          <h4>② 业务逻辑层</h4>
          <p>用户模块：CRUD 完整实现<br/>产品模块：CRUD 完整实现<br/>密码脱敏返回（安全）</p>
        </div>
        <div class="module-card">
          <h4>③ 路由分发</h4>
          <p>手写路由匹配器<br/>支持动态参数 /users/:id<br/>Map 结构存储路由表</p>
        </div>
        <div class="module-card">
          <h4>④ 中间件系统</h4>
          <p>CORS 跨域中间件<br/>JWT 鉴权中间件<br/>洋葱模型执行链</p>
        </div>
        <div class="module-card">
          <h4>⑤ 请求处理</h4>
          <p>parseBody JSON 解析<br/>统一响应格式<br/>错误分类处理</p>
        </div>
        <div class="module-card">
          <h4>⑥ JWT 认证</h4>
          <p>登录生成 token<br/>Bearer 认证方式<br/>token 过期自动处理</p>
        </div>
        <div class="module-card">
          <h4>⑦ HTTP Server</h4>
          <p>http.createServer<br/>请求日志记录<br/>性能耗时统计</p>
        </div>
      </div>
    </section>

    <!-- 接口文档 -->
    <section class="project-section" id="api">
      <h2>📡 API 接口文档</h2>
      <div class="api-table-wrap">
        <table class="api-table">
          <thead>
            <tr><th>方法</th><th>路径</th><th>说明</th><th>鉴权</th><th>请求体</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="method post">POST</span></td><td>/api/login</td><td>用户登录</td><td>否</td><td>{username, password}</td></tr>
            <tr><td><span class="method get">GET</span></td><td>/api/users</td><td>获取用户列表</td><td>是</td><td>-</td></tr>
            <tr><td><span class="method post">POST</span></td><td>/api/users</td><td>新增用户</td><td>是</td><td>{username, role}</td></tr>
            <tr><td><span class="method put">PUT</span></td><td>/api/users/:id</td><td>更新用户</td><td>是</td><td>{username?, role?}</td></tr>
            <tr><td><span class="method delete">DELETE</span></td><td>/api/users/:id</td><td>删除用户</td><td>是</td><td>-</td></tr>
            <tr><td><span class="method get">GET</span></td><td>/api/products</td><td>获取产品列表</td><td>是</td><td>-</td></tr>
            <tr><td><span class="method post">POST</span></td><td>/api/products</td><td>新增产品</td><td>是</td><td>{name, price, stock}</td></tr>
            <tr><td><span class="method put">PUT</span></td><td>/api/products/:id</td><td>更新产品</td><td>是</td><td>{name?, price?, stock?}</td></tr>
            <tr><td><span class="method delete">DELETE</span></td><td>/api/products/:id</td><td>删除产品</td><td>是</td><td>-</td></tr>
          </tbody>
        </table>
      </div>

      <div class="info-card">
        <h3>统一响应格式</h3>
        <pre class="cmd">{
  "code": 0,        // 0 = 成功，非 0 = 失败
  "data": { ... },  // 业务数据
  "message": "ok"   // 提示信息
}</pre>
      </div>
    </section>

    <!-- 运行说明 -->
    <section class="project-section" id="setup">
      <h2>🚀 运行说明</h2>
      <div class="info-card">
        <h3>第一步：初始化项目</h3>
        <pre class="cmd">mkdir node-api-server && cd node-api-server
npm init -y
npm install jsonwebtoken</pre>
      </div>
      <div class="info-card">
        <h3>第二步：创建数据文件</h3>
        <pre class="cmd">mkdir data</pre>
        <p class="note">将 users.json 和 products.json 放入 data/ 目录（见下方代码）</p>
      </div>
      <div class="info-card">
        <h3>第三步：启动服务器</h3>
        <pre class="cmd">node --watch server.js</pre>
        <p class="note">
          服务启动在 http://localhost:3456<br/>
          使用 <code>--watch</code> 标志（Node 18.11+）可在代码修改后自动重启
        </p>
      </div>
      <div class="info-card">
        <h3>第四步：测试接口</h3>
        <pre class="cmd"><!--
--># 登录测试
curl -X POST http://localhost:3456/api/login \\
  -H "Content-Type: application/json" \\
  -d '{"username":"admin","password":"123456"}'

# 带 token 访问受保护接口
curl http://localhost:3456/api/users \\
  -H "Authorization: Bearer <返回的token>"<!--
        --></pre>
      </div>
    </section>

    <!-- 部署 -->
    <section class="project-section" id="deploy">
      <h2>📦 生产部署</h2>
      <div class="info-card">
        <h3>使用 PM2 进程管理（推荐）</h3>
        <pre class="cmd">npm install -g pm2
pm2 start server.js --name "node-api-server"
pm2 save
pm2 startup    # 设置开机自启</pre>
      </div>
      <div class="info-card">
        <h3>Docker 部署</h3>
        <pre class="cmd"><!--
--># Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json .
RUN npm install --production
COPY . .
EXPOSE 3456
CMD ["node", "server.js"]

# 构建 & 运行
docker build -t node-api-server .
docker run -d -p 3456:3456 node-api-server<!--
        --></pre>
      </div>
    </section>

    <!-- 完整代码 -->
    <section class="project-section" id="code">
      <h2>📝 完整项目代码</h2>
      <p class="section-desc">
        以下为所有源文件的完整代码，按文件顺序排列。每段代码都带详细中文注释，可直接复制使用。
      </p>

      <div v-for="section in sections" :key="section.id" class="code-section">
        <h3>{{ section.title }}</h3>
        <CodeBlock :code="section.code" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.project-page {
  min-height: 100vh;
  background: #0f0f1a;
  color: #e0e0e0;
  padding-bottom: 60px;
}

/* Hero */
.project-hero {
  padding: 40px 48px 32px;
  background: linear-gradient(135deg, rgba(66,184,131,0.08) 0%, transparent 100%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.back-link {
  display: inline-block;
  margin-bottom: 16px;
  font-size: 13px;
  color: #42b883;
  text-decoration: none;
}
.back-link:hover { opacity: 0.7; }
.project-hero h1 {
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 12px;
  color: #f0f0f0;
}
.hero-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #999;
  max-width: 800px;
  margin: 0 0 16px;
}
.hero-meta {
  display: flex;
  gap: 20px;
  font-size: 12px;
  color: #666;
}

/* Sections */
.project-section {
  padding: 32px 48px;
  max-width: 1000px;
}
.project-section h2 {
  font-size: 20px;
  color: #42b883;
  margin: 0 0 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.section-desc {
  font-size: 13px;
  color: #888;
  margin-bottom: 24px;
}

/* Tree */
.tree {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  padding: 18px 22px;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.8;
  color: #aaa;
  overflow-x: auto;
}

/* Module grid */
.module-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}
.module-card {
  padding: 16px 18px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
}
.module-card h4 {
  font-size: 13px;
  color: #42b883;
  margin: 0 0 8px;
}
.module-card p {
  font-size: 12px;
  color: #888;
  line-height: 1.7;
  margin: 0;
}

/* API table */
.api-table-wrap {
  overflow-x: auto;
  margin-bottom: 20px;
}
.api-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.api-table th, .api-table td {
  padding: 9px 14px;
  text-align: left;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.api-table th {
  color: #888;
  font-weight: 600;
  font-size: 12px;
}
.api-table td { color: #ccc; }
.method {
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}
.method.get { background: rgba(66,184,131,0.12); color: #42b883; }
.method.post { background: rgba(100,150,255,0.12); color: #6496ff; }
.method.put { background: rgba(255,180,50,0.12); color: #ffb432; }
.method.delete { background: rgba(255,80,80,0.12); color: #ff5050; }

/* Info cards */
.info-card {
  margin-bottom: 18px;
  padding: 18px 22px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
}
.info-card h3 {
  font-size: 14px;
  color: #f0f0f0;
  margin: 0 0 10px;
}
.cmd {
  background: #1a1a2e;
  color: #42b883;
  padding: 12px 16px;
  border-radius: 6px;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.7;
  overflow-x: auto;
  margin: 0;
}
.note {
  margin-top: 8px;
  font-size: 12px;
  color: #777;
  line-height: 1.6;
}
.note code {
  background: rgba(66,184,131,0.1);
  color: #42b883;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}

/* Code sections */
.code-section {
  margin-bottom: 28px;
}
.code-section h3 {
  font-size: 15px;
  font-weight: 600;
  color: #ddd;
  margin: 0 0 10px;
}
</style>
