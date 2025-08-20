import { NextResponse } from "next/server";

let items: { id: number; name: string }[] = [];
let itemId = 1;

export async function GET() {
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newItem = { id: itemId++, name: body.name };
  items.push(newItem);
  return NextResponse.json(newItem, { status: 201 });
}

export async function PUT(req: Request) {
  const body = await req.json();
  items = items.map((item) =>
    item.id === body.id ? { ...item, name: body.name } : item
  );
  return NextResponse.json({ message: "Item updated" });
}

export async function DELETE(req: Request) {
  const body = await req.json();
  items = items.filter((item) => item.id !== body.id);
  return NextResponse.json({ message: "Item deleted" });
}
