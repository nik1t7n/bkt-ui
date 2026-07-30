import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Alert, Button, Card, Chip, Disclosure, Drawer, Skeleton, Spinner } from '@heroui/react'
import { PlusIcon, type PlusIconHandle } from '@heroicons-animated/react/plus'
import { X } from 'lucide-react'

type BktAddButtonProps = Omit<ComponentProps<typeof Button>, 'children'> & { children: ReactNode }

export function BktCloseButton({
  ariaLabel = 'Close',
  className = '',
  onClose,
}: {
  ariaLabel?: string
  className?: string
  onClose: () => void
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={`inline-flex size-11 min-w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border-0 bg-slate-100 p-0 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
      onClick={onClose}
    >
      <X aria-hidden="true" size={20} />
    </button>
  )
}

export function BktAddButton({ children, onBlur, onFocus, onMouseEnter, onMouseLeave, ...props }: BktAddButtonProps) {
  const iconRef = useRef<PlusIconHandle>(null)

  return (
    <Button
      {...props}
      onBlur={(event) => {
        iconRef.current?.stopAnimation()
        onBlur?.(event)
      }}
      onFocus={(event) => {
        iconRef.current?.startAnimation()
        onFocus?.(event)
      }}
      onMouseEnter={(event) => {
        iconRef.current?.startAnimation()
        onMouseEnter?.(event)
      }}
      onMouseLeave={(event) => {
        iconRef.current?.stopAnimation()
        onMouseLeave?.(event)
      }}
    >
      <PlusIcon ref={iconRef} aria-hidden="true" className="shrink-0" size={16} />
      {children}
    </Button>
  )
}

export function BktStatusChip({
  status,
  className = '',
}: {
  status: string
  className?: string
}) {
  const normalized = status.toLowerCase().trim().replace(/[\s-]+/g, '_')

  let color: 'default' | 'success' | 'warning' | 'danger' | 'accent' = 'default'
  if (['active', 'approved', 'completed', 'sent', 'hired', 'passed', 'done', 'accepted', 'resolved', 'screening_ready'].includes(normalized)) {
    color = 'success'
  } else if (['pending', 'in_progress', 'draft', 'submitted', 'reviewing', 'screening', 'under_review', 'criteria_needed', 'needs_attention'].includes(normalized)) {
    color = 'warning'
  } else if (['rejected', 'cancelled', 'inactive', 'failed', 'declined', 'closed', 'terminated', 'high', 'overdue', 'blocked'].includes(normalized)) {
    color = 'danger'
  } else if (['medium', 'info', 'planned'].includes(normalized)) {
    color = 'accent'
  }

  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())

  return (
    <Chip className={className} color={color} size="sm" variant="soft">
      {label}
    </Chip>
  )
}

export function BktEyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Chip className={className} color="accent" size="sm" variant="soft">
      {children}
    </Chip>
  )
}

type BktFileTriggerProps = {
  acceptedFileTypes?: ReadonlyArray<string>
  allowsMultiple?: boolean
  children: ReactNode
  isDisabled?: boolean
  onSelect: (files: FileList | null) => void
  variant?: ComponentProps<typeof Button>['variant']
  size?: ComponentProps<typeof Button>['size']
  className?: string
}

export function BktFileTrigger({
  acceptedFileTypes,
  allowsMultiple = false,
  children,
  isDisabled = false,
  onSelect,
  variant = 'outline',
  size = 'sm',
  className = '',
}: BktFileTriggerProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <Button
        className={className}
        isDisabled={isDisabled}
        onPress={() => inputRef.current?.click()}
        size={size}
        variant={variant}
      >
        {children}
      </Button>
      <input
        ref={inputRef}
        accept={acceptedFileTypes?.join(',')}
        className="sr-only"
        disabled={isDisabled}
        multiple={allowsMultiple}
        tabIndex={-1}
        type="file"
        onChange={(event) => {
          onSelect(event.currentTarget.files)
          event.currentTarget.value = ''
        }}
      />
    </>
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
    <Disclosure isExpanded={isOpen} className={className}>
      <Disclosure.Content>
        <Disclosure.Body>{children}</Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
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
  footer,
  header,
  isOpen,
  onClose,
  showClose = true,
  size = 'xl',
}: {
  ariaLabel: string
  children: ReactNode
  className?: string
  footer?: ReactNode
  header?: ReactNode
  isOpen: boolean
  onClose: () => void
  showClose?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}) {
  const [drawerOpen, setDrawerOpen] = useState(isOpen)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const widths: Record<string, string> = {
    sm: '28rem',
    md: '36rem',
    lg: '48rem',
    xl: '56rem',
    '2xl': '64rem',
    full: '96vw',
  }

  useEffect(() => {
    if (isOpen) setDrawerOpen(true)
  }, [isOpen])

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  function handleOpenChange(open: boolean) {
    setDrawerOpen(open)
    if (open) return

    if (closeTimer.current) clearTimeout(closeTimer.current)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    closeTimer.current = setTimeout(onClose, reducedMotion ? 0 : 200)
  }

  return (
    <Drawer isOpen={drawerOpen} onOpenChange={handleOpenChange}>
      <Drawer.Backdrop isDismissable={false} className="backdrop-blur-[2px]">
        <Drawer.Content className="w-[100dvw] max-w-none p-0 sm:w-auto" placement="right">
          <Drawer.Dialog
            aria-label={ariaLabel}
            className={`relative h-full max-h-[100dvh] overflow-hidden rounded-none bg-white p-0 sm:rounded-l-2xl ${className}`}
            style={{ width: `min(100dvw, ${widths[size] || widths.xl})`, maxWidth: '100dvw' }}
          >
            {showClose && (
              <BktCloseButton
                ariaLabel="Close drawer"
                className="absolute right-2 top-2 z-20 sm:right-3 sm:top-3"
                onClose={() => handleOpenChange(false)}
              />
            )}
            {header && <Drawer.Header className="shrink-0 border-b border-slate-200/80 p-4 pr-16 text-left sm:p-6 sm:pr-20">{header}</Drawer.Header>}
            <Drawer.Body className="min-h-0 min-w-0 overflow-y-auto p-4 text-left sm:p-6">{children}</Drawer.Body>
            {footer && <Drawer.Footer className="shrink-0 border-t border-slate-200/80 bg-white p-4 sm:p-6">{footer}</Drawer.Footer>}
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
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
    <Card className={`gap-0 overflow-hidden p-0 ${className}`}>
      {(title || subtitle || action) && (
        <Card.Header className="flex-row items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            {title && <Card.Title>{title}</Card.Title>}
            {subtitle && <Card.Description>{subtitle}</Card.Description>}
          </div>
          {action && <div>{action}</div>}
        </Card.Header>
      )}
      <Card.Content className="p-5">{children}</Card.Content>
    </Card>
  )
}

export function BktAlert({
  title,
  children,
  action,
  type = 'info',
  className = '',
}: {
  title?: string
  children: ReactNode
  action?: ReactNode
  type?: 'info' | 'success' | 'warning' | 'error'
  className?: string
}) {
  const status = {
    info: 'accent',
    success: 'success',
    warning: 'warning',
    error: 'danger',
  } as const

  return (
    <Alert className={`items-center ${className}`} status={status[type]}>
      <Alert.Indicator className="self-center" />
      <Alert.Content className="justify-center">
        {title && <Alert.Title>{title}</Alert.Title>}
        <Alert.Description>{children}</Alert.Description>
      </Alert.Content>
      {action}
    </Alert>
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
        <Spinner size="md" className="shrink-0 text-slate-700" />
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
