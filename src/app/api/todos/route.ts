import { NextResponse } from "next/server";

let todos: { id: number; task: string; done: boolean }[] = [];
let todoId = 1;

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newTodo = { id: todoId++, task: body.task, done: false };
  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}

export async function PUT(req: Request) {
  const body = await req.json();
  todos = todos.map((todo) =>
    todo.id === body.id ? { ...todo, task: body.task, done: body.done } : todo
  );
  return NextResponse.json({ message: "Todo updated" });
}

export async function DELETE(req: Request) {
  const body = await req.json();
  todos = todos.filter((todo) => todo.id !== body.id);
  return NextResponse.json({ message: "Todo deleted" });
}
