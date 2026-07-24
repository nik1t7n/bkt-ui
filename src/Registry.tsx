import type { KeyboardEvent } from 'react'
import { Button, Skeleton } from '@heroui/react'
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react'

type PaginationProps = {
  label: string
  page: number
  pages: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
}

export function activateRegistryRow(event: KeyboardEvent<HTMLElement>, action: () => void) {
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  action()
}

export function RegistryPagination({ label, page, pages, pageSize, total, onPageChange }: PaginationProps) {
  if (!total) return null
  const first = (page - 1) * pageSize + 1
  const last = Math.min(page * pageSize, total)

  return (
    <nav aria-label={`${label} pages`} className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-slate-50/50 border-t border-slate-200 text-xs font-medium text-slate-600 rounded-b-lg">
      <div className="flex items-center gap-2">
        <span>{first}–{last} of {total}</span>
        <span className="text-slate-300">•</span>
        <span>Page {page} of {Math.max(pages, 1)}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          isDisabled={page <= 1}
          onPress={() => onPageChange(page - 1)}
          aria-label={`Previous ${label.toLowerCase()} page`}
          className="h-8 min-w-8 px-2.5 text-slate-700 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-md border-slate-200"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Prev</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          isDisabled={page >= pages}
          onPress={() => onPageChange(page + 1)}
          aria-label={`Next ${label.toLowerCase()} page`}
          className="h-8 min-w-8 px-2.5 text-slate-700 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-md border-slate-200"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </Button>
      </div>
    </nav>
  )
}

export function RegistryEmpty({ title, children, icon: Icon = Inbox }: { title: string; children: string; icon?: any }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl border border-dashed border-slate-200">
      <div className="p-3 bg-emerald-50 text-emerald-700 rounded-full mb-3">
        <Icon size={24} />
      </div>
      <h3 className="text-base font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 max-w-sm">{children}</p>
    </div>
  )
}

export function RegistrySkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden p-4 space-y-3">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <Skeleton className="h-6 w-1/4 rounded-md" />
        <Skeleton className="h-8 w-32 rounded-lg" />
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4 py-2">
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} className="h-5 flex-1 rounded" />
          ))}
        </div>
      ))}
    </div>
  )
}
