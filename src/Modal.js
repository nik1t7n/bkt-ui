import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Modal as HeroModal } from '@heroui/react';
import { X } from 'lucide-react';
export function Modal({ ariaLabel, children, className = '', onClose, showClose = true, size = 'lg', }) {
    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-xl',
        lg: 'max-w-3xl',
        xl: 'max-w-5xl',
        '2xl': 'max-w-6xl',
        full: 'max-w-[96vw] h-[92vh]',
    };
    return (_jsxs(HeroModal.Root, { isOpen: true, onOpenChange: (open) => { if (!open)
            onClose(); }, children: [_jsx(HeroModal.Backdrop, { className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200" }), _jsx(HeroModal.Container, { className: "modal__container fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto", children: _jsxs(HeroModal.Dialog, { "aria-label": ariaLabel, className: `modal__dialog relative w-full mx-auto my-0 sm:my-auto ${sizeClasses[size] || sizeClasses.lg} max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-white rounded-t-2xl sm:rounded-xl shadow-2xl border border-slate-200/80 overflow-hidden outline-none animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200 ${className}`, children: [showClose && (_jsx(HeroModal.CloseTrigger, { className: "absolute top-3 right-3 sm:top-3.5 sm:right-3.5 z-10 p-2 min-w-0 h-9 w-9 sm:h-8 sm:w-8 text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 rounded-lg transition-colors cursor-pointer flex items-center justify-center border-none bg-transparent", onPress: onClose, "aria-label": "Close modal", children: _jsx(X, { size: 18 }) })), _jsx("div", { className: "flex-1 overflow-y-auto p-4 sm:p-6 text-left min-h-0", children: children })] }) })] }));
}
