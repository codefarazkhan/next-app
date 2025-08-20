"use client";
import { useEffect, useState } from "react";

export default function TodosPage() {
  const [todos, setTodos] = useState<{ id: number; task: string; done: boolean }[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!newTodo) return;
    await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ task: newTodo }),
    });
    setNewTodo("");
    fetchTodos();
  };

  const toggleTodo = async (id: number, done: boolean) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    await fetch("/api/todos", {
      method: "PUT",
      body: JSON.stringify({ id, task: todo.task, done: !done }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id: number) => {
    await fetch("/api/todos", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchTodos();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>✅ Todos CRUD</h1>
      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.done ? "line-through" : "none",
                marginRight: 10,
              }}
            >
              {todo.task}
            </span>
            <button onClick={() => toggleTodo(todo.id, todo.done)}>
              {todo.done ? "Undo" : "Done"}
            </button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
