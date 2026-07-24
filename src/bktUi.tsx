import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Skeleton, Spinner } from '@heroui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export function BktStatusChip({
  status,
  className = '',
}: {
  status: string
  className?: string
}) {
  const normalized = status.toLowerCase().trim()
  
  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200'
  if (['active', 'approved', 'completed', 'sent', 'hired', 'passed', 'done', 'accepted', 'resolved', 'screening ready'].includes(normalized)) {
    colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200'
  } else if (['pending', 'in_progress', 'draft', 'submitted', 'reviewing', 'screening', 'under_review', 'criteria needed'].includes(normalized)) {
    colorClasses = 'bg-amber-50 text-amber-700 border-amber-200'
  } else if (['rejected', 'cancelled', 'inactive', 'failed', 'declined', 'closed', 'terminated', 'high'].includes(normalized)) {
    colorClasses = 'bg-rose-50 text-rose-700 border-rose-200'
  } else if (['medium', 'info', 'planned'].includes(normalized)) {
    colorClasses = 'bg-sky-50 text-sky-700 border-sky-200'
  }

  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClasses} ${className}`}>
      {label}
    </span>
  )
}

export function BktExpandable({
  isOpen,
  children,
  className = '',
}: {
  isOpen: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function BktAutoHeightWrapper({
  children,
  className = '',
  duration = 240,
}: {
  children: ReactNode
  className?: string
  duration?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | 'auto'>('auto')

  useLayoutEffect(() => {
    if (!contentRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry?.contentRect?.height) {
        const next = Math.ceil(entry.contentRect.height)
        if (next > 0) setHeight(next)
      }
    })
    observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        height: typeof height === 'number' ? `${height}px` : 'auto',
        transition: `height ${duration}ms cubic-bezier(0.32, 0.72, 0, 1)`,
      }}
      className={`overflow-hidden ${className}`}
    >
      <div ref={contentRef}>{children}</div>
    </div>
  )
}

export function BktDrawer({
  ariaLabel,
  children,
  className = '',
  isOpen,
  onClose,
  showClose = true,
  size = 'xl',
}: {
  ariaLabel: string
  children: ReactNode
  className?: string
  isOpen: boolean
  onClose: () => void
  showClose?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}) {
  const [closing, setClosing] = useState(false)

  const handleClose = () => {
    if (closing) return
    setClosing(true)
    setTimeout(() => {
      onClose()
      setClosing(false)
    }, 220)
  }

  const sizeClasses: Record<string, string> = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-4xl',
    '2xl': 'max-w-5xl',
    full: 'max-w-[96vw]',
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          style={{
            position: 'fixed',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 99999,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'stretch',
            overflow: 'hidden',
          }}
        >
          {/* Full-screen delicate backdrop overlay with 2px blur & click-outside close */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: closing ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            aria-label="Close drawer backdrop"
            style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(15, 23, 42, 0.2)',
              backdropFilter: 'blur(2px)',
              WebkitBackdropFilter: 'blur(2px)',
              cursor: 'pointer',
              zIndex: 1,
            }}
          />

          {/* Smooth slide-in (100% -> 0%) & slide-out (0% -> 100%) drawer dialog */}
          <motion.aside
            role="dialog"
            aria-label={ariaLabel}
            initial={{ x: '100%' }}
            animate={{ x: closing ? '100%' : '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className={`bkt-drawer-dialog w-full ${sizeClasses[size] || sizeClasses.xl} bg-white shadow-2xl border-l border-slate-200/80 flex flex-col overflow-hidden outline-none ${className}`}
            style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              right: 0,
              left: 'auto',
              height: '100%',
              zIndex: 2,
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              outline: 'none',
            }}
          >
            {showClose && (
              <button
                className="absolute top-3.5 right-3.5 z-10 p-2 min-w-0 h-9 w-9 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer flex items-center justify-center border-none bg-transparent"
                onClick={handleClose}
                type="button"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            )}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 text-left min-h-0">
              {children}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function BktCard({
  title,
  subtitle,
  children,
  action,
  className = '',
}: {
  title?: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden ${className}`}>
      {(title || subtitle || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  )
}

export function BktAlert({
  title,
  children,
  type = 'info',
  className = '',
}: {
  title?: string
  children: ReactNode
  type?: 'info' | 'success' | 'warning' | 'error'
  className?: string
}) {
  const styles: Record<string, string> = {
    info: 'bg-sky-50 text-sky-800 border-sky-200',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    error: 'bg-rose-50 text-rose-800 border-rose-200',
  }

  return (
    <div className={`p-4 rounded-lg border text-xs leading-relaxed ${styles[type]} ${className}`}>
      {title && <div className="font-semibold mb-1">{title}</div>}
      <div>{children}</div>
    </div>
  )
}

export function BktSkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`p-5 bg-white rounded-xl border border-slate-200/80 shadow-xs space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24 rounded" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-6 w-3/4 rounded-lg" />
      <Skeleton className="h-4 w-1/2 rounded" />
      <div className="pt-2 flex items-center gap-2">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  )
}

export function BktSkeletonGrid({ count = 3, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <BktSkeletonCard key={i} />
      ))}
    </div>
  )
}

export function BktSkeletonList({ rows = 5, className = '' }: { rows?: number; className?: string }) {
  return (
    <div className={`p-4 bg-white rounded-xl border border-slate-200/80 shadow-xs space-y-3 ${className}`}>
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <Skeleton className="h-5 w-40 rounded-md" />
        <Skeleton className="h-8 w-28 rounded-lg" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100/60 last:border-0 gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Skeleton className="h-9 w-9 rounded-full shrink-0" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-4 w-1/3 rounded" />
              <Skeleton className="h-3 w-1/4 rounded" />
            </div>
          </div>
          <Skeleton className="h-6 w-20 rounded-full shrink-0" />
        </div>
      ))}
    </div>
  )
}

export function BktSkeletonProfile({ className = '' }: { className?: string }) {
  return (
    <div className={`space-y-6 ${className}`}>
      <div className="p-6 bg-white rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-7 w-48 rounded-lg" />
            <Skeleton className="h-4 w-32 rounded" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>
      <BktSkeletonList rows={4} />
    </div>
  )
}

export function BktLoadingBlock({ label = 'Loading data...' }: { label?: string }) {
  return (
    <div className="p-8 bg-white rounded-xl border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center gap-3">
        <Spinner size="md" className="text-emerald-700 shrink-0" />
        <span className="text-sm font-medium text-slate-700">{label}</span>
      </div>
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-4/5 rounded" />
        <Skeleton className="h-4 w-2/3 rounded" />
      </div>
    </div>
  )
}
