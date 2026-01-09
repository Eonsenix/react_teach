/**
 * ============================================
 * React 额外实用示例
 * ============================================
 * 
 * 包含更多实际开发中常用的功能和组件
 */

import { useState, useEffect, useRef, useCallback } from 'react'

// ============================================
// 1. Toast 通知消息
// ============================================
function ToastExample() {
  const [toasts, setToasts] = useState([])

  const showToast = (message, type = 'info') => {
    const id = Date.now()
    const newToast = { id, message, type }
    setToasts(prev => [...prev, newToast])

    // 3秒后自动移除
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 3000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const getToastStyle = (type) => {
    const styles = {
      success: { backgroundColor: '#d4edda', color: '#155724', borderColor: '#c3e6cb' },
      error: { backgroundColor: '#f8d7da', color: '#721c24', borderColor: '#f5c6cb' },
      warning: { backgroundColor: '#fff3cd', color: '#856404', borderColor: '#ffeaa7' },
      info: { backgroundColor: '#d1ecf1', color: '#0c5460', borderColor: '#bee5eb' }
    }
    return styles[type] || styles.info
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>1. Toast 通知消息示例</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={() => showToast('操作成功！', 'success')}>成功消息</button>
        <button onClick={() => showToast('发生错误！', 'error')}>错误消息</button>
        <button onClick={() => showToast('请注意！', 'warning')}>警告消息</button>
        <button onClick={() => showToast('这是一条信息', 'info')}>信息消息</button>
      </div>

      {/* Toast 容器 */}
      <div
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 10000,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              ...getToastStyle(toast.type),
              padding: '15px 20px',
              borderRadius: '4px',
              border: '1px solid',
              minWidth: '250px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              animation: 'slideIn 0.3s ease'
            }}
          >
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '18px',
                cursor: 'pointer',
                marginLeft: '10px',
                color: 'inherit'
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}

