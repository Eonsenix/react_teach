/**
 * ============================================
 * React 完整学习指南 - 从 Vue3 到 React
 * ============================================
 * 
 * 这个文件涵盖了所有 React 的核心概念和用法
 * 适合从 Vue3 转过来的开发者快速学习
 */

import { useState, useEffect, useRef, useMemo, useCallback, useReducer, useContext, createContext, forwardRef, useImperativeHandle } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from './store/zustandStore'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './store/reduxStore'

// ============================================
// 1. 如何定义属性（State）
// ============================================
/**
 * Vue3: const count = ref(0)
 * React: const [count, setCount] = useState(0)
 * 
 * Vue3: const obj = reactive({a: 1})
 * React: const [obj, setObj] = useState({a: 1})
 * 
 * Vue3: const list = reactive([1, 2, 3])
 * React: const [list, setList] = useState([1, 2, 3])
 */
function StateExamples() {
  // 基础类型状态
  const [count, setCount] = useState(0) // 类似 Vue3 的 ref(0)
  
  // 对象状态
  const [obj, setObj] = useState({ a: 1, b: 2 }) // 类似 Vue3 的 reactive({a: 1, b: 2})
  
  // 数组状态
  const [list, setList] = useState([1, 2, 3]) // 类似 Vue3 的 reactive([1, 2, 3])
  
  // 函数式初始化（只在首次渲染时执行）
  const [expensiveValue, setExpensiveValue] = useState(() => {
    console.log('只在首次渲染时执行')
    return 100
  })

  return (
    <div>
      <h2>1. 状态定义示例</h2>
      <p>Count: {count}</p>
      <p>Obj: {JSON.stringify(obj)}</p>
      <p>List: {JSON.stringify(list)}</p>
    </div>
  )
}

// ============================================
// 2. 如何修改属性（多种方式）
// ============================================
function StateUpdateExamples() {
  const [count, setCount] = useState(0)
  const [obj, setObj] = useState({ a: 1, b: 2, nested: { c: 3 } })
  const [list, setList] = useState([1, 2, 3])

  // ========== 修改基础类型 ==========
  // 方式1: 直接设置新值
  const updateCount1 = () => setCount(5)
  
  // 方式2: 基于旧值更新（推荐，避免闭包问题）
  const updateCount2 = () => setCount(prev => prev + 1)
  
  // 方式3: 多次更新会合并（React 18+）
  const updateCount3 = () => {
    setCount(count + 1)
    setCount(count + 1) // 注意：这里 count 还是旧值，不会累加两次
    // 正确做法：
    setCount(prev => prev + 1)
    setCount(prev => prev + 1) // 这样会累加两次
  }

  // ========== 修改对象 ==========
  // 方式1: 展开运算符（推荐）
  const updateObj1 = () => {
    setObj({ ...obj, a: 10 }) // 只更新 a，保留其他属性
  }
  
  // 方式2: 函数式更新（推荐，避免闭包问题）
  const updateObj2 = () => {
    setObj(prev => ({ ...prev, a: prev.a + 1 }))
  }
  
  // 方式3: 更新嵌套对象
  const updateNestedObj = () => {
    setObj(prev => ({
      ...prev,
      nested: { ...prev.nested, c: 10 }
    }))
  }
  
  // 方式4: 使用 Immer（需要安装 immer 或 use-immer）
  // import { useImmer } from 'use-immer'
  // const [obj, updateObj] = useImmer({ a: 1 })
  // updateObj(draft => { draft.a = 10 }) // 可以直接修改

  // ========== 修改数组 ==========
  // 方式1: 展开运算符添加元素
  const addToList1 = () => {
    setList([...list, 4]) // 添加到最后
  }
  
  // 方式2: 展开运算符添加到开头
  const addToList2 = () => {
    setList([0, ...list]) // 添加到开头
  }
  
  // 方式3: 函数式更新
  const addToList3 = () => {
    setList(prev => [...prev, prev.length + 1])
  }
  
  // 方式4: 删除元素（过滤）
  const removeFromList = (index) => {
    setList(prev => prev.filter((_, i) => i !== index))
  }
  
  // 方式5: 更新数组中的元素
  const updateListItem = (index, newValue) => {
    setList(prev => prev.map((item, i) => i === index ? newValue : item))
  }
  
  // 方式6: 使用 splice 的等价操作
  const insertToList = (index, value) => {
    setList(prev => [
      ...prev.slice(0, index),
      value,
      ...prev.slice(index)
    ])
  }

  return (
    <div>
      <h2>2. 状态修改示例（多种方式）</h2>
      <div>
        <h3>修改基础类型</h3>
        <p>Count: {count}</p>
        <button onClick={updateCount1}>设置为5</button>
        <button onClick={updateCount2}>+1</button>
        <button onClick={updateCount3}>+2（函数式）</button>
      </div>
      <div>
        <h3>修改对象</h3>
        <p>Obj: {JSON.stringify(obj)}</p>
        <button onClick={updateObj1}>更新 a 为 10</button>
        <button onClick={updateObj2}>a + 1</button>
        <button onClick={updateNestedObj}>更新嵌套对象</button>
      </div>
      <div>
        <h3>修改数组</h3>
        <p>List: {JSON.stringify(list)}</p>
        <button onClick={addToList1}>添加到最后</button>
        <button onClick={addToList2}>添加到开头</button>
        <button onClick={() => removeFromList(0)}>删除第一个</button>
        <button onClick={() => updateListItem(0, 999)}>更新第一个为999</button>
      </div>
    </div>
  )
}

