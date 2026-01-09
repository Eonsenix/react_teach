/**
 * Redux Toolkit 状态管理示例
 * 
 * 安装: npm install @reduxjs/toolkit react-redux
 * 
 * Redux 是最流行的 React 状态管理方案，适合大型应用
 */

import { createSlice, configureStore } from '@reduxjs/toolkit'

// 定义 slice（类似 Vuex 的 module）
const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0
  },
  reducers: {
    increment: (state) => {
      state.value += 1 // Redux Toolkit 使用 Immer，可以直接修改
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    }
  }
})

// 导出 actions
export const { increment, decrement, incrementByAmount } = counterSlice.actions

// 创建 store
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
})

// 使用示例：
// import { Provider } from 'react-redux'
// import { store } from './store/reduxStore'
// 
// // 在 main.jsx 中包裹应用
// <Provider store={store}>
//   <App />
// </Provider>
// 
// // 在组件中使用
// import { useSelector, useDispatch } from 'react-redux'
// import { increment, decrement } from './store/reduxStore'
// 
// function MyComponent() {
//   const count = useSelector(state => state.counter.value)
//   const dispatch = useDispatch()
//   
//   return (
//     <div>
//       <p>{count}</p>
//       <button onClick={() => dispatch(increment())}>+</button>
//       <button onClick={() => dispatch(decrement())}>-</button>
//     </div>
//   )
// }
