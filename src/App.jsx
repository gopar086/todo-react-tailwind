import { useState, useEffect } from "react"
import Header from "./components/Header"
import TodoList from "./components/TodoList"

function App() {

  const [input, setInput] = useState("")

  const [todos, setTodos] = useState([])

  useEffect(() => {
    document.title = `Todo (${todos.length})`
  }, [todos])

  const addTodo = () => {
    if (!input.trim()) return

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input,
        completed: true
      }
    ])

    setInput("")
  }

  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    )
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed
            }
          : todo
      )
    )
  }

  const editTodo = (id) => {
    const newText = prompt("Edit Todo")

    if (!newText) return

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    )
  }

  const remaining = todos.filter(
  (todo) => todo.completed === false
).length

console.log("TODOS:", todos)
console.log("REMAINING:", remaining)

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto">

        <Header />

        <div className="bg-white p-4 rounded-lg shadow mb-4">

          <div className="flex gap-2">

            <input
              type="text"
              placeholder="Masukkan todo..."
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              className="border p-2 flex-1 rounded"
            />

            <button
              onClick={addTodo}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Tambah
            </button>

          </div>

        </div>

        <div className="mb-4 font-semibold text-green-600">
          Todo Belum Selesai : {todos.length}
        </div>

        <TodoList
          todos={todos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
        />

      </div>

    </div>
  )
}

export default App