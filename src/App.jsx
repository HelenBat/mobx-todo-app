import { observer } from 'mobx-react-lite'
import { todoStore } from './stores/todoStore'
import './App.css'

const App = observer(() => {
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const text = formData.get('todo')
    todoStore.addTodo(text)
    e.target.reset()
  }

  return (
    <div className="app">
      <h1>📝 MobX Todo</h1>
      
      <form onSubmit={handleSubmit}>
        <input type="text" name="todo" placeholder="Add a task..." />
        <button type="submit">+ Add</button>
      </form>
      
      <div className="filters">
        <button onClick={() => todoStore.setFilter('all')}>All</button>
        <button onClick={() => todoStore.setFilter('active')}>Active</button>
        <button onClick={() => todoStore.setFilter('completed')}>Completed</button>
        <button onClick={() => todoStore.clearCompleted()}>Clear Completed</button>
      </div>
      
      <div className="todo-list">
        {todoStore.filteredTodos.map(todo => (
          <div key={todo.id} className={`todo ${todo.completed ? 'done' : ''}`}>
            <input 
              type="checkbox" 
              checked={todo.completed}
              onChange={() => todoStore.toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => todoStore.deleteTodo(todo.id)}>✗</button>
          </div>
        ))}
      </div>
      
      <div className="stats">
        Active: {todoStore.activeCount} | Total: {todoStore.todos.length}
      </div>
    </div>
  )
})

export default App