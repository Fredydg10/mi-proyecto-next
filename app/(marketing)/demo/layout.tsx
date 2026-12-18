'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '20px', border: '2px solid blue', margin: '10px' }}>
      <h2>🔵 LAYOUT (persiste)</h2>
      <p>Contador del layout: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <nav style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
        <Link href="/demo/pagina-a">Página A</Link>
        <Link href="/demo/pagina-b">Página B</Link>
      </nav>
      <hr />
      {children}
    </div>
  )
}