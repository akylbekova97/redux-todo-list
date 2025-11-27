import { useState } from 'react'
import './App.css'
import TodoList from './components/TodoList'
import InputField from './components/InputField'
import { useDispatch } from 'react-redux'
import { addTodo } from './store/todoSlice'

function App() {
  const [text, setText] = useState('')
  const dicpatch = useDispatch()

  const addTask = () => {
    dicpatch(addTodo({ text }))
    setText('')
  }

  return (
    <div>
      <InputField text={text} handleInput={setText} handleSubmit={addTask} />

      <TodoList />
    </div>
  )
}

export default App

// Props - (от английского) свойство
// Propus - proportis. это способ передачи данных от родительского компонента к дочерному компоненту
