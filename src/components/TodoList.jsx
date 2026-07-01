import TodoItem from "./TodoItem"

function TodoList({
  todos,
  onDelete,
  onToggle,
  onEdit
}) {
  return (
    <>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </>
  )
}

export default TodoList