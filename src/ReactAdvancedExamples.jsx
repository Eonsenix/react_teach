/**
 * ============================================
 * React 高级用法和最佳实践
 * ============================================
 * 
 * 这个文件包含更多高级的 React 用法
 */

import { useState, useEffect, useRef, useMemo, useCallback, Suspense, lazy, memo } from 'react'
import { createPortal } from 'react-dom'

// ============================================
// 1. React.memo（类似 Vue 的 defineComponent 优化）
// ============================================
/**
 * React.memo 用于优化函数组件，避免不必要的重渲染
 * 类似 Vue 的 defineComponent 或 shouldComponentUpdate
 */

// 普通组件（每次父组件更新都会重渲染）
function NormalChild({ name }) {
  console.log('NormalChild 渲染了')
  return <div>普通子组件: {name}</div>
}

// 使用 memo 优化的组件（只有 props 改变时才重渲染）
const MemoizedChild = memo(function MemoizedChild({ name }) {
  console.log('MemoizedChild 渲染了')
  return <div>优化的子组件: {name}</div>
})

// 自定义比较函数（类似 Vue 的 shouldComponentUpdate）
const CustomMemoizedChild = memo(
  function CustomMemoizedChild({ user }) {
    console.log('CustomMemoizedChild 渲染了')
    return <div>自定义比较: {user.name}</div>
  },
  (prevProps, nextProps) => {
    // 返回 true 表示 props 相同，不需要更新
    // 返回 false 表示 props 不同，需要更新
    return prevProps.user.name === nextProps.user.name
  }
)

function MemoExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('张三')
  const [user, setUser] = useState({ name: '李四', age: 25 })

  return (
    <div>
      <h2>React.memo 示例</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加 Count</button>
      <button onClick={() => setName('王五')}>改变 Name</button>
      <NormalChild name={name} />
      <MemoizedChild name={name} />
      <CustomMemoizedChild user={user} />
      <p>打开控制台查看渲染日志</p>
    </div>
  )
}

// ============================================
// 2. useMemo 和 useCallback 的详细用法
// ============================================
function MemoAndCallbackExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('张三')
  const [list, setList] = useState([1, 2, 3, 4, 5])

  // useMemo: 缓存计算结果
  const expensiveValue = useMemo(() => {
    console.log('计算 expensiveValue')
    return list.reduce((sum, item) => sum + item, 0) * count
  }, [list, count])

  // useMemo: 缓存对象引用（避免子组件不必要的重渲染）
  const userInfo = useMemo(() => ({
    name,
    count,
    timestamp: Date.now()
  }), [name, count])

  // useCallback: 缓存函数引用
  const handleClick = useCallback(() => {
    console.log('点击了，count:', count)
  }, [count]) // 只有 count 改变时才重新创建函数

  // useCallback: 传递给子组件的回调
  const handleItemClick = useCallback((item) => {
    console.log('点击了项目:', item)
    setList(prev => prev.filter(i => i !== item))
  }, []) // 空数组表示函数永远不会改变

  return (
    <div>
      <h2>useMemo 和 useCallback 示例</h2>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={() => setCount(count + 1)}>Count +1</button>
      <button onClick={() => setName('李四')}>改变 Name</button>
      <button onClick={handleClick}>调用缓存函数</button>
      <div>
        <h3>列表（点击删除）</h3>
        {list.map(item => (
          <div key={item} onClick={() => handleItemClick(item)} style={{ cursor: 'pointer' }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 3. 懒加载（代码分割）
// ============================================
/**
 * React.lazy 用于代码分割，按需加载组件
 * 类似 Vue 的 defineAsyncComponent
 */

// 懒加载组件
const LazyComponent = lazy(() => import('./LazyComponent'))

function LazyLoadingExample() {
  const [showLazy, setShowLazy] = useState(false)

  return (
    <div>
      <h2>懒加载示例</h2>
      <button onClick={() => setShowLazy(!showLazy)}>
        {showLazy ? '隐藏' : '显示'} 懒加载组件
      </button>
      {showLazy && (
        <Suspense fallback={<div>加载中...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  )
}

// ============================================
// 4. Portal（渲染到 DOM 其他位置）
// ============================================
/**
 * Portal 用于将组件渲染到 DOM 树的其他位置
 * 常用于模态框、提示框等
 */
function PortalExample() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div>
      <h2>Portal 示例</h2>
      <button onClick={() => setShowModal(true)}>打开模态框</button>
      {showModal && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              maxWidth: '400px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>这是通过 Portal 渲染的模态框</h3>
            <p>它被渲染到了 body 元素下，而不是当前组件树中</p>
            <button onClick={() => setShowModal(false)}>关闭</button>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

// ============================================
// 5. 自定义 Hook（复用逻辑）
// ============================================
/**
 * 自定义 Hook 用于复用状态逻辑
 * 类似 Vue 的 composables
 */

// 自定义 Hook: 使用 localStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      setStoredValue(value)
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(error)
    }
  }, [key])

  return [storedValue, setValue]
}

// 自定义 Hook: 防抖
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// 自定义 Hook: 节流
function useThrottle(value, limit) {
  const [throttledValue, setThrottledValue] = useState(value)
  const lastRan = useRef(Date.now())

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value)
        lastRan.current = Date.now()
      }
    }, limit - (Date.now() - lastRan.current))

    return () => {
      clearTimeout(handler)
    }
  }, [value, limit])

  return throttledValue
}

