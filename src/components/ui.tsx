import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delayMs?: number
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-up ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

interface BrandLogoProps {
  inverted?: boolean
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${
          inverted
            ? 'bg-orange-500 text-white'
            : 'bg-orange-500 text-white ring-1 ring-orange-600/15'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="4" width="6" height="6" rx="1.5" />
          <rect x="14" y="4" width="6" height="6" rx="1.5" />
          <rect x="4" y="14" width="6" height="6" rx="1.5" />
          <path d="M14 14h2.5v2.5H14z" fill="currentColor" stroke="none" />
          <path d="M17.5 17.5H20V20h-2.5z" fill="currentColor" stroke="none" />
          <path d="M14 19h2" />
          <path d="M19 14v2" />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-zinc-900'
        }`}
      >
        Tables<span className="text-orange-500">.com</span>
      </span>
    </span>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  accent?: 'orange' | 'green'
  align?: 'center' | 'left'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  accent = 'orange',
  align = 'center',
}: SectionHeadingProps) {
  const pillClasses =
    accent === 'green'
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/80'
      : 'bg-orange-50 text-orange-700 ring-orange-200/80'

  const dotClasses = accent === 'green' ? 'bg-emerald-500' : 'bg-orange-500'

  return (
    <div
      className={
        align === 'center'
          ? 'mx-auto max-w-2xl text-center'
          : 'max-w-2xl text-left'
      }
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide uppercase ring-1 ${pillClasses}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotClasses}`} />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
        {description}
      </p>
    </div>
  )
}
