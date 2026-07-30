import type { ReactNode } from 'react'
import { Modal as HeroModal } from '@heroui/react'
import { BktCloseButton } from './bktUi'

export function Modal({
  ariaLabel,
  children,
  className = '',
  onClose,
  showClose = true,
  size = 'lg',
}: {
  ariaLabel: string
  children: ReactNode
  className?: string
  onClose: () => void
  showClose?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}) {
  const widths: Record<string, string> = {
    sm: '28rem',
    md: '36rem',
    lg: '48rem',
    xl: '64rem',
    '2xl': '72rem',
    full: '96vw',
  }

  return (
    <HeroModal.Root isOpen onOpenChange={(open) => { if (!open) onClose() }}>
      <HeroModal.Backdrop isDismissable className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
        <HeroModal.Container className="bkt-modal-container">
          <HeroModal.Dialog
            aria-label={ariaLabel}
            className={`relative flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xl outline-none animate-in zoom-in-95 duration-200 ${className}`}
            onPointerDown={(event) => event.stopPropagation()}
            style={{ margin: 'auto', maxHeight: size === 'full' ? '92vh' : '88vh', maxWidth: widths[size] || widths.lg, width: '100%' }}
          >
            {showClose && (
              <BktCloseButton
                ariaLabel="Close modal"
                className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3"
                onClose={onClose}
              />
            )}
            <div className="bkt-modal-body flex-1 overflow-y-auto p-4 sm:p-6 text-left min-h-0">
              {children}
            </div>
          </HeroModal.Dialog>
        </HeroModal.Container>
      </HeroModal.Backdrop>
    </HeroModal.Root>
  )
}
