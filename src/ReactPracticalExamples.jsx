/**
 * ============================================
 * React 实际开发场景示例
 * ============================================
 * 
 * 这个文件包含实际开发中常用的场景和组件示例
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'

// ============================================
// 1. 搜索和过滤功能
// ============================================
function SearchAndFilterExample() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  
  const items = [
    { id: 1, name: '苹果', type: 'fruit', price: 5 },
    { id: 2, name: '香蕉', type: 'fruit', price: 3 },
    { id: 3, name: '胡萝卜', type: 'vegetable', price: 2 },
    { id: 4, name: '西红柿', type: 'vegetable', price: 4 },
    { id: 5, name: '牛肉', type: 'meat', price: 30 },
    { id: 6, name: '鸡肉', type: 'meat', price: 20 }
  ]

  // 过滤和搜索逻辑
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesFilter = filterType === 'all' || item.type === filterType
      return matchesSearch && matchesFilter
    })
  }, [searchTerm, filterType])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>1. 搜索和过滤示例</h2>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="搜索商品..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', width: '200px', marginRight: '10px' }}
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="all">全部</option>
          <option value="fruit">水果</option>
          <option value="vegetable">蔬菜</option>
          <option value="meat">肉类</option>
        </select>
      </div>
      <div>
        <p>找到 {filteredItems.length} 个结果</p>
        <ul>
          {filteredItems.map(item => (
            <li key={item.id}>
              {item.name} - {item.type} - ¥{item.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ============================================
// 2. 分页功能
// ============================================
function PaginationExample() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5
  
  const allItems = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `项目 ${i + 1}`,
    description: `这是第 ${i + 1} 个项目的描述`
  }))

  // 计算总页数
  const totalPages = Math.ceil(allItems.length / itemsPerPage)

  // 获取当前页的数据
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return allItems.slice(startIndex, startIndex + itemsPerPage)
  }, [currentPage])

  // 生成页码数组
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let end = Math.min(totalPages, start + maxVisible - 1)
    
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1)
    }

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>2. 分页功能示例</h2>
      <div>
        <h3>当前页: {currentPage} / {totalPages}</h3>
        <ul>
          {currentItems.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong> - {item.description}
            </li>
          ))}
        </ul>
      </div>
      <div style={{ marginTop: '20px', display: 'flex', gap: '5px', alignItems: 'center' }}>
        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          style={{ padding: '5px 10px' }}
        >
          首页
        </button>
        <button
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          style={{ padding: '5px 10px' }}
        >
          上一页
        </button>
        {getPageNumbers().map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            style={{
              padding: '5px 10px',
              backgroundColor: currentPage === page ? '#007bff' : '#fff',
              color: currentPage === page ? '#fff' : '#000',
              border: '1px solid #ccc'
            }}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          style={{ padding: '5px 10px' }}
        >
          下一页
        </button>
        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          style={{ padding: '5px 10px' }}
        >
          末页
        </button>
      </div>
    </div>
  )
}

// ============================================
// 3. 排序功能
// ============================================
function SortExample() {
  const [sortField, setSortField] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc') // 'asc' | 'desc'

  const products = [
    { id: 1, name: '苹果', price: 5, stock: 100 },
    { id: 2, name: '香蕉', price: 3, stock: 50 },
    { id: 3, name: '橙子', price: 6, stock: 80 },
    { id: 4, name: '葡萄', price: 8, stock: 30 }
  ]

  // 排序逻辑
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      let aValue = a[sortField]
      let bValue = b[sortField]

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0
      }
    })
  }, [sortField, sortOrder])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  const getSortIcon = (field) => {
    if (sortField !== field) return '⇅'
    return sortOrder === 'asc' ? '↑' : '↓'
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>3. 排序功能示例</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th
              style={{ padding: '10px', cursor: 'pointer', border: '1px solid #ccc' }}
              onClick={() => handleSort('name')}
            >
              名称 {getSortIcon('name')}
            </th>
            <th
              style={{ padding: '10px', cursor: 'pointer', border: '1px solid #ccc' }}
              onClick={() => handleSort('price')}
            >
              价格 {getSortIcon('price')}
            </th>
            <th
              style={{ padding: '10px', cursor: 'pointer', border: '1px solid #ccc' }}
              onClick={() => handleSort('stock')}
            >
              库存 {getSortIcon('stock')}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.map(product => (
            <tr key={product.id}>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{product.name}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>¥{product.price}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ============================================
// 4. 模态框/对话框
// ============================================
function ModalExample() {
  const [isOpen, setIsOpen] = useState(false)
  const [modalType, setModalType] = useState('info')

  const openModal = (type) => {
    setModalType(type)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
  }

  // 点击背景关闭
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal()
    }
  }

  // ESC 键关闭
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeModal()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>4. 模态框示例</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => openModal('info')}>信息对话框</button>
        <button onClick={() => openModal('confirm')}>确认对话框</button>
        <button onClick={() => openModal('form')}>表单对话框</button>
      </div>

      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}
          onClick={handleBackdropClick}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              maxWidth: '500px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {modalType === 'info' && (
              <div>
                <h3>信息提示</h3>
                <p>这是一个信息对话框</p>
                <button onClick={closeModal}>确定</button>
              </div>
            )}

            {modalType === 'confirm' && (
              <div>
                <h3>确认操作</h3>
                <p>你确定要执行这个操作吗？</p>
                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                  <button onClick={closeModal}>取消</button>
                  <button
                    onClick={() => {
                      alert('已确认')
                      closeModal()
                    }}
                    style={{ backgroundColor: '#007bff', color: 'white' }}
                  >
                    确认
                  </button>
                </div>
              </div>
            )}

            {modalType === 'form' && (
              <div>
                <h3>表单对话框</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    alert('表单已提交')
                    closeModal()
                  }}
                >
                  <div style={{ marginBottom: '10px' }}>
                    <label>姓名: </label>
                    <input type="text" required style={{ padding: '5px', width: '100%' }} />
                  </div>
                  <div style={{ marginBottom: '10px' }}>
                    <label>邮箱: </label>
                    <input type="email" required style={{ padding: '5px', width: '100%' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button type="button" onClick={closeModal}>取消</button>
                    <button type="submit" style={{ backgroundColor: '#007bff', color: 'white' }}>
                      提交
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ============================================
// 5. 标签页（Tabs）
// ============================================
function TabsExample() {
  const [activeTab, setActiveTab] = useState('tab1')

  const tabs = [
    { id: 'tab1', label: '标签页 1', content: '这是第一个标签页的内容' },
    { id: 'tab2', label: '标签页 2', content: '这是第二个标签页的内容' },
    { id: 'tab3', label: '标签页 3', content: '这是第三个标签页的内容' }
  ]

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>5. 标签页（Tabs）示例</h2>
      <div style={{ display: 'flex', borderBottom: '2px solid #ccc' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 20px',
              border: 'none',
              backgroundColor: 'transparent',
              borderBottom: activeTab === tab.id ? '2px solid #007bff' : '2px solid transparent',
              cursor: 'pointer',
              marginBottom: '-2px'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '20px', minHeight: '100px' }}>
        {activeTabContent}
      </div>
    </div>
  )
}

// ============================================
// 6. 手风琴（Accordion）
// ============================================
function AccordionExample() {
  const [openItems, setOpenItems] = useState(new Set())

  const items = [
    { id: 1, title: '第一部分', content: '这是第一部分的内容...' },
    { id: 2, title: '第二部分', content: '这是第二部分的内容...' },
    { id: 3, title: '第三部分', content: '这是第三部分的内容...' }
  ]

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>6. 手风琴（Accordion）示例</h2>
      <div>
        {items.map(item => (
          <div key={item.id} style={{ marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}>
            <button
              onClick={() => toggleItem(item.id)}
              style={{
                width: '100%',
                padding: '15px',
                textAlign: 'left',
                border: 'none',
                backgroundColor: '#f0f0f0',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{item.title}</span>
              <span>{openItems.has(item.id) ? '−' : '+'}</span>
            </button>
            {openItems.has(item.id) && (
              <div style={{ padding: '15px' }}>
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 7. 下拉菜单
// ============================================
function DropdownExample() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState(null)
  const dropdownRef = useRef(null)

  const options = [
    { id: 1, label: '选项 1', value: 'option1' },
    { id: 2, label: '选项 2', value: 'option2' },
    { id: 3, label: '选项 3', value: 'option3' }
  ]

  // 点击外部关闭
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>7. 下拉菜单示例</h2>
      <div style={{ position: 'relative', display: 'inline-block' }} ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: '10px 20px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            minWidth: '200px',
            textAlign: 'left'
          }}
        >
          {selectedOption ? selectedOption.label : '请选择...'} ▼
        </button>
        {isOpen && (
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
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              zIndex: 1000
            }}
          >
            {options.map(option => (
              <div
                key={option.id}
                onClick={() => {
                  setSelectedOption(option)
                  setIsOpen(false)
                }}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor: selectedOption?.id === option.id ? '#e7f3ff' : 'transparent',
                  ':hover': { backgroundColor: '#f0f0f0' }
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = selectedOption?.id === option.id ? '#e7f3ff' : 'transparent'}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
      {selectedOption && (
        <p style={{ marginTop: '10px' }}>已选择: {selectedOption.label}</p>
      )}
    </div>
  )
}

// ============================================
// 8. 工具提示（Tooltip）
// ============================================
function TooltipExample() {
  const [hoveredId, setHoveredId] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  const handleMouseEnter = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10
    })
    setHoveredId(id)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>8. 工具提示（Tooltip）示例</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <button
          onMouseEnter={(e) => handleMouseEnter(e, 'btn1')}
          onMouseLeave={() => setHoveredId(null)}
          style={{ padding: '10px 20px' }}
        >
          悬停查看提示 1
        </button>
        <button
          onMouseEnter={(e) => handleMouseEnter(e, 'btn2')}
          onMouseLeave={() => setHoveredId(null)}
          style={{ padding: '10px 20px' }}
        >
          悬停查看提示 2
        </button>
      </div>
      {hoveredId && (
        <div
          style={{
            position: 'fixed',
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`,
            transform: 'translateX(-50%) translateY(-100%)',
            backgroundColor: '#333',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '4px',
            fontSize: '14px',
            pointerEvents: 'none',
            zIndex: 10000,
            whiteSpace: 'nowrap'
          }}
        >
          {hoveredId === 'btn1' ? '这是第一个按钮的提示' : '这是第二个按钮的提示'}
          <div
            style={{
              position: 'absolute',
              bottom: '-5px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '5px solid transparent',
              borderRight: '5px solid transparent',
              borderTop: '5px solid #333'
            }}
          />
        </div>
      )}
    </div>
  )
}

// ============================================
// 9. 加载状态
// ============================================
function LoadingExample() {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState(null)

  const fetchData = async () => {
    setIsLoading(true)
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    setData({ message: '数据加载完成！', timestamp: new Date().toLocaleTimeString() })
    setIsLoading(false)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>9. 加载状态示例</h2>
      <button onClick={fetchData} disabled={isLoading} style={{ padding: '10px 20px' }}>
        {isLoading ? '加载中...' : '获取数据'}
      </button>
      {isLoading && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #007bff',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
          <p>正在加载数据...</p>
        </div>
      )}
      {data && !isLoading && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
          <p>{data.message}</p>
          <p>时间: {data.timestamp}</p>
        </div>
      )}
    </div>
  )
}

// ============================================
// 10. 文件上传和预览
// ============================================
function FileUploadExample() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      
      // 如果是图片，创建预览
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPreview(reader.result)
        }
        reader.readAsDataURL(file)
      } else {
        setPreview(null)
      }
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    
    // 模拟上传
    const formData = new FormData()
    formData.append('file', selectedFile)
    
    // 这里可以调用实际的 API
    console.log('上传文件:', selectedFile.name)
    alert(`文件 ${selectedFile.name} 上传成功！`)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>10. 文件上传和预览示例</h2>
      <div>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          style={{ padding: '10px 20px', marginRight: '10px' }}
        >
          选择文件
        </button>
        {selectedFile && (
          <>
            <button onClick={handleUpload} style={{ padding: '10px 20px' }}>
              上传文件
            </button>
            <p style={{ marginTop: '10px' }}>已选择: {selectedFile.name}</p>
            <p>大小: {(selectedFile.size / 1024).toFixed(2)} KB</p>
          </>
        )}
        {preview && (
          <div style={{ marginTop: '20px' }}>
            <p>预览:</p>
            <img
              src={preview}
              alt="预览"
              style={{ maxWidth: '300px', maxHeight: '300px', border: '1px solid #ccc' }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================
// 11. 无限滚动
// ============================================
function InfiniteScrollExample() {
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const observerRef = useRef(null)

  // 加载更多数据
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return
    
    setIsLoading(true)
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newItems = Array.from({ length: 10 }, (_, i) => ({
      id: items.length + i + 1,
      title: `项目 ${items.length + i + 1}`,
      description: `这是第 ${items.length + i + 1} 个项目的描述`
    }))
    
    setItems(prev => [...prev, ...newItems])
    setHasMore(items.length + newItems.length < 50) // 假设总共50条
    setIsLoading(false)
  }, [items.length, isLoading, hasMore])

  // 观察器回调
  const lastItemRef = useCallback((node) => {
    if (isLoading) return
    if (observerRef.current) observerRef.current.disconnect()
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore()
      }
    })
    
    if (node) observerRef.current.observe(node)
  }, [isLoading, hasMore, loadMore])

  // 初始加载
  useEffect(() => {
    loadMore()
  }, [])

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>11. 无限滚动示例</h2>
      <div style={{ maxHeight: '400px', overflow: 'auto' }}>
        {items.map((item, index) => (
          <div
            key={item.id}
            ref={index === items.length - 1 ? lastItemRef : null}
            style={{
              padding: '15px',
              marginBottom: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          >
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
        {isLoading && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>加载中...</p>
          </div>
        )}
        {!hasMore && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>没有更多数据了</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================
// 12. 拖拽排序（简单版）
// ============================================
function DragSortExample() {
  const [items, setItems] = useState([
    { id: 1, text: '项目 1' },
    { id: 2, text: '项目 2' },
    { id: 3, text: '项目 3' },
    { id: 4, text: '项目 4' }
  ])
  const [draggedItem, setDraggedItem] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggedItem(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (draggedItem === null) return

    const newItems = [...items]
    const draggedItemData = newItems[draggedItem]
    newItems.splice(draggedItem, 1)
    newItems.splice(dropIndex, 0, draggedItemData)

    setItems(newItems)
    setDraggedItem(null)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h2>12. 拖拽排序示例</h2>
      <p>拖拽项目来重新排序</p>
      <div>
        {items.map((item, index) => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            style={{
              padding: '15px',
              marginBottom: '10px',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'move'
            }}
          >
            {item.text}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 主组件
// ============================================
export default function ReactPracticalExamples() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React 实际开发场景示例</h1>
      <p style={{ marginBottom: '30px', color: '#666' }}>
        这些示例展示了实际开发中常用的功能和组件
      </p>

      <SearchAndFilterExample />
      <PaginationExample />
      <SortExample />
      <ModalExample />
      <TabsExample />
      <AccordionExample />
      <DropdownExample />
      <TooltipExample />
      <LoadingExample />
      <FileUploadExample />
      <InfiniteScrollExample />
      <DragSortExample />
    </div>
  )
}
