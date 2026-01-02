"use client";

import { Todo } from "@/types/todo";
import { useEffect, useState } from "react";

export default function ToDoPage() {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  async function getTodos(): Promise<Todo[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/todos`,
      {}
    );

    return res.json();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        tags: tags.split(",").map((t) => t.trim()),
      }),
    });

    const todos = await getTodos();
    setTodos(todos);

    setTitle("");
    setTags("");
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <main>
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-x-5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What r u doing?"
          required
          className="px-2 py-1 border-2 border-white rounded-md"
        />

        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags pleaseee (comma separated)"
          className="px-2 py-1 border-2 border-white rounded-md"
        />

        <button type="submit"> Add </button>
      </form>

      {todos.map((todo) => (
        <div key={todo.id}>
          <h2> {todo.title} </h2>
          <p> {todo.tags.join(", ")} </p>
        </div>
      ))}
    </main>
  );
}
