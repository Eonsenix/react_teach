/**
 * Zustand 状态管理示例（类似 Pinia）
 * 
 * 安装: npm install zustand
 * 
 * 这是最类似 Vue3 Pinia 的状态管理方案
 */

import { create } from 'zustand'

// 定义 store（类似 Pinia 的 defineStore）
export const useStore = create((set) => ({
  // 状态
  count: 0,
  user: {
    name: '张三',
    age: 25
  },
  todos: [],

  // Actions（类似 Pinia 的 actions）
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  
  // 更新对象
  updateUser: (userData) => set((state) => ({
    user: { ...state.user, ...userData }
  })),
  
  // 更新数组
  addTodo: (todo) => set((state) => ({
    todos: [...state.todos, todo]
  })),
  
  // 异步操作（类似 Pinia 的异步 actions）
  fetchUser: async (userId) => {
    // 模拟 API 调用
    const response = await fetch(`/api/users/${userId}`)
    const userData = await response.json()
    set({ user: userData })
  }
}))

// 使用示例：
// import { useStore } from './store/zustandStore'
// 
// function MyComponent() {
//   const { count, increment, decrement } = useStore()
//   return (
//     <div>
//       <p>{count}</p>
//       <button onClick={increment}>+</button>
//       <button onClick={decrement}>-</button>
//     </div>
//   )
// }
