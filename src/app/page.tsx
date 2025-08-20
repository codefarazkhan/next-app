"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>🏠 Home Page</h1>
      <nav>
        <ul>
          <li>
            <Link href="/items">📦 Go to Items</Link>
          </li>
          <li>
            <Link href="/todos">✅ Go to Todos</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
