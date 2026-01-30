import React from "react";
import type { Todo } from '../../types/todo'

import TodoItem from './components/TodoItem'

interface Props {
  todos: Todo[],
  onToggle: (id: number) => void,
  onDelete: (id: number) => void

}
const TodoList: React.FC<Props> = ({ todos, onToggle, onDelete}) => {
  return (
    <ul>
      {
        todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))
      } 
    </ul>
  )
}


export default TodoList
