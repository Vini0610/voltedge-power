import Link from 'next/link'
import { resolveLink } from '@/lib/resolveLink'

interface AppLinkProps {
  link: any
  children: React.ReactNode
  className?: string
}

export function AppLink({ link, children, className }: AppLinkProps) {
  const resolved = resolveLink(link)

  if (!resolved) {
    return <span className={className}>{children}</span>
  }

  if (resolved.external) {
    return (
      <a
        href={resolved.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={resolved.href} className={className}>
      {children}
    </Link>
  )
}
