/**
 * ============================================
 * React 更多实用示例
 * ============================================
 * 
 * 包含事件处理、异步操作、动画等更多实用场景
 */

import { useState, useEffect, useRef, useCallback } from 'react'

// ============================================
// 1. 事件处理的各种方式
// ============================================
function EventHandlingExample() {
  const [count, setCount] = useState(0)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [inputValue, setInputValue] = useState('')

  // 方式1: 内联箭头函数
  const handleClick1 = () => {
    setCount(count + 1)
  }

  // 方式2: 使用 useCallback 缓存函数
  const handleClick2 = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  // 方式3: 带参数的事件处理
  const handleClick3 = (increment) => {
    setCount(prev => prev + increment)
  }

  // 方式4: 合成事件（SyntheticEvent）
  const handleFormSubmit = (e) => {
    e.preventDefault() // 阻止默认行为
    e.stopPropagation() // 阻止事件冒泡
    console.log('表单提交:', inputValue)
  }

  // 方式5: 鼠标事件
  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY })
  }

  // 方式6: 键盘事件
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      console.log('按下了 Enter 键')
    }
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault()
      console.log('Ctrl+S 被阻止')
    }
  }

  // 方式7: 事件委托
  const handleListClick = (e) => {
    if (e.target.tagName === 'LI') {
      console.log('点击了列表项:', e.target.textContent)
    }
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>1. 事件处理的各种方式</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <h3>点击事件</h3>
        <p>Count: {count}</p>
        <button onClick={handleClick1}>方式1: 内联函数</button>
        <button onClick={handleClick2}>方式2: useCallback</button>
        <button onClick={() => handleClick3(5)}>方式3: 带参数 (+5)</button>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <h3>表单事件</h3>
        <form onSubmit={handleFormSubmit}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入并按 Enter 或 Ctrl+S"
            style={{ padding: '5px', marginRight: '10px' }}
          />
          <button type="submit">提交</button>
        </form>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <h3>鼠标事件</h3>
        <div
          onMouseMove={handleMouseMove}
          style={{
            padding: '20px',
            border: '1px solid #ccc',
            backgroundColor: '#f0f0f0',
            cursor: 'crosshair'
          }}
        >
          移动鼠标查看坐标: ({position.x}, {position.y})
        </div>
      </div>

      <div>
        <h3>事件委托</h3>
        <ul onClick={handleListClick} style={{ cursor: 'pointer' }}>
          <li>列表项 1</li>
          <li>列表项 2</li>
          <li>列表项 3</li>
        </ul>
      </div>
    </div>
  )
}

