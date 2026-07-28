import type { ReactNode } from 'react'
import { Modal as HeroModal } from '@heroui/react'
import { X } from 'lucide-react'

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
            onPointerMove={(event) => event.stopPropagation()}
            onPointerUp={(event) => event.stopPropagation()}
            style={{ margin: 'auto', maxHeight: size === 'full' ? '92vh' : '88vh', maxWidth: widths[size] || widths.lg, width: '100%' }}
          >
            {showClose && (
              <HeroModal.CloseTrigger
                autoFocus
                className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 z-10 p-2 min-w-0 h-9 w-9 sm:h-8 sm:w-8 text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 rounded-lg transition-colors cursor-pointer flex items-center justify-center border-none bg-transparent"
                onPress={onClose}
                aria-label="Close modal"
              >
                <X size={18} />
              </HeroModal.CloseTrigger>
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
