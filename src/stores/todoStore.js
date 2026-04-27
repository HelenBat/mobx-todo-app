import { makeAutoObservable } from 'mobx'

class TodoStore {
  todos = []
  filter = 'all'

  constructor() {
    makeAutoObservable(this)
    this.loadFromLocalStorage()
  }

  addTodo(text) {
    if (!text.trim()) return
    this.todos.push({
      id: Date.now(),
      text: text.trim(),
      completed: false
    })
    this.saveToLocalStorage()
  }

  toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      this.saveToLocalStorage()
    }
  }

  deleteTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id)
    this.saveToLocalStorage()
  }

  setFilter(filter) {
    this.filter = filter
  }

  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed)
    this.saveToLocalStorage()
  }

  get filteredTodos() {
    if (this.filter === 'active') {
      return this.todos.filter(t => !t.completed)
    }
    if (this.filter === 'completed') {
      return this.todos.filter(t => t.completed)
    }
    return this.todos
  }

  get activeCount() {
    return this.todos.filter(t => !t.completed).length
  }

  saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(this.todos))
  }

  loadFromLocalStorage() {
    const saved = localStorage.getItem('todos')
    if (saved) {
      this.todos = JSON.parse(saved)
    }
  }
}

export const todoStore = new TodoStore()