// ============================================
// 2. 异步数据获取（多种方式）
// ============================================
function AsyncDataFetchExample() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // 方式1: 使用 async/await
  const fetchData1 = async () => {
    setLoading(true)
    setError(null)
    try {
      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      const response = { message: '数据获取成功', timestamp: new Date().toLocaleTimeString() }
      setData(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 方式2: 使用 Promise.then
  const fetchData2 = () => {
    setLoading(true)
    setError(null)
    fetch('/api/data') // 实际项目中替换为真实 API
      .then(response => response.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  // 方式3: 使用 useEffect 自动获取
  useEffect(() => {
    let cancelled = false
    
    const fetchData = async () => {
      setLoading(true)
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        if (!cancelled) {
          setData({ message: '自动获取的数据', timestamp: new Date().toLocaleTimeString() })
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    // 清理函数：组件卸载时取消请求
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>2. 异步数据获取示例</h2>
      <div style={{ marginBottom: '15px' }}>
        <button onClick={fetchData1} disabled={loading}>
          {loading ? '加载中...' : '方式1: async/await 获取'}
        </button>
        <button onClick={fetchData2} disabled={loading} style={{ marginLeft: '10px' }}>
          方式2: Promise.then 获取
        </button>
      </div>
      {loading && <p>加载中...</p>}
      {error && <p style={{ color: 'red' }}>错误: {error}</p>}
      {data && (
        <div style={{ padding: '10px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
          <p>{data.message}</p>
          <p>时间: {data.timestamp}</p>
        </div>
      )}
      <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        提示: 方式3 在组件挂载时自动执行
      </p>
    </div>
  )
}

// ============================================
// 3. 防抖和节流
// ============================================
function DebounceThrottleExample() {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedValue, setDebouncedValue] = useState('')
  const [throttledValue, setThrottledValue] = useState('')
  const debounceTimerRef = useRef(null)
  const lastThrottleTimeRef = useRef(0)

  // 防抖实现
  const handleDebounceChange = (value) => {
    setSearchTerm(value)
    
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }
    
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedValue(value)
    }, 500)
  }

  // 节流实现
  const handleThrottleChange = (value) => {
    setSearchTerm(value)
    
    const now = Date.now()
    if (now - lastThrottleTimeRef.current >= 500) {
      setThrottledValue(value)
      lastThrottleTimeRef.current = now
    }
  }

  // 清理
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>3. 防抖和节流示例</h2>
      <div style={{ marginBottom: '15px' }}>
        <h3>防抖（Debounce）</h3>
        <p>输入后 500ms 才更新（适合搜索框）</p>
        <input
          type="text"
          placeholder="输入内容..."
          onChange={(e) => handleDebounceChange(e.target.value)}
          style={{ padding: '8px', width: '300px' }}
        />
        <p>输入值: {searchTerm}</p>
        <p>防抖值: {debouncedValue}</p>
      </div>
      <div>
        <h3>节流（Throttle）</h3>
        <p>每 500ms 最多更新一次（适合滚动事件）</p>
        <input
          type="text"
          placeholder="输入内容..."
          onChange={(e) => handleThrottleChange(e.target.value)}
          style={{ padding: '8px', width: '300px' }}
        />
        <p>输入值: {searchTerm}</p>
        <p>节流值: {throttledValue}</p>
      </div>
    </div>
  )
}

// ============================================
// 4. 动画效果
// ============================================
function AnimationExample() {
  const [isVisible, setIsVisible] = useState(false)
  const [slidePosition, setSlidePosition] = useState(0)
  const [rotateAngle, setRotateAngle] = useState(0)

  // CSS 动画
  const fadeInStyle = {
    opacity: isVisible ? 1 : 0,
    transition: 'opacity 0.5s ease-in-out'
  }

  // 滑动动画
  const slideStyle = {
    transform: `translateX(${slidePosition}px)`,
    transition: 'transform 0.3s ease'
  }

  // 旋转动画
  const rotateStyle = {
    transform: `rotate(${rotateAngle}deg)`,
    transition: 'transform 0.5s ease',
    display: 'inline-block'
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>4. 动画效果示例</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>淡入淡出</h3>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? '隐藏' : '显示'}
        </button>
        <div style={{ ...fadeInStyle, padding: '20px', backgroundColor: '#e7f3ff', marginTop: '10px' }}>
          这是淡入淡出的内容
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>滑动动画</h3>
        <button onClick={() => setSlidePosition(prev => prev + 50)}>向右滑动</button>
        <button onClick={() => setSlidePosition(prev => prev - 50)} style={{ marginLeft: '10px' }}>
          向左滑动
        </button>
        <div
          style={{
            ...slideStyle,
            width: '100px',
            height: '100px',
            backgroundColor: '#007bff',
            marginTop: '10px'
          }}
        />
      </div>

      <div>
        <h3>旋转动画</h3>
        <button onClick={() => setRotateAngle(prev => prev + 90)}>旋转 90°</button>
        <div style={{ ...rotateStyle, fontSize: '48px', marginTop: '10px' }}>🌀</div>
      </div>
    </div>
  )
}

// ============================================
// 5. 本地存储（localStorage/sessionStorage）
// ============================================
function StorageExample() {
  const [localValue, setLocalValue] = useState('')
  const [sessionValue, setSessionValue] = useState('')

  // 从 localStorage 读取
  useEffect(() => {
    const saved = localStorage.getItem('myLocalData')
    if (saved) {
      setLocalValue(saved)
    }
  }, [])

  // 从 sessionStorage 读取
  useEffect(() => {
    const saved = sessionStorage.getItem('mySessionData')
    if (saved) {
      setSessionValue(saved)
    }
  }, [])

  const saveToLocal = () => {
    localStorage.setItem('myLocalData', localValue)
    alert('已保存到 localStorage')
  }

  const saveToSession = () => {
    sessionStorage.setItem('mySessionData', sessionValue)
    alert('已保存到 sessionStorage')
  }

  const clearLocal = () => {
    localStorage.removeItem('myLocalData')
    setLocalValue('')
  }

  const clearSession = () => {
    sessionStorage.removeItem('mySessionData')
    setSessionValue('')
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>5. 本地存储示例</h2>
      <div style={{ marginBottom: '20px' }}>
        <h3>localStorage（持久化存储）</h3>
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="输入内容保存到 localStorage"
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button onClick={saveToLocal}>保存</button>
        <button onClick={clearLocal} style={{ marginLeft: '10px' }}>清除</button>
        <p>值: {localValue || '(空)'}</p>
      </div>
      <div>
        <h3>sessionStorage（会话存储）</h3>
        <input
          type="text"
          value={sessionValue}
          onChange={(e) => setSessionValue(e.target.value)}
          placeholder="输入内容保存到 sessionStorage"
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button onClick={saveToSession}>保存</button>
        <button onClick={clearSession} style={{ marginLeft: '10px' }}>清除</button>
        <p>值: {sessionValue || '(空)'}</p>
        <p style={{ fontSize: '12px', color: '#666' }}>
          提示: sessionStorage 在关闭标签页后会被清除
        </p>
      </div>
    </div>
  )
}

// ============================================
// 6. 复制到剪贴板
// ============================================
function ClipboardExample() {
  const [text, setText] = useState('要复制的文本')
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      alert('复制失败: ' + err.message)
    }
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>6. 复制到剪贴板示例</h2>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button onClick={copyToClipboard}>
          {copied ? '✓ 已复制' : '复制'}
        </button>
      </div>
    </div>
  )
}

// ============================================
// 7. 获取用户位置
// ============================================
function GeolocationExample() {
  const [location, setLocation] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('浏览器不支持地理位置 API')
      return
    }

    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        })
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>7. 获取用户位置示例</h2>
      <button onClick={getLocation} disabled={loading}>
        {loading ? '获取中...' : '获取位置'}
      </button>
      {error && <p style={{ color: 'red' }}>错误: {error}</p>}
      {location && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
          <p>纬度: {location.latitude.toFixed(6)}</p>
          <p>经度: {location.longitude.toFixed(6)}</p>
          <p>精度: {location.accuracy.toFixed(2)} 米</p>
          <a
            href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            在 Google Maps 中查看
          </a>
        </div>
      )}
    </div>
  )
}