// 自定义 Hook: 获取窗口尺寸
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

function CustomHooksExample() {
  const [name, setName] = useLocalStorage('name', '')
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  const windowSize = useWindowSize()

  useEffect(() => {
    console.log('搜索:', debouncedSearchTerm)
  }, [debouncedSearchTerm])

  return (
    <div>
      <h2>自定义 Hook 示例</h2>
      <div>
        <h3>useLocalStorage</h3>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="输入名称（会保存到 localStorage）"
        />
        <p>保存的值: {name}</p>
      </div>
      <div>
        <h3>useDebounce</h3>
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="输入搜索关键词（500ms 防抖）"
        />
        <p>防抖后的值: {debouncedSearchTerm}</p>
      </div>
      <div>
        <h3>useWindowSize</h3>
        <p>窗口尺寸: {windowSize.width} x {windowSize.height}</p>
      </div>
    </div>
  )
}

// ============================================
// 6. 错误边界（需要类组件，这里提供示例代码）
// ============================================
/**
 * 错误边界用于捕获子组件的错误
 * 注意：错误边界必须是类组件
 */

// class ErrorBoundary extends React.Component {
//   constructor(props) {
//     super(props)
//     this.state = { hasError: false, error: null }
//   }

//   static getDerivedStateFromError(error) {
//     return { hasError: true, error }
//   }

//   componentDidCatch(error, errorInfo) {
//     console.error('错误边界捕获到错误:', error, errorInfo)
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div>
//           <h2>出错了！</h2>
//           <p>{this.state.error?.message}</p>
//           <button onClick={() => this.setState({ hasError: false, error: null })}>
//             重试
//           </button>
//         </div>
//       )
//     }

//     return this.props.children
//   }
// }

// ============================================
// 7. 性能优化技巧
// ============================================
function PerformanceOptimizationExample() {
  const [count, setCount] = useState(0)
  const [items, setItems] = useState(
    Array.from({ length: 1000 }, (_, i) => ({ id: i, value: i }))
  )

  // 优化1: 使用 useMemo 缓存计算结果
  const filteredItems = useMemo(() => {
    console.log('过滤列表')
    return items.filter(item => item.value % 2 === 0)
  }, [items])

  // 优化2: 使用 useCallback 缓存事件处理函数
  const handleItemClick = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }, [])

  // 优化3: 虚拟滚动（对于超长列表，使用 react-window 或 react-virtualized）

  return (
    <div>
      <h2>性能优化示例</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Count +1</button>
      <p>过滤后的项目数量: {filteredItems.length}</p>
      <div style={{ maxHeight: '200px', overflow: 'auto' }}>
        {filteredItems.map(item => (
          <div key={item.id} onClick={() => handleItemClick(item.id)}>
            {item.value}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 8. 表单处理最佳实践
// ============================================
function FormBestPracticesExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    agree: false
  })
  const [errors, setErrors] = useState({})

  // 统一处理输入变化
  const handleChange = useCallback((field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }, [errors])

  // 表单验证
  const validate = useCallback(() => {
    const newErrors = {}
    if (!formData.name) newErrors.name = '姓名不能为空'
    if (!formData.email) {
      newErrors.email = '邮箱不能为空'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '邮箱格式不正确'
    }
    if (!formData.age || formData.age < 0) {
      newErrors.age = '年龄必须大于0'
    }
    return newErrors
  }, [formData])

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length === 0) {
      console.log('提交表单:', formData)
      alert('表单提交成功！')
    } else {
      setErrors(newErrors)
    }
  }, [formData, validate])

  return (
    <div>
      <h2>表单处理最佳实践</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>姓名:</label>
          <input
            type="text"
            value={formData.name}
            onChange={handleChange('name')}
          />
          {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
        </div>
        <div>
          <label>邮箱:</label>
          <input
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
          />
          {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
        </div>
        <div>
          <label>年龄:</label>
          <input
            type="number"
            value={formData.age}
            onChange={handleChange('age')}
          />
          {errors.age && <span style={{ color: 'red' }}>{errors.age}</span>}
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={formData.agree}
              onChange={handleChange('agree')}
            />
            同意条款
          </label>
        </div>
        <button type="submit">提交</button>
      </form>
    </div>
  )
}

// ============================================
// 主组件
// ============================================
export default function ReactAdvancedExamples() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React 高级用法和最佳实践</h1>
      
      <MemoExample />
      <hr />
      
      <MemoAndCallbackExample />
      <hr />
      
      <LazyLoadingExample />
      <hr />
      
      <PortalExample />
      <hr />
      
      <CustomHooksExample />
      <hr />
      
      <PerformanceOptimizationExample />
      <hr />
      
      <FormBestPracticesExample />
    </div>
  )
}
