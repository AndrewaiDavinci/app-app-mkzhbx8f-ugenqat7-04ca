import { useState, useEffect } from 'react'
import { Plus, Trash2, Check, Circle } from 'lucide-react'
import { cn } from './lib/utils'

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    
    setTodos(prev => [newTodo, ...prev])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top duration-500">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent mb-2">
            할 일 관리
          </h1>
          <p className="text-gray-600">오늘의 할 일을 체계적으로 관리하세요</p>
        </div>

        {/* Input Form */}
        <form 
          onSubmit={addTodo}
          className="mb-6 animate-in fade-in slide-in-from-top duration-500 delay-100"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="새로운 할 일을 입력하세요..."
              className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/80 backdrop-blur"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">추가</span>
            </button>
          </div>
        </form>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6 animate-in fade-in slide-in-from-top duration-500 delay-200">
          <div className="bg-white/60 backdrop-blur rounded-lg p-4 text-center border-2 border-gray-200">
            <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-sm text-gray-600">전체</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur rounded-lg p-4 text-center border-2 border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
            <div className="text-sm text-blue-600">진행중</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur rounded-lg p-4 text-center border-2 border-purple-200">
            <div className="text-2xl font-bold text-purple-600">{stats.completed}</div>
            <div className="text-sm text-purple-600">완료</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 bg-white/60 backdrop-blur rounded-lg p-1 animate-in fade-in slide-in-from-top duration-500 delay-300">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 px-4 py-2 rounded-md font-medium transition-all",
                filter === f
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              {f === 'all' && '전체'}
              {f === 'active' && '진행중'}
              {f === 'completed' && '완료'}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 bg-white/40 backdrop-blur rounded-lg border-2 border-dashed border-gray-300 animate-in fade-in duration-500">
              <p className="text-gray-500 text-lg">
                {filter === 'all' && '할 일이 없습니다'}
                {filter === 'active' && '진행중인 할 일이 없습니다'}
                {filter === 'completed' && '완료된 할 일이 없습니다'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="group bg-white/60 backdrop-blur rounded-lg p-4 border-2 border-gray-200 hover:border-blue-300 transition-all hover:shadow-md animate-in fade-in slide-in-from-bottom duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110",
                      todo.completed
                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 border-transparent"
                        : "border-gray-300 hover:border-blue-500"
                    )}
                  >
                    {todo.completed ? (
                      <Check size={16} className="text-white" />
                    ) : (
                      <Circle size={16} className="text-transparent" />
                    )}
                  </button>

                  <span
                    className={cn(
                      "flex-1 transition-all",
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    )}
                  >
                    {todo.text}
                  </span>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-500 animate-in fade-in duration-500 delay-500">
            총 {stats.active}개의 할 일이 남아있습니다
          </div>
        )}
      </div>
    </div>
  )
}