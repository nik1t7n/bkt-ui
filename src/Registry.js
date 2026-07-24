import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Button, Skeleton } from '@heroui/react';
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
export function activateRegistryRow(event, action) {
    if (event.key !== 'Enter' && event.key !== ' ')
        return;
    event.preventDefault();
    action();
}
export function RegistryPagination({ label, page, pages, pageSize, total, onPageChange }) {
    if (!total)
        return null;
    const first = (page - 1) * pageSize + 1;
    const last = Math.min(page * pageSize, total);
    return (_jsxs("nav", { "aria-label": `${label} pages`, className: "flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-slate-50/50 border-t border-slate-200 text-xs font-medium text-slate-600 rounded-b-lg", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("span", { children: [first, "\u2013", last, " of ", total] }), _jsx("span", { className: "text-slate-300", children: "\u2022" }), _jsxs("span", { children: ["Page ", page, " of ", Math.max(pages, 1)] })] }), _jsxs("div", { className: "flex items-center gap-1.5", children: [_jsxs(Button, { variant: "outline", size: "sm", isDisabled: page <= 1, onPress: () => onPageChange(page - 1), "aria-label": `Previous ${label.toLowerCase()} page`, className: "h-8 min-w-8 px-2.5 text-slate-700 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-md border-slate-200", children: [_jsx(ChevronLeft, { size: 16 }), _jsx("span", { className: "hidden sm:inline", children: "Prev" })] }), _jsxs(Button, { variant: "outline", size: "sm", isDisabled: page >= pages, onPress: () => onPageChange(page + 1), "aria-label": `Next ${label.toLowerCase()} page`, className: "h-8 min-w-8 px-2.5 text-slate-700 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-md border-slate-200", children: [_jsx("span", { className: "hidden sm:inline", children: "Next" }), _jsx(ChevronRight, { size: 16 })] })] })] }));
}
export function RegistryEmpty({ title, children, icon: Icon = Inbox }) {
    return (_jsxs("div", { className: "flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl border border-dashed border-slate-200", children: [_jsx("div", { className: "p-3 bg-emerald-50 text-emerald-700 rounded-full mb-3", children: _jsx(Icon, { size: 24 }) }), _jsx("h3", { className: "text-base font-semibold text-slate-900 mb-1", children: title }), _jsx("p", { className: "text-sm text-slate-500 max-w-sm", children: children })] }));
}
export function RegistrySkeleton({ rows = 5, cols = 4 }) {
    return (_jsxs("div", { className: "w-full bg-white rounded-xl border border-slate-200 overflow-hidden p-4 space-y-3", children: [_jsxs("div", { className: "flex justify-between items-center pb-2 border-b border-slate-100", children: [_jsx(Skeleton, { className: "h-6 w-1/4 rounded-md" }), _jsx(Skeleton, { className: "h-8 w-32 rounded-lg" })] }), Array.from({ length: rows }).map((_, r) => (_jsx("div", { className: "flex items-center gap-4 py-2", children: Array.from({ length: cols }).map((_, c) => (_jsx(Skeleton, { className: "h-5 flex-1 rounded" }, c))) }, r)))] }));
}
