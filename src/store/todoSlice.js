import { createSlice } from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    todos: [],
  },
  reducers: {
    addTodo(state, actions) {
      state.todos.push({
        id: new Date().toISOString(),
        text: actions.payload.text,
        completed: false,
      })
    },
    removeTodo(state, actions) {
      state.todos = state.todos.filter((todo) => todo.id !== actions.payload.id)
    },
    toogleTodoCompleted(state, actions) {
      const toodledToogle = state.todos.find(
        (todo) => todo.id === actions.payload.id,
      )
      toodledToogle.completed = !toodledToogle.completed
    },
  },
})

export const { addTodo, removeTodo, toogleTodoCompleted } = todoSlice.actions

export default todoSlice.reducer