// ============================================
// 3. Computed 和 Watch 的 React 等价物
// ============================================
function ComputedAndWatchExamples() {
  const [firstName, setFirstName] = useState('张')
  const [lastName, setLastName] = useState('三')
  const [count, setCount] = useState(0)
  const [prevCount, setPrevCount] = useState(0)

  // ========== Computed 等价物：useMemo ==========
  /**
   * Vue3: 
   * const fullName = computed(() => firstName + lastName)
   * 
   * React: useMemo
   * 只有当依赖项改变时才重新计算
   */
  const fullName = useMemo(() => {
    console.log('计算 fullName')
    return firstName + lastName
  }, [firstName, lastName]) // 依赖项数组

  // 复杂计算示例
  const expensiveValue = useMemo(() => {
    console.log('执行昂贵计算')
    let sum = 0
    for (let i = 0; i < 1000000; i++) {
      sum += i
    }
    return sum + count
  }, [count]) // 只有 count 改变时才重新计算

  // ========== Watch 等价物：useEffect ==========
  /**
   * Vue3:
   * watch(count, (newVal, oldVal) => { ... })
   * 
   * React: useEffect
   */
  
  // 方式1: 监听单个值
  useEffect(() => {
    console.log('count 改变了:', count)
    // 可以在这里执行副作用操作
  }, [count]) // 依赖项：只有 count 改变时才执行

  // 方式2: 监听多个值
  useEffect(() => {
    console.log('firstName 或 lastName 改变了')
  }, [firstName, lastName])

  // 方式3: 获取旧值（需要手动保存）
  useEffect(() => {
    console.log('count 从', prevCount, '变为', count)
    setPrevCount(count) // 保存当前值作为下次的旧值
  }, [count])

  // 方式4: 立即执行 + 监听（类似 watch 的 immediate）
  useEffect(() => {
    console.log('组件挂载时立即执行，之后监听 count')
  }, []) // 空数组：只在挂载时执行一次

  // 方式5: 每次渲染都执行（不推荐，除非必要）
  useEffect(() => {
    console.log('每次渲染都执行')
  }) // 没有依赖项数组

  // 方式6: 清理函数（类似 watch 的 onCleanup）
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('定时器执行')
    }, 1000)
    
    // 返回清理函数（组件卸载或依赖项改变时执行）
    return () => {
      clearInterval(timer)
      console.log('清理定时器')
    }
  }, [count])

  // 方式7: 监听对象/数组的深层变化（需要手动处理）
  const [obj, setObj] = useState({ a: 1 })
  useEffect(() => {
    console.log('obj 改变了:', obj)
  }, [JSON.stringify(obj)]) // 注意：这种方式性能不好，建议使用 useMemo 或 useRef

  return (
    <div>
      <h2>3. Computed 和 Watch 示例</h2>
      <div>
        <h3>Computed (useMemo)</h3>
        <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="姓" />
        <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="名" />
        <p>全名（计算属性）: {fullName}</p>
        <p>昂贵计算值: {expensiveValue}</p>
      </div>
      <div>
        <h3>Watch (useEffect)</h3>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>增加 Count</button>
        <p>打开控制台查看 watch 效果</p>
      </div>
    </div>
  )
}

