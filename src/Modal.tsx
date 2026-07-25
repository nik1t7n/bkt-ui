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
  const sizeClasses: Record<string, string> = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
    '2xl': 'max-w-6xl',
    full: 'max-w-[96vw] h-[92vh]',
  }

  return (
    <HeroModal.Root isOpen onOpenChange={(open) => { if (!open) onClose() }}>
      <HeroModal.Backdrop className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
        <HeroModal.Container className="modal__container fixed inset-0 flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-4 md:p-6">
          <HeroModal.Dialog
            aria-label={ariaLabel}
            className={`modal__dialog relative w-full mx-auto my-0 sm:my-auto ${sizeClasses[size] || sizeClasses.lg} max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-white rounded-t-2xl sm:rounded-xl shadow-2xl border border-slate-200/80 overflow-hidden outline-none animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200 ${className}`}
          >
            {showClose && (
              <HeroModal.CloseTrigger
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
