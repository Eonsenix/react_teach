/**
 * 懒加载组件示例
 * 这个组件会被 React.lazy 按需加载
 */

function LazyComponent() {
  return (
    <div style={{ padding: '20px', border: '2px solid blue', margin: '20px 0' }}>
      <h3>这是懒加载的组件</h3>
      <p>这个组件是通过 React.lazy 动态导入的</p>
      <p>打开浏览器开发者工具的 Network 标签，可以看到这个组件是单独加载的</p>
    </div>
  )
}

export default LazyComponent