// ============================================
// 8. 倒计时器
// ============================================
function CountdownExample() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  const start = (duration) => {
    setSeconds(duration)
    setIsRunning(true)
  }

  const stop = () => {
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setSeconds(0)
  }

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>8. 倒计时器示例</h2>
      <div style={{ fontSize: '48px', textAlign: 'center', margin: '20px 0' }}>
        {formatTime(seconds)}
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => start(60)}>60秒</button>
        <button onClick={() => start(120)}>2分钟</button>
        <button onClick={() => start(300)}>5分钟</button>
        <button onClick={stop} disabled={!isRunning}>暂停</button>
        <button onClick={reset}>重置</button>
      </div>
    </div>
  )
}

// ============================================
// 9. 图片懒加载
// ============================================
function ImageLazyLoadExample() {
  const [images] = useState([
    'https://picsum.photos/400/300?random=1',
    'https://picsum.photos/400/300?random=2',
    'https://picsum.photos/400/300?random=3',
    'https://picsum.photos/400/300?random=4',
    'https://picsum.photos/400/300?random=5'
  ])
  const [loadedImages, setLoadedImages] = useState(new Set())

  const imageRefs = useRef([])

  useEffect(() => {
    const observers = imageRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setLoadedImages(prev => new Set([...prev, index]))
              observer.unobserve(ref)
            }
          })
        },
        { rootMargin: '50px' }
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach(observer => observer?.disconnect())
    }
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>9. 图片懒加载示例</h2>
      <p>滚动页面，图片进入视口时才会加载</p>
      <div style={{ height: '500px', overflow: 'auto' }}>
        {images.map((src, index) => (
          <div key={index} style={{ marginBottom: '50px', minHeight: '300px' }}>
            {loadedImages.has(index) ? (
              <img
                src={src}
                alt={`Lazy loaded ${index + 1}`}
                style={{ width: '100%', maxWidth: '400px' }}
              />
            ) : (
              <div
                ref={el => imageRefs.current[index] = el}
                style={{
                  width: '400px',
                  height: '300px',
                  backgroundColor: '#f0f0f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                加载中...
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 主组件
// ============================================
export default function ReactMoreExamples() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React 更多实用示例</h1>
      <p style={{ marginBottom: '30px', color: '#666' }}>
        包含事件处理、异步操作、动画、浏览器 API 等更多实用场景
      </p>

      <EventHandlingExample />
      <AsyncDataFetchExample />
      <DebounceThrottleExample />
      <AnimationExample />
      <StorageExample />
      <ClipboardExample />
      <GeolocationExample />
      <CountdownExample />
      <ImageLazyLoadExample />
    </div>
  )
}
