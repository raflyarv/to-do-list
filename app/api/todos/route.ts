import { Todo } from "@/types/todo";
import { NextResponse } from "next/server";

let todos: Todo[] = [];

export async function GET() {
    console.log('API /todos HIT');
    return NextResponse.json(todos);
};

export async function POST(req: Request) {
    const {title, tags} = await req.json();

    const newTodo: Todo = {
        id: crypto.randomUUID(),
        title: title,
        tags: tags ?? [],
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }

    todos.push(newTodo);
    console.log(todos)

    return NextResponse.json(newTodo, {status: 201})
}