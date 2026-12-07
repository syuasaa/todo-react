import { useState } from "react";
import "../todo/todo.css";

export default function Todo() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  function handleAddTodo() {
    if (value.trim() === "") return;
    setTodos((prev) => [
      {
        id: Math.max(0, ...prev.map((todo) => todo.id)) + 1,
        text: value.trim(),
        completed: false,
        editing: false,
      },
      ...prev,
    ]);

    setValue("");
    console.log(todos);
  }

  function handleDeleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function handleEditTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, editing: !todo.editing } : todo,
      ),
    );
  }

const filteredTodos = todos.filter((todo) => {
  if (filter === "active") {
    return !todo.completed;
  }

  if (filter === "completed") {
    return todo.completed;
  }

  return true;
});

  function handleChangeTodo(id, newText) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)),
    );
  }

  function handleToggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  return (
    <section className="todo-app">
      <input
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={handleAddTodo}>Add</button>
      <div className="status">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <div className="todo__lists">
        {filteredTodos.map((todo) => (
          <div key={todo.id} className="todo__item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo.id)}
            />

            {todo.editing ? (
              <input
                type="text"
                value={todo.text}
                onChange={(e) => handleChangeTodo(todo.id, e.target.value)}
              />
            ) : (
              <span className="todo__item__text">
                {todo.id}
                {todo.text}
              </span>
            )}

            <div className="buttons">
              <button
                onClick={() => {
                  handleEditTodo(todo.id);
                }}
              >
                {todo.editing ? "Save" : "Edit"}
              </button>

              <button onClick={() => handleDeleteTodo(todo.id)}>
                Delete {todo.id}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
