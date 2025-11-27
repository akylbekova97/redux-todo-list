import { useDispatch } from 'react-redux'
import { removeTodo, toogleTodoCompleted } from '../store/todoSlice'

const TodoItem = ({ id, text, completed }) => {
  const dispath = useDispatch()

  return (
    <li>
      <input
        type='checkbox'
        checked={completed}
        onChange={() => dispath(toogleTodoCompleted({ id }))}
      />
      <span>{text}</span>
      <span className='delete' onClick={() => dispath(removeTodo({ id }))}>
        ✖️
      </span>
    </li>
  )
}

export default TodoItem
