# React 完整学习指南 - 从 Vue3 到 React

这是一个全面的 React 学习示例项目，专门为从 Vue3 转过来的开发者设计。

## 快速开始

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 访问完整指南：
   - **基础指南**：`http://localhost:5173/guide` - 涵盖所有核心概念
   - **高级用法**：`http://localhost:5173/advanced` - 性能优化、最佳实践
   - **实际场景**：`http://localhost:5173/practical` - 常用组件和功能（12个）
   - **更多示例**：`http://localhost:5173/more` - 事件处理、异步操作、浏览器 API（9个）
   - **额外示例**：`http://localhost:5173/extra` - UI 组件和实用功能（10个）
   - 或者点击首页的导航链接

## 涵盖内容

### 1. 状态定义（State）
- ✅ `useState` - 基础类型、对象、数组
- ✅ 函数式初始化

### 2. 状态修改（多种方式）
- ✅ 基础类型更新
- ✅ 对象更新（展开运算符、函数式更新）
- ✅ 数组更新（添加、删除、修改）
- ✅ 嵌套对象/数组更新

### 3. Computed 和 Watch
- ✅ `useMemo` - 计算属性等价物
- ✅ `useEffect` - 监听器等价物
- ✅ 多种监听模式（立即执行、清理函数等）

### 4. 状态管理
- ✅ Context API（内置）
- ✅ Zustand（类似 Pinia，推荐）
- ✅ Redux Toolkit（大型应用）

### 5. 路由跳转
- ✅ 基础跳转
- ✅ 查询参数（URL 参数）
- ✅ 路径参数
- ✅ State 传递
- ✅ 替换跳转

### 6. 生命周期
- ✅ `useEffect` - 挂载、更新、卸载
- ✅ 获取旧值
- ✅ 清理函数

### 7. 动态 Class 和 Style
- ✅ 三元运算符
- ✅ 模板字符串
- ✅ 数组 join
- ✅ 对象形式 style

### 8. 条件渲染
- ✅ `&&` 运算符（v-if）
- ✅ 三元运算符
- ✅ 立即执行函数
- ✅ v-show 等价物

### 9. 组件通信
- ✅ Props（字符串、对象、方法）
- ✅ Children（插槽）
- ✅ 命名插槽
- ✅ Ref 调用子组件方法
- ✅ 子组件通知父组件

### 10. 列表渲染
- ✅ `map` 方法（v-for）
- ✅ 带过滤的列表
- ✅ 嵌套列表
- ✅ Key 的重要性

### 11. 全局方法/属性
- ✅ 导出对象
- ✅ 自定义 Hook
- ✅ Context

### 12. 其他 React 用法
- ✅ `useRef` - DOM 引用
- ✅ `useCallback` - 缓存函数
- ✅ `useReducer` - 复杂状态管理
- ✅ 自定义 Hook
- ✅ 受控组件 vs 非受控组件
- ✅ Fragment
- ✅ 错误边界
- ✅ 懒加载
- ✅ Portal

## Vue3 vs React 对照表

| Vue3 | React | 说明 |
|------|-------|------|
| `ref(0)` | `useState(0)` | 基础状态 |
| `reactive({})` | `useState({})` | 对象/数组状态 |
| `computed(() => ...)` | `useMemo(() => ..., [deps])` | 计算属性 |
| `watch(count, ...)` | `useEffect(() => ..., [count])` | 监听器 |
| `v-if` | `{condition && <div>}` | 条件渲染 |
| `v-show` | `style={{display: condition ? 'block' : 'none'}}` | 显示/隐藏 |
| `v-for` | `list.map((item, i) => <div key={i}>)` | 列表渲染 |
| `:class` | `className={...}` | 动态类名 |
| `:style` | `style={{...}}` | 动态样式 |
| `props` | `props` | 组件属性 |
| `<slot />` | `{children}` | 插槽 |
| `defineExpose` | `useImperativeHandle` | 暴露方法 |
| `this.$refs` | `ref.current` | 引用 |
| Pinia | Zustand/Redux | 状态管理 |
| `router.push` | `navigate` | 路由跳转 |

## 文件结构