// ============================================
// 4. 状态管理（类似 Pinia）
// ============================================
/**
 * React 有多种状态管理方案：
 * 1. Context API（内置，适合中小型应用）
 * 2. Redux（最流行，适合大型应用）
 * 3. Zustand（轻量级，类似 Pinia）
 * 4. Jotai / Recoil（原子化状态管理）
 */

// ========== 方式1: Context API（类似 Vue 的 provide/inject）==========
const ThemeContext = createContext()

function ContextStoreExample() {
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState({ name: '张三', age: 25 })

  return (
    <ThemeContext.Provider value={{ theme, setTheme, user, setUser }}>
      <ContextConsumer />
    </ThemeContext.Provider>
  )
}

function ContextConsumer() {
  const { theme, setTheme, user, setUser } = useContext(ThemeContext)
  
  return (
    <div>
      <h3>Context API 示例</h3>
      <p>当前主题: {theme}</p>
      <p>用户: {user.name} - {user.age}岁</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        切换主题
      </button>
      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
        年龄+1
      </button>
    </div>
  )
}

// ========== 方式2: Zustand（最类似 Pinia，推荐）==========
function ZustandExample() {
  // 使用自定义 hook（在 zustandStore.js 中定义）
  const { count, increment, decrement, reset } = useStore()
  
  return (
    <div>
      <h3>Zustand 示例（类似 Pinia）</h3>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={reset}>重置</button>
    </div>
  )
}

// ========== 方式3: Redux ==========
function ReduxExample() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()
  
  return (
    <div>
      <h3>Redux 示例</h3>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
    </div>
  )
}

// ============================================
// 5. 路由跳转（带参数）
// ============================================
function RouterExamples() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // 方式1: 使用 navigate（类似 Vue 的 router.push）
  const navigateToHome = () => {
    navigate('/')
  }

  // 方式2: 带查询参数（URL 参数）
  const navigateWithQuery = () => {
    navigate('/user?name=张三&age=25&city=北京')
  }

  // 方式3: 带路径参数（需要在路由定义中使用 :id）
  const navigateWithParams = () => {
    navigate('/user/123') // 对应路由: /user/:id
  }

  // 方式4: 带 state（类似 Vue 的 router.push({ state: {...} })）
  const navigateWithState = () => {
    navigate('/user', {
      state: {
        name: '张三',
        age: 25,
        data: { complex: 'object' }
      }
    })
  }

  // 方式5: 替换当前历史记录（类似 router.replace）
  const navigateReplace = () => {
    navigate('/user', { replace: true })
  }

  // 方式6: 读取查询参数
  const name = searchParams.get('name')
  const age = searchParams.get('age')

  // 方式7: 读取 state（在目标组件中使用 useLocation）
  // import { useLocation } from 'react-router-dom'
  // const location = useLocation()
  // const state = location.state

  return (
    <div>
      <h2>5. 路由跳转示例</h2>
      <button onClick={navigateToHome}>跳转到首页</button>
      <button onClick={navigateWithQuery}>带查询参数跳转</button>
      <button onClick={navigateWithParams}>带路径参数跳转</button>
      <button onClick={navigateWithState}>带 state 跳转</button>
      <button onClick={navigateReplace}>替换跳转</button>
      <div>
        <p>当前查询参数:</p>
        <p>name: {name || '无'}</p>
        <p>age: {age || '无'}</p>
      </div>
    </div>
  )
}

// ============================================
// 6. React 生命周期
// ============================================
/**
 * React 生命周期（函数组件）：
 * 
 * 挂载阶段：
 * - 组件首次渲染
 * - useEffect(() => {}, []) - componentDidMount
 * 
 * 更新阶段：
 * - 每次渲染都会执行函数体
 * - useEffect(() => {}, [deps]) - componentDidUpdate
 * 
 * 卸载阶段：
 * - useEffect(() => { return () => {} }, []) - componentWillUnmount
 */
