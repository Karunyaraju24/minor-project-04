import TodoItem from "./TodoItem";

function TodoList({
  todos,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {

  if (todos.length === 0) {
    return <h2>No Tasks Found</h2>;
  }

  return (
    <div>

      {
        todos.map((todo)=>(
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
          />
        ))
      }

    </div>
  );
}

export default TodoList;