// ============================================
// 2. 进度条
// ============================================
function ProgressBarExample() {
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const startProgress = () => {
    setIsLoading(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsLoading(false)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>2. 进度条示例</h2>
      <div>
        <button onClick={startProgress} disabled={isLoading}>
          {isLoading ? '加载中...' : '开始加载'}
        </button>
        <div
          style={{
            width: '100%',
            height: '30px',
            backgroundColor: '#e0e0e0',
            borderRadius: '15px',
            marginTop: '15px',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#007bff',
              transition: 'width 0.1s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: '10px',
              color: 'white',
              fontWeight: 'bold'
            }}
          >
            {progress > 10 && `${Math.round(progress)}%`}
          </div>
        </div>
        <p style={{ marginTop: '10px' }}>进度: {Math.round(progress)}%</p>
      </div>
    </div>
  )
}

// ============================================
// 3. 图片轮播（Carousel）
// ============================================
function CarouselExample() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const images = [
    'https://picsum.photos/800/400?random=1',
    'https://picsum.photos/800/400?random=2',
    'https://picsum.photos/800/400?random=3',
    'https://picsum.photos/800/400?random=4'
  ]

  const next = () => {
    setCurrentIndex(prev => (prev + 1) % images.length)
  }

  const prev = () => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  // 自动播放
  useEffect(() => {
    const interval = setInterval(next, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>3. 图片轮播示例</h2>
      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px' }}>
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            style={{ width: '100%', display: 'block' }}
          />
          <button
            onClick={prev}
            style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '10px 15px',
              backgroundColor: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            ‹
          </button>
          <button
            onClick={next}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '10px 15px',
              backgroundColor: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            ›
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px' }}>
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: currentIndex === index ? '#007bff' : '#ccc',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================
// 4. 多步骤表单（Wizard）
// ============================================
function WizardFormExample() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    step1: { name: '', email: '' },
    step2: { address: '', city: '' },
    step3: { agree: false }
  })

  const totalSteps = 3

  const updateFormData = (step, field, value) => {
    setFormData(prev => ({
      ...prev,
      [step]: { ...prev[step], [field]: value }
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = () => {
    console.log('提交表单:', formData)
    alert('表单提交成功！')
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>4. 多步骤表单（Wizard）示例</h2>
      
      {/* 步骤指示器 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        {[1, 2, 3].map(step => (
          <div key={step} style={{ flex: 1, textAlign: 'center' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: step <= currentStep ? '#007bff' : '#ccc',
                color: 'white',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                marginBottom: '10px'
              }}
            >
              {step}
            </div>
            <div style={{ fontSize: '14px' }}>
              {step === 1 && '基本信息'}
              {step === 2 && '地址信息'}
              {step === 3 && '确认'}
            </div>
          </div>
        ))}
      </div>

      {/* 表单内容 */}
      <div style={{ minHeight: '200px', marginBottom: '20px' }}>
        {currentStep === 1 && (
          <div>
            <h3>步骤 1: 基本信息</h3>
            <div style={{ marginBottom: '15px' }}>
              <label>姓名: </label>
              <input
                type="text"
                value={formData.step1.name}
                onChange={(e) => updateFormData('step1', 'name', e.target.value)}
                style={{ padding: '8px', width: '300px' }}
              />
            </div>
            <div>
              <label>邮箱: </label>
              <input
                type="email"
                value={formData.step1.email}
                onChange={(e) => updateFormData('step1', 'email', e.target.value)}
                style={{ padding: '8px', width: '300px' }}
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h3>步骤 2: 地址信息</h3>
            <div style={{ marginBottom: '15px' }}>
              <label>地址: </label>
              <input
                type="text"
                value={formData.step2.address}
                onChange={(e) => updateFormData('step2', 'address', e.target.value)}
                style={{ padding: '8px', width: '300px' }}
              />
            </div>
            <div>
              <label>城市: </label>
              <input
                type="text"
                value={formData.step2.city}
                onChange={(e) => updateFormData('step2', 'city', e.target.value)}
                style={{ padding: '8px', width: '300px' }}
              />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h3>步骤 3: 确认信息</h3>
            <div style={{ padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
              <p><strong>姓名:</strong> {formData.step1.name}</p>
              <p><strong>邮箱:</strong> {formData.step1.email}</p>
              <p><strong>地址:</strong> {formData.step2.address}</p>
              <p><strong>城市:</strong> {formData.step2.city}</p>
            </div>
            <div style={{ marginTop: '15px' }}>
              <label>
                <input
                  type="checkbox"
                  checked={formData.step3.agree}
                  onChange={(e) => updateFormData('step3', 'agree', e.target.checked)}
                />
                我同意条款和条件
              </label>
            </div>
          </div>
        )}
      </div>

      {/* 导航按钮 */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={prevStep} disabled={currentStep === 1}>
          上一步
        </button>
        {currentStep < totalSteps ? (
          <button onClick={nextStep}>下一步</button>
        ) : (
          <button onClick={handleSubmit} disabled={!formData.step3.agree}>
            提交
          </button>
        )}
      </div>
    </div>
  )
}

// ============================================
// 5. 实时搜索建议（自动完成）
// ============================================
function AutocompleteExample() {
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)

  const allItems = [
    '苹果', '香蕉', '橙子', '葡萄', '草莓',
    '胡萝卜', '西红柿', '黄瓜', '土豆', '洋葱',
    '牛肉', '鸡肉', '鱼肉', '猪肉', '羊肉'
  ]

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = allItems.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(true)
      setSelectedIndex(-1)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [searchTerm])

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev + 1) % suggestions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev - 1 + suggestions.length) % suggestions.length)
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      setSearchTerm(suggestions[selectedIndex])
      setShowSuggestions(false)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const selectSuggestion = (item) => {
    setSearchTerm(item)
    setShowSuggestions(false)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>5. 实时搜索建议（自动完成）示例</h2>
      <div style={{ position: 'relative', maxWidth: '400px' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => searchTerm && setShowSuggestions(true)}
          placeholder="输入搜索关键词..."
          style={{ padding: '10px', width: '100%', fontSize: '16px' }}
        />
        {showSuggestions && suggestions.length > 0 && (
          <ul
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginTop: '5px',
              maxHeight: '200px',
              overflow: 'auto',
              listStyle: 'none',
              padding: 0,
              zIndex: 1000,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            {suggestions.map((item, index) => (
              <li
                key={index}
                onClick={() => selectSuggestion(item)}
                onMouseEnter={() => setSelectedIndex(index)}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor: selectedIndex === index ? '#e7f3ff' : 'transparent'
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
        {showSuggestions && suggestions.length === 0 && searchTerm && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginTop: '5px',
              padding: '10px',
              zIndex: 1000
            }}
          >
            没有找到匹配项
          </div>
        )}
      </div>
      <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
        提示: 使用上下箭头键导航，Enter 键选择，Esc 键关闭
      </p>
    </div>
  )
}

// ============================================
// 6. 颜色选择器
// ============================================
function ColorPickerExample() {
  const [color, setColor] = useState('#007bff')
  const [showPicker, setShowPicker] = useState(false)

  const presetColors = [
    '#007bff', '#28a745', '#ffc107', '#dc3545',
    '#17a2b8', '#6f42c1', '#e83e8c', '#fd7e14',
    '#20c997', '#6c757d', '#000000', '#ffffff'
  ]

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>6. 颜色选择器示例</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <label>选择颜色: </label>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div
              onClick={() => setShowPicker(!showPicker)}
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: color,
                border: '2px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'inline-block'
              }}
            />
            {showPicker && (
              <div
                style={{
                  position: 'absolute',
                  top: '60px',
                  left: 0,
                  backgroundColor: 'white',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  padding: '15px',
                  zIndex: 1000,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              >
                <div style={{ marginBottom: '10px' }}>
                  <label>预设颜色: </label>
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '5px' }}>
                    {presetColors.map((presetColor, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          setColor(presetColor)
                          setShowPicker(false)
                        }}
                        style={{
                          width: '30px',
                          height: '30px',
                          backgroundColor: presetColor,
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label>自定义颜色: </label>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    style={{ width: '100%', height: '40px', cursor: 'pointer' }}
                  />
                </div>
                <div style={{ marginTop: '10px' }}>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder="#000000"
                    style={{ padding: '5px', width: '100%' }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        <div>
          <p>当前颜色: <code>{color}</code></p>
          <div
            style={{
              width: '200px',
              height: '100px',
              backgroundColor: color,
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          />
        </div>
      </div>
      {/* 点击外部关闭 */}
      {showPicker && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={() => setShowPicker(false)}
        />
      )}
    </div>
  )
}

// ============================================
// 7. 侧边栏/抽屉菜单
// ============================================
function SidebarExample() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: 1, label: '首页', icon: '🏠' },
    { id: 2, label: '关于', icon: 'ℹ️' },
    { id: 3, label: '服务', icon: '⚙️' },
    { id: 4, label: '联系', icon: '📧' }
  ]

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>7. 侧边栏/抽屉菜单示例</h2>
      <button onClick={() => setIsOpen(true)}>打开侧边栏</button>

      {/* 遮罩层 */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000
          }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 侧边栏 */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: isOpen ? 0 : '-300px',
          width: '300px',
          height: '100%',
          backgroundColor: 'white',
          boxShadow: '2px 0 8px rgba(0,0,0,0.15)',
          transition: 'left 0.3s ease',
          zIndex: 1001,
          padding: '20px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h3>菜单</h3>
          <button onClick={() => setIsOpen(false)} style={{ fontSize: '24px', border: 'none', background: 'none', cursor: 'pointer' }}>
            ×
          </button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menuItems.map(item => (
            <li
              key={item.id}
              style={{
                padding: '15px',
                cursor: 'pointer',
                borderBottom: '1px solid #eee',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onClick={() => {
                alert(`点击了: ${item.label}`)
                setIsOpen(false)
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ============================================
// 8. 主题切换（深色/浅色模式）
// ============================================
function ThemeToggleExample() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.body.style.backgroundColor = theme === 'dark' ? '#1a1a1a' : '#ffffff'
    document.body.style.color = theme === 'dark' ? '#ffffff' : '#000000'
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <div
      style={{
        padding: '20px',
        border: `1px solid ${theme === 'dark' ? '#444' : '#ccc'}`,
        margin: '20px 0',
        borderRadius: '8px',
        backgroundColor: theme === 'dark' ? '#2a2a2a' : 'white'
      }}
    >
      <h2>8. 主题切换示例</h2>
      <div>
        <button onClick={toggleTheme} style={{ padding: '10px 20px', marginBottom: '20px' }}>
          切换到 {theme === 'light' ? '深色' : '浅色'} 模式
        </button>
        <div
          style={{
            padding: '20px',
            backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0',
            borderRadius: '4px'
          }}
        >
          <p>当前主题: {theme === 'light' ? '浅色' : '深色'}</p>
          <p>这是一个示例内容区域，会根据主题改变颜色。</p>
        </div>
      </div>
    </div>
  )
}

// ============================================
// 9. 确认对话框
// ============================================
function ConfirmDialogExample() {
  const [showDialog, setShowDialog] = useState(false)
  const [action, setAction] = useState(null)

  const handleAction = (actionType) => {
    setAction(actionType)
    setShowDialog(true)
  }

  const confirmAction = () => {
    alert(`执行操作: ${action}`)
    setShowDialog(false)
    setAction(null)
  }

  const cancelAction = () => {
    setShowDialog(false)
    setAction(null)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>9. 确认对话框示例</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={() => handleAction('删除')} style={{ backgroundColor: '#dc3545', color: 'white' }}>
          删除操作
        </button>
        <button onClick={() => handleAction('保存')} style={{ backgroundColor: '#28a745', color: 'white' }}>
          保存操作
        </button>
        <button onClick={() => handleAction('退出')} style={{ backgroundColor: '#ffc107', color: 'black' }}>
          退出操作
        </button>
      </div>

      {showDialog && (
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
            zIndex: 10000
          }}
          onClick={cancelAction}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '8px',
              maxWidth: '400px',
              width: '90%'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>确认操作</h3>
            <p>你确定要执行 "{action}" 操作吗？</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={cancelAction}>取消</button>
              <button onClick={confirmAction} style={{ backgroundColor: '#007bff', color: 'white' }}>
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ============================================
// 10. 响应式布局示例
// ============================================
function ResponsiveLayoutExample() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = windowWidth < 768
  const isTablet = windowWidth >= 768 && windowWidth < 1024
  const isDesktop = windowWidth >= 1024

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>10. 响应式布局示例</h2>
      <p>当前窗口宽度: {windowWidth}px</p>
      <p>
        设备类型: 
        {isMobile && '📱 移动设备'}
        {isTablet && '📱 平板设备'}
        {isDesktop && '💻 桌面设备'}
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: '15px',
          marginTop: '20px'
        }}
      >
        {[1, 2, 3, 4, 5, 6].map(item => (
          <div
            key={item}
            style={{
              padding: '20px',
              backgroundColor: '#e7f3ff',
              borderRadius: '4px',
              textAlign: 'center'
            }}
          >
            卡片 {item}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 主组件
// ============================================
export default function ReactExtraExamples() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React 额外实用示例</h1>
      <p style={{ marginBottom: '30px', color: '#666' }}>
        包含更多实际开发中常用的 UI 组件和功能
      </p>

      <ToastExample />
      <ProgressBarExample />
      <CarouselExample />
      <WizardFormExample />
      <AutocompleteExample />
      <ColorPickerExample />
      <SidebarExample />
      <ThemeToggleExample />
      <ConfirmDialogExample />
      <ResponsiveLayoutExample />
    </div>
  )
}