function LifecycleExamples() {
  const [count, setCount] = useState(0)
  const [mounted, setMounted] = useState(true)

  // ========== componentDidMount（挂载时执行一次）==========
  useEffect(() => {
    console.log('1. 组件挂载了（componentDidMount）')
    
    // 清理函数相当于 componentWillUnmount
    return () => {
      console.log('4. 组件卸载了（componentWillUnmount）')
    }
  }, []) // 空数组表示只在挂载时执行

  // ========== componentDidUpdate（更新时执行）==========
  useEffect(() => {
    if (count > 0) { // 避免首次渲染时执行
      console.log('2. 组件更新了（componentDidUpdate），count:', count)
    }
  }, [count]) // 依赖 count，count 改变时执行

  // ========== 每次渲染都执行（类似 componentDidMount + componentDidUpdate）==========
  useEffect(() => {
    console.log('3. 每次渲染都执行')
  }) // 没有依赖项数组

  // ========== 获取更新前的值（类似 componentDidUpdate 的 prevProps）==========
  const prevCountRef = useRef()
  useEffect(() => {
    if (prevCountRef.current !== undefined) {
      console.log('count 从', prevCountRef.current, '变为', count)
    }
    prevCountRef.current = count
  }, [count])

  return (
    <div>
      <h2>6. 生命周期示例</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加 Count</button>
      <button onClick={() => setMounted(!mounted)}>
        {mounted ? '卸载' : '挂载'} 子组件
      </button>
      {mounted && <LifecycleChild />}
      <p>打开控制台查看生命周期日志</p>
    </div>
  )
}

function LifecycleChild() {
  useEffect(() => {
    console.log('子组件挂载')
    return () => {
      console.log('子组件卸载')
    }
  }, [])

  return <div>子组件</div>
}

// ============================================
// 7. 动态 Class 和 Style
// ============================================
function DynamicClassAndStyleExamples() {
  const [isActive, setIsActive] = useState(false)
  const [myColor, setMyColor] = useState('red')
  const [tabId, setTabId] = useState(5)

  // Vue3: :class="[[4, 7, 8].includes(item.tabid) ? 'batch-top__tabname' : 'batch-top__tag']"
  // React: className={条件 ? 'class1' : 'class2'}

  // 方式1: 三元运算符
  const className1 = [4, 7, 8].includes(tabId) 
    ? 'batch-top__tabname' 
    : 'batch-top__tag'

  // 方式2: 模板字符串
  const className2 = `base-class ${isActive ? 'active' : ''}`

  // 方式3: 数组 join
  const className3 = [
    'base-class',
    isActive && 'active',
    tabId === 5 && 'highlight'
  ].filter(Boolean).join(' ')

  // 方式4: 使用库（如 classnames）
  // import classNames from 'classnames'
  // const className4 = classNames('base-class', {
  //   active: isActive,
  //   highlight: tabId === 5
  // })

  // Vue3: :style="{color: myColor}"
  // React: style={{color: myColor}}

  // 方式1: 对象形式
  const style1 = { color: myColor }

  // 方式2: 内联对象
  const style2 = { 
    color: myColor,
    fontSize: '16px',
    backgroundColor: isActive ? 'yellow' : 'white'
  }

  // 方式3: 动态计算
  const style3 = {
    color: myColor,
    transform: `scale(${isActive ? 1.2 : 1})`,
    transition: 'all 0.3s'
  }

  return (
    <div>
      <h2>7. 动态 Class 和 Style 示例</h2>
      <div>
        <h3>动态 Class</h3>
        <div className={className1}>方式1: 三元运算符</div>
        <div className={className2}>方式2: 模板字符串</div>
        <div className={className3}>方式3: 数组 join</div>
      </div>
      <div>
        <h3>动态 Style</h3>
        <div style={style1}>方式1: 对象形式</div>
        <div style={style2}>方式2: 内联对象</div>
        <div style={style3}>方式3: 动态计算</div>
      </div>
      <div>
        <button onClick={() => setIsActive(!isActive)}>切换 Active</button>
        <button onClick={() => setMyColor(myColor === 'red' ? 'blue' : 'red')}>
          切换颜色
        </button>
        <button onClick={() => setTabId(tabId === 5 ? 7 : 5)}>
          切换 TabId
        </button>
      </div>
    </div>
  )
}

