'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'

export function HoverPrefetchLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  const [active, setActive] = useState(false)

  return (
    <Link
      href={href}
      prefetch={active ? true : false}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
      className={className}
    >
      {children}
    </Link>
  )
}
