import { Routes, Route, Navigate } from 'react-router-dom'
import ReactCompleteGuide from './ReactCompleteGuide'
import ReactAdvancedExamples from './ReactAdvancedExamples'
import ReactPracticalExamples from './ReactPracticalExamples'
import ReactMoreExamples from './ReactMoreExamples'
import ReactExtraExamples from './ReactExtraExamples'
import './App.css'

function HomePage() {
  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>React 完整学习指南</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
        从 Vue3 到 React 的完整学习路径，包含 50+ 实用示例
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
        <a 
          href="/guide" 
          style={{ 
            color: '#007bff', 
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '20px',
            border: '2px solid #007bff',
            borderRadius: '8px',
            display: 'block',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#007bff'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#007bff'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>📚</div>
          <div>基础指南</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal', marginTop: '5px', opacity: 0.8 }}>
            核心概念和语法
          </div>
        </a>
        <a 
          href="/advanced" 
          style={{ 
            color: '#28a745', 
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '20px',
            border: '2px solid #28a745',
            borderRadius: '8px',
            display: 'block',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#28a745'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#28a745'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🚀</div>
          <div>高级用法</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal', marginTop: '5px', opacity: 0.8 }}>
            性能优化和最佳实践
          </div>
        </a>
        <a 
          href="/practical" 
          style={{ 
            color: '#ffc107', 
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '20px',
            border: '2px solid #ffc107',
            borderRadius: '8px',
            display: 'block',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ffc107'
            e.currentTarget.style.color = 'black'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#ffc107'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>💼</div>
          <div>实际场景</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal', marginTop: '5px', opacity: 0.8 }}>
            12个常用功能
          </div>
        </a>
        <a 
          href="/more" 
          style={{ 
            color: '#dc3545', 
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '20px',
            border: '2px solid #dc3545',
            borderRadius: '8px',
            display: 'block',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#dc3545'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#dc3545'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🔥</div>
          <div>更多示例</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal', marginTop: '5px', opacity: 0.8 }}>
            事件、异步、API
          </div>
        </a>
        <a 
          href="/extra" 
          style={{ 
            color: '#6f42c1', 
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '20px',
            border: '2px solid #6f42c1',
            borderRadius: '8px',
            display: 'block',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#6f42c1'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#6f42c1'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>✨</div>
          <div>额外示例</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal', marginTop: '5px', opacity: 0.8 }}>
            UI组件和实用功能
          </div>
        </a>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/guide" element={<ReactCompleteGuide />} />
      <Route path="/advanced" element={<ReactAdvancedExamples />} />
      <Route path="/practical" element={<ReactPracticalExamples />} />
      <Route path="/more" element={<ReactMoreExamples />} />
      <Route path="/extra" element={<ReactExtraExamples />} />
    </Routes>
  )
}

export default App