// ============================================
// 8. 条件渲染（v-if 等价物）
// ============================================
function ConditionalRenderingExamples() {
  const [show, setShow] = useState(true)
  const [user, setUser] = useState(null)
  const [count, setCount] = useState(0)

  // Vue3: v-if="show"
  // React: {show && <div>...</div>}

  // 方式1: && 运算符（最常用）
  const render1 = show && <div>这是显示的内容</div>

  // 方式2: 三元运算符
  const render2 = show ? <div>显示</div> : <div>隐藏</div>

  // 方式3: 立即执行函数
  const render3 = (() => {
    if (show) {
      return <div>显示</div>
    }
    return null
  })()

  // 方式4: 提前返回（在组件中）
  if (!show) {
    return <div>组件被隐藏</div>
  }

  // 方式5: 多个条件
  const render5 = (() => {
    if (count < 0) return <div>负数</div>
    if (count === 0) return <div>零</div>
    if (count > 0 && count < 10) return <div>小于10</div>
    return <div>大于等于10</div>
  })()

  return (
    <div>
      <h2>8. 条件渲染示例（v-if 等价物）</h2>
      <div>
        <h3>方式1: && 运算符</h3>
        {render1}
      </div>
      <div>
        <h3>方式2: 三元运算符</h3>
        {render2}
      </div>
      <div>
        <h3>方式3: 立即执行函数</h3>
        {render3}
      </div>
      <div>
        <h3>方式5: 多个条件</h3>
        <p>Count: {count}</p>
        {render5}
      </div>
      <div>
        <h3>v-if vs v-show</h3>
        {/* Vue v-if: 条件为 false 时不渲染 DOM */}
        {show && <div>v-if 等价物（不渲染 DOM）</div>}
        
        {/* Vue v-show: 条件为 false 时渲染但隐藏 */}
        <div style={{ display: show ? 'block' : 'none' }}>
          v-show 等价物（渲染但隐藏）
        </div>
      </div>
      <button onClick={() => setShow(!show)}>切换显示</button>
      <button onClick={() => setCount(count + 1)}>Count +1</button>
    </div>
  )
}

// ============================================
// 9. 组件通信
// ============================================
/**
 * 父组件传参给子组件：Props
 * 子组件通知父组件：回调函数
 * 插槽：children 或 props
 * Ref：useRef + forwardRef + useImperativeHandle
 */

// ========== 父组件传参给子组件 ==========
function ParentComponent() {
  const [parentState, setParentState] = useState('父组件状态')
  const childRef = useRef(null)

  // 传递字符串
  const stringProp = '这是字符串'

  // 传递对象
  const objectProp = { name: '张三', age: 25 }

  // 传递方法
  const methodProp = () => {
    console.log('父组件的方法被调用了')
  }

  // 传递带参数的方法
  const methodWithParam = (param) => {
    console.log('接收到参数:', param)
    setParentState(param)
  }

  // 调用子组件方法
  const callChildMethod = () => {
    if (childRef.current) {
      childRef.current.childMethod()
      childRef.current.updateChildState('从父组件更新')
    }
  }

  return (
    <div>
      <h2>9. 组件通信示例</h2>
      <h3>父组件</h3>
      <p>父组件状态: {parentState}</p>
      
      {/* 传递各种类型的 props */}
      <ChildComponent
        stringProp={stringProp}
        objectProp={objectProp}
        methodProp={methodProp}
        methodWithParam={methodWithParam}
        parentState={parentState}
      >
        {/* 这是插槽内容（children） */}
        <div>这是插槽内容 1</div>
        <div>这是插槽内容 2</div>
      </ChildComponent>

      {/* 使用 ref 调用子组件方法 */}
      <ChildWithRef ref={childRef} />
      <button onClick={callChildMethod}>调用子组件方法</button>

      {/* 多个命名插槽（通过 props 传递） */}
      <ChildWithNamedSlots
        header={<div>头部内容</div>}
        footer={<div>底部内容</div>}
        default={<div>默认内容</div>}
      />
    </div>
  )
}

