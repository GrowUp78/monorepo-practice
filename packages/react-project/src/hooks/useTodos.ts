import { useEffect, useState } from 'react'

import type { Todo } from '../types/todo'
import { getLocalStorage, setLocalStorage } from '../utils/storages'

const STORAGE_KEY = 'todos'

export const useTodos = () => {
  // code
  const [todos, setTodos] = useState<Todo[]>(() => getLocalStorage<Todo[]>(STORAGE_KEY, []))
  
  useEffect(() => {
    // code
    setLocalStorage<Todo[]>(STORAGE_KEY, todos)
  }, [todos])


  const addTodo = (title: string) => {
    setTodos(prevTodos => [...prevTodos, { id: Date.now(), title, isCompleted: false }])
  }

  const toggleTodo = (id: number) => {

    setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo))

  }

  const deleteTodo = (id: number) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id)) 
  }

  
  return {
    todos,

    addTodo,

    toggleTodo,

    deleteTodo
  }
}