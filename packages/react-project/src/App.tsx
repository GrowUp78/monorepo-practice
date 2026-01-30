import { useTodos } from './hooks/useTodos'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'


function App() {
  const { todos, addTodo, toggleTodo, deleteTodo} = useTodos()

  return (
    <>
      <h1>Todo List</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </>
  )
}

export default App


// zustand 
// https://juejin.cn/post/7595401278466949161