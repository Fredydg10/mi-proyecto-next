'use client'
import { useState } from 'react'

export default function DemoTemplate({
  children,
}: {
  children: React.ReactNode
}) {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '20px', border: '2px solid green', margin: '10px' }}>
      <h2>🟢 TEMPLATE (se reinicia)</h2>
      <p>Contador del template: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <hr />
      {children}
    </div>
  )
}