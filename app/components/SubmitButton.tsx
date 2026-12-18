'use client'

import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'

export function SubmitButton({
  children,
  pendingLabel,
}: {
  children: ReactNode
  pendingLabel: string
}) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: '10px 14px',
        backgroundColor: pending ? '#555' : '#6554d9',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: pending ? 'not-allowed' : 'pointer',
        opacity: pending ? 0.75 : 1,
      }}
    >
      {pending ? pendingLabel : children}
    </button>
  )
}