// ========== 子组件接收参数 ==========
function ChildComponent({ 
  stringProp,      // 字符串 prop
  objectProp,     // 对象 prop
  methodProp,     // 方法 prop
  methodWithParam, // 带参数的方法 prop
  parentState,     // 父组件状态
  children         // 插槽（children）
}) {
  const [childState, setChildState] = useState('子组件状态')

  // 调用父组件方法
  const notifyParent = () => {
    methodProp() // 调用父组件传递的方法
    methodWithParam('子组件传递的数据') // 调用父组件方法并传参
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h4>子组件</h4>
      <p>接收到的字符串: {stringProp}</p>
      <p>接收到的对象: {JSON.stringify(objectProp)}</p>
      <p>父组件状态: {parentState}</p>
      <p>子组件状态: {childState}</p>
      
      {/* 插槽内容（类似 Vue 的 <slot />） */}
      <div style={{ backgroundColor: '#f0f0f0', padding: '10px', margin: '10px 0' }}>
        <h5>插槽内容（children）:</h5>
        {children}
      </div>

      <button onClick={notifyParent}>通知父组件</button>
      <button onClick={() => setChildState('子组件状态已更新')}>
        更新子组件状态
      </button>
    </div>
  )
}

// ========== 使用 Ref 调用子组件方法 ==========
const ChildWithRef = forwardRef((props, ref) => {
  const [state, setState] = useState('初始状态')

  // 暴露给父组件的方法（类似 Vue 的 defineExpose）
  useImperativeHandle(ref, () => ({
    childMethod: () => {
      console.log('子组件方法被调用了')
      setState('方法被调用')
    },
    updateChildState: (newState) => {
      setState(newState)
    },
    getState: () => state
  }))

  return (
    <div style={{ border: '1px solid blue', padding: '10px', margin: '10px' }}>
      <h4>带 Ref 的子组件</h4>
      <p>状态: {state}</p>
    </div>
  )
})

// ========== 命名插槽（通过 props）==========
function ChildWithNamedSlots({ header, footer, default: defaultSlot }) {
  return (
    <div style={{ border: '1px solid green', padding: '10px', margin: '10px' }}>
      <h4>带命名插槽的子组件</h4>
      <div style={{ backgroundColor: '#e0e0e0', padding: '5px' }}>
        {header}
      </div>
      <div style={{ padding: '5px' }}>
        {defaultSlot}
      </div>
      <div style={{ backgroundColor: '#e0e0e0', padding: '5px' }}>
        {footer}
      </div>
    </div>
  )
}

// ============================================
// 10. 列表渲染（v-for 等价物）
// ============================================
function ListRenderingExamples() {
  const [list, setList] = useState([
    { id: 1, name: '张三', age: 25 },
    { id: 2, name: '李四', age: 30 },
    { id: 3, name: '王五', age: 28 }
  ])

  // Vue3: v-for="(item, index) in list" :key="item.id"
  // React: list.map((item, index) => <div key={item.id}>...</div>)

  // 方式1: 基础列表渲染
  const renderList1 = list.map((item, index) => (
    <div key={item.id}>
      {index + 1}. {item.name} - {item.age}岁
    </div>
  ))

  // 方式2: 带条件渲染
  const renderList2 = list
    .filter(item => item.age > 25) // 过滤
    .map(item => (
      <div key={item.id}>
        {item.name} - {item.age}岁
      </div>
    ))

  // 方式3: 复杂列表
  const renderList3 = list.map((item, index) => (
    <div 
      key={item.id}
      style={{
        padding: '10px',
        margin: '5px',
        backgroundColor: index % 2 === 0 ? '#f0f0f0' : '#fff',
        border: '1px solid #ccc'
      }}
    >
      <h4>{item.name}</h4>
      <p>年龄: {item.age}</p>
      <button onClick={() => {
        setList(list.filter(i => i.id !== item.id))
      }}>
        删除
      </button>
    </div>
  ))

  // 方式4: 嵌套列表
  const nestedList = [
    { category: '水果', items: ['苹果', '香蕉', '橙子'] },
    { category: '蔬菜', items: ['胡萝卜', '西红柿', '黄瓜'] }
  ]

  const renderNestedList = nestedList.map((category, catIndex) => (
    <div key={catIndex} style={{ marginBottom: '20px' }}>
      <h4>{category.category}</h4>
      <ul>
        {category.items.map((item, itemIndex) => (
          <li key={itemIndex}>{item}</li>
        ))}
      </ul>
    </div>
  ))

  return (
    <div>
      <h2>10. 列表渲染示例（v-for 等价物）</h2>
      <div>
        <h3>方式1: 基础列表</h3>
        {renderList1}
      </div>
      <div>
        <h3>方式2: 带过滤</h3>
        {renderList2}
      </div>
      <div>
        <h3>方式3: 复杂列表</h3>
        {renderList3}
      </div>
      <div>
        <h3>方式4: 嵌套列表</h3>
        {renderNestedList}
      </div>
    </div>
  )
}