```
src/
├── ReactCompleteGuide.jsx      # 基础指南（核心概念）
├── ReactAdvancedExamples.jsx   # 高级用法和最佳实践
├── ReactPracticalExamples.jsx  # 实际开发场景（12个常用功能）
├── ReactMoreExamples.jsx       # 更多实用示例（事件、异步、API等，9个）
├── ReactExtraExamples.jsx      # 额外实用示例（UI组件等，10个）
├── store/
│   ├── zustandStore.js        # Zustand 状态管理示例
│   └── reduxStore.js          # Redux 状态管理示例
├── LazyComponent.jsx          # 懒加载组件示例
├── App.jsx                    # 路由配置
└── main.jsx                   # 入口文件
```

## 示例内容总览

### 基础指南 (`/guide`)
- ✅ 状态定义和修改
- ✅ Computed 和 Watch
- ✅ 状态管理（Context、Zustand、Redux）
- ✅ 路由跳转
- ✅ 生命周期
- ✅ 动态 Class 和 Style
- ✅ 条件渲染
- ✅ 组件通信
- ✅ 列表渲染
- ✅ 全局方法/属性
- ✅ 其他 React 用法

### 高级用法 (`/advanced`)
- ✅ React.memo 优化
- ✅ useMemo 和 useCallback 详解
- ✅ 懒加载（代码分割）
- ✅ Portal（渲染到其他位置）
- ✅ 自定义 Hook（复用逻辑）
- ✅ 性能优化技巧
- ✅ 表单处理最佳实践

### 实际场景 (`/practical`)
- ✅ 搜索和过滤
- ✅ 分页功能
- ✅ 排序功能
- ✅ 模态框/对话框
- ✅ 标签页（Tabs）
- ✅ 手风琴（Accordion）
- ✅ 下拉菜单
- ✅ 工具提示（Tooltip）
- ✅ 加载状态
- ✅ 文件上传和预览
- ✅ 无限滚动
- ✅ 拖拽排序

### 更多示例 (`/more`)
- ✅ 事件处理的各种方式
- ✅ 异步数据获取（多种方式）
- ✅ 防抖和节流
- ✅ 动画效果
- ✅ 本地存储（localStorage/sessionStorage）
- ✅ 复制到剪贴板
- ✅ 获取用户位置
- ✅ 倒计时器
- ✅ 图片懒加载

### 额外示例 (`/extra`)
- ✅ Toast 通知消息
- ✅ 进度条
- ✅ 图片轮播（Carousel）
- ✅ 多步骤表单（Wizard）
- ✅ 实时搜索建议（自动完成）
- ✅ 颜色选择器
- ✅ 侧边栏/抽屉菜单
- ✅ 主题切换（深色/浅色模式）
- ✅ 确认对话框
- ✅ 响应式布局

## 学习建议

1. **按顺序学习**：从状态定义开始，逐步学习每个概念
2. **动手实践**：修改示例代码，观察效果
3. **对比理解**：将 React 语法与 Vue3 语法对比
4. **查看控制台**：很多示例会在控制台输出日志

## 常见问题

### Q: 为什么修改对象/数组要用展开运算符？
A: React 使用浅比较来判断是否需要更新。直接修改对象/数组不会触发重新渲染，必须创建新对象/数组。

### Q: useEffect 的依赖项数组是什么？
A: 依赖项数组告诉 React 什么时候重新执行 effect。空数组 `[]` 表示只在挂载时执行一次，没有数组表示每次渲染都执行。

### Q: 什么时候用 useMemo/useCallback？
A: 主要用于性能优化。当计算昂贵或需要稳定引用时使用。不要过度使用，因为本身也有开销。

### Q: Zustand 和 Redux 选哪个？
A: 
- **Zustand**：更简单，类似 Pinia，适合中小型应用
- **Redux**：功能更强大，生态更丰富，适合大型应用

## 下一步

- 学习 React Hooks 的详细用法
- 了解 React 性能优化技巧
- 学习 React 18+ 新特性（Suspense、并发渲染等）
- 实践构建一个完整的 React 应用

## 参考资源

- [React 官方文档](https://react.dev/)
- [React Hooks 文档](https://react.dev/reference/react)
- [Zustand 文档](https://zustand-demo.pmnd.rs/)
- [Redux Toolkit 文档](https://redux-toolkit.js.org/)