// ============================================
// 11. 全局方法/属性
// ============================================
/**
 * React 中实现全局方法/属性的几种方式：
 * 1. 导出普通函数/对象（最简单）
 * 2. Context API
 * 3. 自定义 Hook
 * 4. 单例模式
 */

// 方式1: 导出普通函数/对象（类似 Vue 的全局属性）
export const globalUtils = {
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('zh-CN')
  },
  formatPrice: (price) => {
    return `¥${price.toFixed(2)}`
  },
  apiBaseUrl: 'https://api.example.com'
}

// 方式2: 自定义 Hook（推荐）
export function useGlobalUtils() {
  const formatDate = useCallback((date) => {
    return new Date(date).toLocaleDateString('zh-CN')
  }, [])

  const formatPrice = useCallback((price) => {
    return `¥${price.toFixed(2)}`
  }, [])

  return { formatDate, formatPrice }
}

// 方式3: Context（适合需要在组件间共享的状态）
const GlobalContext = createContext()

export function GlobalProvider({ children }) {
  const [globalState, setGlobalState] = useState({
    theme: 'light',
    language: 'zh-CN'
  })

  const updateGlobalState = useCallback((updates) => {
    setGlobalState(prev => ({ ...prev, ...updates }))
  }, [])

  return (
    <GlobalContext.Provider value={{ globalState, updateGlobalState }}>
      {children}
    </GlobalContext.Provider>
  )
}

export function useGlobalContext() {
  return useContext(GlobalContext)
}

function GlobalUtilsExample() {
  // 使用方式1
  const date = globalUtils.formatDate(new Date())
  const price = globalUtils.formatPrice(99.99)

  // 使用方式2
  const { formatDate, formatPrice } = useGlobalUtils()
  const date2 = formatDate(new Date())
  const price2 = formatPrice(88.88)

  // 使用方式3
  const { globalState, updateGlobalState } = useGlobalContext()

  return (
    <div>
      <h2>11. 全局方法/属性示例</h2>
      <div>
        <h3>方式1: 导出对象</h3>
        <p>日期: {date}</p>
        <p>价格: {price}</p>
        <p>API地址: {globalUtils.apiBaseUrl}</p>
      </div>
      <div>
        <h3>方式2: 自定义 Hook</h3>
        <p>日期: {date2}</p>
        <p>价格: {price2}</p>
      </div>
      <div>
        <h3>方式3: Context</h3>
        <p>主题: {globalState?.theme}</p>
        <p>语言: {globalState?.language}</p>
        <button onClick={() => updateGlobalState?.({ theme: 'dark' })}>
          切换主题
        </button>
      </div>
    </div>
  )
}

// ============================================
// 12. 其他 React 用法
// ============================================
function OtherReactFeaturesExamples() {
  const [count, setCount] = useState(0)
  const inputRef = useRef(null)
  const prevCountRef = useRef()

  // ========== useRef（获取 DOM 引用或保存可变值）==========
  const focusInput = () => {
    inputRef.current?.focus()
  }

  // ========== useCallback（缓存函数，避免子组件不必要的重渲染）==========
  const memoizedCallback = useCallback(() => {
    console.log('Count:', count)
  }, [count]) // 只有 count 改变时才重新创建函数

  // ========== useReducer（复杂状态管理，类似 Vuex）==========
  const initialState = { count: 0, step: 1 }
  
  function reducer(state, action) {
    switch (action.type) {
      case 'increment':
        return { ...state, count: state.count + state.step }
      case 'decrement':
        return { ...state, count: state.count - state.step }
      case 'setStep':
        return { ...state, step: action.payload }
      default:
        return state
    }
  }
  
  const [state, dispatch] = useReducer(reducer, initialState)

  // ========== 自定义 Hook（复用逻辑）==========
  function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue)
    
    const increment = useCallback(() => setCount(prev => prev + 1), [])
    const decrement = useCallback(() => setCount(prev => prev - 1), [])
    const reset = useCallback(() => setCount(initialValue), [initialValue])
    
    return { count, increment, decrement, reset }
  }

  const counter = useCounter(10)

  // ========== 错误边界（需要类组件，这里只是说明）==========
  // class ErrorBoundary extends React.Component {
  //   constructor(props) {
  //     super(props)
  //     this.state = { hasError: false }
  //   }
  //   static getDerivedStateFromError(error) {
  //     return { hasError: true }
  //   }
  //   componentDidCatch(error, errorInfo) {
  //     console.log(error, errorInfo)
  //   }
  //   render() {
  //     if (this.state.hasError) {
  //       return <h1>出错了</h1>
  //     }
  //     return this.props.children
  //   }
  // }

  // ========== 懒加载（代码分割）==========
  // const LazyComponent = React.lazy(() => import('./LazyComponent'))
  // <Suspense fallback={<div>加载中...</div>}>
  //   <LazyComponent />
  // </Suspense>

  // ========== Portal（渲染到 DOM 其他位置）==========
  // import { createPortal } from 'react-dom'
  // return createPortal(<div>内容</div>, document.body)

  // ========== Fragment（不渲染额外 DOM）==========
  // <>...</> 或 <React.Fragment>...</React.Fragment>

  // ========== 受控组件 vs 非受控组件 ==========
  const [inputValue, setInputValue] = useState('')
  
  // 受控组件（值由 state 控制）
  const controlledInput = (
    <input
      value={inputValue}
      onChange={e => setInputValue(e.target.value)}
    />
  )

  // 非受控组件（使用 ref）
  const uncontrolledInput = <input ref={inputRef} defaultValue="初始值" />

  return (
    <div>
      <h2>12. 其他 React 用法</h2>
      
      <div>
        <h3>useRef（DOM 引用）</h3>
        <input ref={inputRef} placeholder="点击按钮聚焦" />
        <button onClick={focusInput}>聚焦输入框</button>
      </div>

      <div>
        <h3>useCallback（缓存函数）</h3>
        <button onClick={memoizedCallback}>调用缓存函数</button>
      </div>

      <div>
        <h3>useReducer（复杂状态管理）</h3>
        <p>Count: {state.count}, Step: {state.step}</p>
        <button onClick={() => dispatch({ type: 'increment' })}>+{state.step}</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-{state.step}</button>
        <button onClick={() => dispatch({ type: 'setStep', payload: 2 })}>
          设置 Step 为 2
        </button>
      </div>

      <div>
        <h3>自定义 Hook</h3>
        <p>Counter: {counter.count}</p>
        <button onClick={counter.increment}>+1</button>
        <button onClick={counter.decrement}>-1</button>
        <button onClick={counter.reset}>重置</button>
      </div>

      <div>
        <h3>受控组件 vs 非受控组件</h3>
        <div>
          <label>受控组件: </label>
          {controlledInput}
          <p>值: {inputValue}</p>
        </div>
        <div>
          <label>非受控组件: </label>
          {uncontrolledInput}
        </div>
      </div>

      <div>
        <h3>Fragment（不渲染额外 DOM）</h3>
        <>
          <div>Fragment 内容 1</div>
          <div>Fragment 内容 2</div>
        </>
      </div>
    </div>
  )
}

// ============================================
// 主组件（整合所有示例）
// ============================================
export default function ReactCompleteGuide() {
  return (
    <GlobalProvider>
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React 完整学习指南 - 从 Vue3 到 React</h1>
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#e7f3ff', borderRadius: '8px' }}>
        <p style={{ margin: 0 }}>
          <strong>💡 提示：</strong>
          这是基础指南，查看 <a href="/advanced" style={{ color: '#007bff' }}>高级用法和最佳实践</a>
        </p>
      </div>
      
      <StateExamples />
        <hr />
        
        <StateUpdateExamples />
        <hr />
        
        <ComputedAndWatchExamples />
        <hr />
        
        <div>
          <h2>4. 状态管理示例</h2>
          <ContextStoreExample />
          <ZustandExample />
          <ReduxExample />
        </div>
        <hr />
        
        <RouterExamples />
        <hr />
        
        <LifecycleExamples />
        <hr />
        
        <DynamicClassAndStyleExamples />
        <hr />
        
        <ConditionalRenderingExamples />
        <hr />
        
        <ParentComponent />
        <hr />
        
        <ListRenderingExamples />
        <hr />
        
        <GlobalUtilsExample />
        <hr />
        
        <OtherReactFeaturesExamples />
      </div>
    </GlobalProvider>
  )
}
